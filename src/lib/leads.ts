import { mkdir, appendFile } from "node:fs/promises";
import path from "node:path";
import { sql } from "@/lib/db";
import { blobStoreConfigured, saveLeadToBlob } from "@/lib/leadBlob";
import { leadEmailConfig, leadEmailPayload, type LeadEmailConfig } from "@/lib/leadEmail";
import { isPhoneNumber, leadFieldLimits } from "@/lib/leadLimits";
import type { PhoneCall } from "@/lib/retell";

export { leadFieldLimits };

export type LeadRecord = {
  id: string;
  createdAt: string;
  name: string;
  phone: string;
  zip: string;
  email: string;
  issue: string;
  details: string;
  source: string;
  page: string;
  utmSource: string;
  utmMedium: string;
  utmCampaign: string;
  utmTerm: string;
  utmContent: string;
  gclid: string;
  gbraid: string;
  wbraid: string;
  fbclid: string;
  referrer: string;
  landingPage: string;
  // Only on leads from the phone assistant.
  phoneCall?: PhoneCall;
};

export interface LeadStore {
  save(lead: LeadRecord): Promise<void>;
}

class FileLeadStore implements LeadStore {
  async save(lead: LeadRecord) {
    const dir = path.join(process.cwd(), "data");
    await mkdir(dir, { recursive: true });
    await appendFile(path.join(dir, "leads.jsonl"), `${JSON.stringify(lead)}\n`, "utf8");
  }
}

class DatabaseLeadStore implements LeadStore {
  async save(lead: LeadRecord) {
    await sql(
      `insert into leads (
        id, created_at, name, phone, zip, email, issue, details, source, page,
        utm_source, utm_medium, utm_campaign, utm_term, utm_content, gclid, referrer, landing_page,
        gbraid, wbraid, fbclid, phone_call
      ) values (
        $1, $2, $3, $4, $5, $6, $7, $8, $9, $10,
        $11, $12, $13, $14, $15, $16, $17, $18,
        $19, $20, $21, $22
      ) on conflict (id) do nothing`,
      [
        lead.id,
        lead.createdAt,
        lead.name,
        lead.phone,
        lead.zip,
        lead.email,
        lead.issue,
        lead.details,
        lead.source,
        lead.page,
        lead.utmSource,
        lead.utmMedium,
        lead.utmCampaign,
        lead.utmTerm,
        lead.utmContent,
        lead.gclid,
        lead.referrer,
        lead.landingPage,
        lead.gbraid,
        lead.wbraid,
        lead.fbclid,
        lead.phoneCall ? JSON.stringify(lead.phoneCall) : null,
      ],
    );
  }
}

class BlobLeadStore implements LeadStore {
  async save(lead: LeadRecord) {
    await saveLeadToBlob(lead);
  }
}

const FORWARD_TIMEOUT_MS = 5000;

class ForwardStatusError extends Error {
  constructor(readonly status: number) {
    super("Lead forwarding was rejected");
  }
}

// Log only the random lead ID and the kind of failure. Error messages and
// response bodies can contain the webhook URL, email address, or the homeowner's details.
function logForwardFailure(channel: string, lead: LeadRecord, error: unknown) {
  const reason =
    error instanceof ForwardStatusError
      ? `HTTP ${error.status}`
      : error instanceof Error
        ? error.name
        : "unknown error";
  console.error(`Lead ${channel} failed after the lead was saved. leadId=${lead.id} reason=${reason}`);
}

class WebhookLeadStore implements LeadStore {
  constructor(private url: string) {}
  async save(lead: LeadRecord) {
    // The webhook may pass leads on, so callers who did not agree to share are left out.
    if (lead.phoneCall && !lead.phoneCall.okToShare) return;
    const response = await fetch(this.url, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(lead),
      signal: AbortSignal.timeout(FORWARD_TIMEOUT_MS),
    });
    if (!response.ok) {
      throw new ForwardStatusError(response.status);
    }
  }
}

class EmailLeadStore implements LeadStore {
  constructor(private config: LeadEmailConfig) {}
  async save(lead: LeadRecord) {
    const response = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${this.config.apiKey}`,
        "Content-Type": "application/json",
        "Idempotency-Key": lead.id,
        "User-Agent": "cleveland-roofing-leads",
      },
      body: JSON.stringify(leadEmailPayload(lead, this.config)),
      signal: AbortSignal.timeout(FORWARD_TIMEOUT_MS),
    });
    if (!response.ok) {
      throw new ForwardStatusError(response.status);
    }
  }
}

class CompositeLeadStore implements LeadStore {
  constructor(
    private durableStores: LeadStore[],
    private forwards: { channel: string; store: LeadStore }[],
  ) {}
  async save(lead: LeadRecord) {
    for (const store of this.durableStores) {
      await store.save(lead);
    }
    // The lead is already saved, so a forwarding failure must not fail the request.
    await Promise.all(
      this.forwards.map(({ channel, store }) =>
        store.save(lead).catch((error: unknown) => logForwardFailure(channel, lead, error)),
      ),
    );
  }
}

function onVercel() {
  return process.env.VERCEL === "1";
}

export function getLeadStore(): LeadStore {
  const stores: LeadStore[] = [];
  const databaseUrl = process.env.DATABASE_URL?.trim() ?? "";

  if (blobStoreConfigured()) stores.push(new BlobLeadStore());
  if (databaseUrl) stores.push(new DatabaseLeadStore());

  // Local disk and in-memory PGlite are not durable on Vercel.
  if (!onVercel() && !blobStoreConfigured() && !databaseUrl) {
    stores.push(new FileLeadStore());
    stores.push(new DatabaseLeadStore());
  }

  if (stores.length === 0) {
    throw new Error("No durable lead store is configured");
  }

  const webhook = process.env.LEADS_WEBHOOK_URL?.trim();
  const email = leadEmailConfig();
  return new CompositeLeadStore(stores, [
    ...(webhook ? [{ channel: "webhook", store: new WebhookLeadStore(webhook) }] : []),
    ...(email ? [{ channel: "email", store: new EmailLeadStore(email) }] : []),
  ]);
}

function readField(body: Record<string, unknown>, key: keyof typeof leadFieldLimits, fallback = "") {
  const value = String(body[key] ?? fallback).trim();
  if (value.length > leadFieldLimits[key]) {
    return { error: "One of the form fields is too long." };
  }
  return { value };
}

// Tracking values are shortened, not rejected, so a long ad link never costs a lead.
function readTracking(body: Record<string, unknown>, key: keyof typeof leadFieldLimits) {
  return { value: String(body[key] ?? "").trim().slice(0, leadFieldLimits[key]) };
}

export function validateLeadInput(body: Record<string, unknown>) {
  const fields = {
    name: readField(body, "name"),
    phone: readField(body, "phone"),
    zip: readField(body, "zip"),
    email: readField(body, "email"),
    issue: readField(body, "issue"),
    details: readField(body, "details"),
    company: readField(body, "company"),
    source: readField(body, "source", "unknown"),
    page: readTracking(body, "page"),
    utmSource: readTracking(body, "utmSource"),
    utmMedium: readTracking(body, "utmMedium"),
    utmCampaign: readTracking(body, "utmCampaign"),
    utmTerm: readTracking(body, "utmTerm"),
    utmContent: readTracking(body, "utmContent"),
    gclid: readTracking(body, "gclid"),
    gbraid: readTracking(body, "gbraid"),
    wbraid: readTracking(body, "wbraid"),
    fbclid: readTracking(body, "fbclid"),
    referrer: readTracking(body, "referrer"),
    landingPage: readTracking(body, "landingPage"),
  };

  for (const field of Object.values(fields)) {
    if ("error" in field && field.error) return { error: field.error };
  }

  const name = fields.name.value ?? "";
  const phone = fields.phone.value ?? "";
  const zip = fields.zip.value ?? "";
  const email = fields.email.value ?? "";
  const issue = fields.issue.value ?? "";
  const details = fields.details.value ?? "";
  const company = fields.company.value ?? "";

  if (company) return { error: "Rejected" };
  if (name.length < 2) return { error: "Please enter your full name." };
  if (!isPhoneNumber(phone)) return { error: "Please enter a 10-digit phone number." };
  if (!/^\d{5}$/.test(zip)) return { error: "Please enter a 5-digit ZIP code." };
  if (!issue) return { error: "Please tell us what is happening." };
  if (email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    return { error: "Please enter a valid email, or leave it blank." };
  }

  return {
    value: {
      name,
      phone,
      zip,
      email,
      issue,
      details,
      source: fields.source.value || "unknown",
      page: fields.page.value ?? "",
      utmSource: fields.utmSource.value ?? "",
      utmMedium: fields.utmMedium.value ?? "",
      utmCampaign: fields.utmCampaign.value ?? "",
      utmTerm: fields.utmTerm.value ?? "",
      utmContent: fields.utmContent.value ?? "",
      gclid: fields.gclid.value ?? "",
      gbraid: fields.gbraid.value ?? "",
      wbraid: fields.wbraid.value ?? "",
      fbclid: fields.fbclid.value ?? "",
      referrer: fields.referrer.value ?? "",
      landingPage: fields.landingPage.value ?? "",
    },
  };
}
