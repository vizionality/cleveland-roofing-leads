import { NextResponse } from "next/server";
import { getLeadStore, validateLeadInput, type LeadRecord } from "@/lib/leads";

const MAX_LEAD_BODY_BYTES = 4096;

export async function POST(request: Request) {
  const contentLength = Number(request.headers.get("content-length") ?? "0");
  if (Number.isFinite(contentLength) && contentLength > MAX_LEAD_BODY_BYTES) {
    return NextResponse.json({ ok: false, error: "Request is too large." }, { status: 413 });
  }

  let raw = "";
  try {
    raw = await request.text();
  } catch {
    return NextResponse.json({ ok: false, error: "Invalid request." }, { status: 400 });
  }
  if (raw.length > MAX_LEAD_BODY_BYTES) {
    return NextResponse.json({ ok: false, error: "Request is too large." }, { status: 413 });
  }

  let body: Record<string, unknown>;
  try {
    body = JSON.parse(raw) as Record<string, unknown>;
  } catch {
    return NextResponse.json({ ok: false, error: "Invalid request." }, { status: 400 });
  }

  const parsed = validateLeadInput(body);
  if ("error" in parsed && parsed.error) {
    const status = parsed.error === "Rejected" ? 400 : 422;
    return NextResponse.json({ ok: false, error: parsed.error }, { status });
  }

  const lead: LeadRecord = {
    id: crypto.randomUUID(),
    createdAt: new Date().toISOString(),
    ...parsed.value!,
  };

  try {
    await getLeadStore().save(lead);
  } catch {
    return NextResponse.json(
      { ok: false, error: "We could not save your request. Please call instead." },
      { status: 500 },
    );
  }

  return NextResponse.json({ ok: true, id: lead.id });
}
