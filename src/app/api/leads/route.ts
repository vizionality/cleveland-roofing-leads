import { NextResponse } from "next/server";
import { getLeadStore, validateLeadInput, type LeadRecord } from "@/lib/leads";

export async function POST(request: Request) {
  let body: Record<string, unknown>;
  try {
    body = (await request.json()) as Record<string, unknown>;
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
