import { NextResponse } from "next/server";
import { getLeadStore } from "@/lib/leads";
import { isRetellSignature, leadFromCall, retellSecret } from "@/lib/retell";

// Retell sends call_started, call_ended, and call_analyzed. Only the last one
// has the caller's details. Any error status makes Retell send the call again.
export async function POST(request: Request) {
  const secret = retellSecret();
  if (!secret) {
    return NextResponse.json({ ok: false, error: "Phone leads are not set up." }, { status: 503 });
  }

  const raw = await request.text();
  if (!isRetellSignature(raw, request.headers.get("x-retell-signature") ?? "", secret)) {
    return NextResponse.json({ ok: false, error: "Unauthorized" }, { status: 401 });
  }

  let body: { event?: unknown; call?: unknown } | null;
  try {
    body = JSON.parse(raw);
  } catch {
    return NextResponse.json({ ok: false, error: "Invalid request." }, { status: 400 });
  }

  const lead = body?.event === "call_analyzed" ? leadFromCall(body.call) : undefined;
  if (!lead) return NextResponse.json({ ok: true, saved: false });

  try {
    await getLeadStore().save(lead);
  } catch (error) {
    // Error messages can contain the caller's details, so log only the kind.
    console.error(
      `Phone lead was not saved. leadId=${lead.id} reason=${error instanceof Error ? error.name : "unknown error"}`,
    );
    return NextResponse.json({ ok: false, error: "Could not save the lead." }, { status: 500 });
  }
  return NextResponse.json({ ok: true, saved: true });
}
