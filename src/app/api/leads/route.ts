import { NextResponse } from "next/server";
import { HONEYPOT_FIELD } from "@/lib/leadLimits";
import { readAdParams } from "@/lib/tracking";
import { getLeadStore, validateLeadInput, type LeadRecord } from "@/lib/leads";

// Room for every field at its limit, including long ad click IDs.
const MAX_LEAD_BODY_BYTES = 8192;

// The form posts here as multipart when the page scripts have not loaded.
// Those visitors get a page back instead of JSON.
async function readFormBody(raw: ArrayBuffer, request: Request) {
  const contentType = request.headers.get("content-type") ?? "";
  const data = await new Response(raw, { headers: { "Content-Type": contentType } }).formData();
  const field = (key: string) => String(data.get(key) ?? "").replace(/\r\n/g, "\n");
  const body: Record<string, unknown> = {
    name: field("name"),
    phone: field("phone"),
    zip: field("zip"),
    email: field("email"),
    issue: field("issue"),
    details: field("details"),
    source: field("source"),
    company: field(HONEYPOT_FIELD),
  };

  const referer = URL.parse(request.headers.get("referer") ?? "");
  if (referer) {
    Object.assign(body, readAdParams(referer.searchParams));
    body.page = referer.pathname;
    body.landingPage = referer.href;
  }
  return body;
}

export async function POST(request: Request) {
  const isFormPost = (request.headers.get("content-type") ?? "").startsWith("multipart/form-data");
  const fail = (error: string, status: number) =>
    isFormPost
      ? new NextResponse(null, { status: 303, headers: { Location: "/request/problem" } })
      : NextResponse.json({ ok: false, error }, { status });

  const contentLength = Number(request.headers.get("content-length") ?? "0");
  if (Number.isFinite(contentLength) && contentLength > MAX_LEAD_BODY_BYTES) {
    return fail("Request is too large.", 413);
  }

  let raw: ArrayBuffer;
  try {
    raw = await request.arrayBuffer();
  } catch {
    return fail("Invalid request.", 400);
  }
  if (raw.byteLength > MAX_LEAD_BODY_BYTES) {
    return fail("Request is too large.", 413);
  }

  let body: Record<string, unknown>;
  try {
    body = isFormPost
      ? await readFormBody(raw, request)
      : (JSON.parse(new TextDecoder().decode(raw)) as Record<string, unknown>);
  } catch {
    return fail("Invalid request.", 400);
  }

  const parsed = validateLeadInput(body);
  if ("error" in parsed && parsed.error) {
    const status = parsed.error === "Rejected" ? 400 : 422;
    return fail(parsed.error, status);
  }

  const lead: LeadRecord = {
    id: crypto.randomUUID(),
    createdAt: new Date().toISOString(),
    ...parsed.value!,
  };

  try {
    await getLeadStore().save(lead);
  } catch {
    return fail("We could not save your request. Please call instead.", 500);
  }

  if (isFormPost) {
    return new NextResponse(null, { status: 303, headers: { Location: "/request/sent" } });
  }
  return NextResponse.json({ ok: true, id: lead.id });
}
