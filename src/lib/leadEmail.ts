import type { LeadRecord } from "@/lib/leads";

// Resend's shared test sender. It only delivers to the Resend account's own address.
const DEFAULT_FROM = "Cleveland Home Roofing <onboarding@resend.dev>";

export function leadEmailConfig() {
  const apiKey = process.env.RESEND_API_KEY?.trim() ?? "";
  const to = (process.env.LEADS_EMAIL_TO ?? "")
    .split(",")
    .map((address) => address.trim())
    .filter(Boolean);
  if (!apiKey || to.length === 0) return undefined;
  return { apiKey, to, from: process.env.LEADS_EMAIL_FROM?.trim() || DEFAULT_FROM };
}

export type LeadEmailConfig = NonNullable<ReturnType<typeof leadEmailConfig>>;

export function leadEmailPayload(lead: LeadRecord, config: LeadEmailConfig) {
  const received = new Date(lead.createdAt).toLocaleString("en-US", {
    timeZone: "America/New_York",
    dateStyle: "medium",
    timeStyle: "short",
  });
  const rows: [string, string][] = [
    ["Name", lead.name],
    ["Phone", lead.phone],
    ["ZIP", lead.zip],
    ["Email", lead.email],
    ["Issue", lead.issue],
    ["Details", lead.details],
    ["Received", `${received} (Cleveland time)`],
    ["Page", lead.page],
    ["Form", lead.source],
    ["UTM source", lead.utmSource],
    ["UTM medium", lead.utmMedium],
    ["UTM campaign", lead.utmCampaign],
    ["UTM term", lead.utmTerm],
    ["UTM content", lead.utmContent],
    ["Google click ID (gclid)", lead.gclid],
    ["Google click ID (gbraid)", lead.gbraid],
    ["Google click ID (wbraid)", lead.wbraid],
    ["Meta click ID (fbclid)", lead.fbclid],
    ["Referrer", lead.referrer],
    ["Landing page", lead.landingPage],
    ["Lead ID", lead.id],
  ];
  return {
    from: config.from,
    to: config.to,
    subject: `New roofing lead: ${lead.issue}, ${lead.zip}`.replace(/\s+/g, " "),
    text: rows
      .filter(([, value]) => value)
      .map(([label, value]) => `${label}: ${value}`)
      .join("\n"),
    ...(lead.email ? { reply_to: lead.email } : {}),
  };
}
