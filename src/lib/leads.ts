import { mkdir, appendFile } from "node:fs/promises";
import path from "node:path";
import { sql } from "@/lib/db";
import { blobStoreConfigured, saveLeadToBlob } from "@/lib/leadBlob";
import { leadFieldLimits } from "@/lib/leadLimits";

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
  referrer: string;
  landingPage: string;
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
        utm_source, utm_medium, utm_campaign, utm_term, utm_content, gclid, referrer, landing_page
      ) values (
        $1, $2, $3, $4, $5, $6, $7, $8, $9, $10,
        $11, $12, $13, $14, $15, $16, $17, $18
      )`,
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
      ],
    );
  }
}

class BlobLeadStore implements LeadStore {
  async save(lead: LeadRecord) {
    await saveLeadToBlob(lead);
  }
}

class WebhookLeadStore implements LeadStore {
  constructor(private url: string) {}
  async save(lead: LeadRecord) {
    const response = await fetch(this.url, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(lead),
    });
    if (!response.ok) {
      throw new Error("Lead webhook rejected the submission");
    }
  }
}

class CompositeLeadStore implements LeadStore {
  constructor(private stores: LeadStore[]) {}
  async save(lead: LeadRecord) {
    for (const store of this.stores) {
      await store.save(lead);
    }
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

  const webhook = process.env.LEADS_WEBHOOK_URL?.trim();
  if (webhook) stores.push(new WebhookLeadStore(webhook));

  if (stores.length === 0 || (stores.length === 1 && webhook && stores[0] instanceof WebhookLeadStore)) {
    throw new Error("No durable lead store is configured");
  }

  return new CompositeLeadStore(stores);
}

function readField(body: Record<string, unknown>, key: keyof typeof leadFieldLimits, fallback = "") {
  const value = String(body[key] ?? fallback).trim();
  if (value.length > leadFieldLimits[key]) {
    return { error: "One of the form fields is too long." };
  }
  return { value };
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
    page: readField(body, "page"),
    utmSource: readField(body, "utmSource"),
    utmMedium: readField(body, "utmMedium"),
    utmCampaign: readField(body, "utmCampaign"),
    utmTerm: readField(body, "utmTerm"),
    utmContent: readField(body, "utmContent"),
    gclid: readField(body, "gclid"),
    referrer: readField(body, "referrer"),
    landingPage: readField(body, "landingPage"),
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
  if (phone.replace(/\D/g, "").length !== 10) return { error: "Please enter a 10-digit phone number." };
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
      referrer: fields.referrer.value ?? "",
      landingPage: fields.landingPage.value ?? "",
    },
  };
}
