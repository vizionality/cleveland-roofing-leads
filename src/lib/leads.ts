import { mkdir, appendFile } from "node:fs/promises";
import path from "node:path";
import { sql } from "@/lib/db";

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

export function getLeadStore(): LeadStore {
  const published = (process.env.CURSOR_APP_ID?.trim() ?? "") !== "";
  const stores: LeadStore[] = [new DatabaseLeadStore()];
  if (!published) stores.unshift(new FileLeadStore());
  const webhook = process.env.LEADS_WEBHOOK_URL?.trim();
  if (webhook) stores.push(new WebhookLeadStore(webhook));
  return new CompositeLeadStore(stores);
}

export function validateLeadInput(body: Record<string, unknown>) {
  const name = String(body.name ?? "").trim();
  const phone = String(body.phone ?? "").trim();
  const zip = String(body.zip ?? "").trim();
  const email = String(body.email ?? "").trim();
  const issue = String(body.issue ?? "").trim();
  const details = String(body.details ?? "").trim();
  const company = String(body.company ?? "").trim();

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
      source: String(body.source ?? "unknown").slice(0, 80),
      page: String(body.page ?? "").slice(0, 200),
      utmSource: String(body.utmSource ?? "").slice(0, 120),
      utmMedium: String(body.utmMedium ?? "").slice(0, 120),
      utmCampaign: String(body.utmCampaign ?? "").slice(0, 120),
      utmTerm: String(body.utmTerm ?? "").slice(0, 120),
      utmContent: String(body.utmContent ?? "").slice(0, 120),
      gclid: String(body.gclid ?? "").slice(0, 200),
      referrer: String(body.referrer ?? "").slice(0, 400),
      landingPage: String(body.landingPage ?? "").slice(0, 400),
    },
  };
}
