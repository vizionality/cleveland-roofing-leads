import { get, list, put } from "@vercel/blob";
import type { LeadRecord } from "@/lib/leads";


const LEADS_PREFIX = "leads/";

export function blobStoreConfigured() {
  return Boolean(process.env.BLOB_READ_WRITE_TOKEN?.trim() || process.env.BLOB_STORE_ID?.trim());
}

export async function saveLeadToBlob(lead: LeadRecord) {
  const pathname = `${LEADS_PREFIX}${lead.createdAt.replace(/[:.]/g, "-")}-${lead.id}.json`;
  await put(pathname, JSON.stringify(lead), {
    access: "private",
    addRandomSuffix: false,
    // Retell can send the same call twice.
    allowOverwrite: Boolean(lead.phoneCall),
    contentType: "application/json",
    cacheControlMaxAge: 60,
  });
}

export async function listSavedLeads(cursor?: string) {
  const page = await list({
    prefix: LEADS_PREFIX,
    cursor,
    limit: 100,
  });
  const leads: LeadRecord[] = [];
  for (const blob of page.blobs) {
    const result = await get(blob.pathname, { access: "private", useCache: false });
    if (!result || result.statusCode !== 200) {
      throw new Error("Could not read a saved lead");
    }
    const text = await new Response(result.stream).text();
    leads.push(JSON.parse(text) as LeadRecord);
  }
  return {
    leads,
    cursor: page.hasMore ? page.cursor : undefined,
    hasMore: page.hasMore,
  };
}
