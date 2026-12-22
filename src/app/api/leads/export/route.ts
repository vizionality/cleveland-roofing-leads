import { timingSafeEqual } from "node:crypto";
import { NextResponse } from "next/server";
import { blobStoreConfigured, listSavedLeads } from "@/lib/leadBlob";

function authorized(request: Request) {
  const secret = process.env.LEADS_EXPORT_SECRET?.trim() ?? "";
  if (!secret) return false;
  const header = request.headers.get("authorization") ?? "";
  const token = header.startsWith("Bearer ") ? header.slice(7) : "";
  const left = Buffer.from(token);
  const right = Buffer.from(secret);
  return left.length === right.length && timingSafeEqual(left, right);
}

export async function GET(request: Request) {
  if (!authorized(request)) {
    return NextResponse.json({ ok: false, error: "Unauthorized" }, { status: 401 });
  }
  if (!blobStoreConfigured()) {
    return NextResponse.json({ ok: false, error: "Blob storage is not configured." }, { status: 503 });
  }

  const cursor = new URL(request.url).searchParams.get("cursor") ?? undefined;
  try {
    const page = await listSavedLeads(cursor);
    return NextResponse.json({ ok: true, ...page });
  } catch {
    return NextResponse.json({ ok: false, error: "Could not read saved leads." }, { status: 500 });
  }
}
