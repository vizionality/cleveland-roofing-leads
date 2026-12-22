import { createHash, createHmac, timingSafeEqual } from "node:crypto";
import { isPhoneNumber, leadFieldLimits } from "@/lib/leadLimits";
import type { LeadRecord } from "@/lib/leads";

// Retell AI answers the phone. After each call it posts the details to /api/retell.

const MAX_SIGNATURE_AGE_MS = 5 * 60 * 1000;

// Shorter calls with no details are hang-ups. They stay in Retell's call history.
const MIN_CALL_MS = 20_000;

const SERVICE_LABELS: Record<string, string> = {
  repair: "Roof repair",
  replacement: "Roof replacement estimate",
  storm_damage: "Storm or wind damage",
  inspection: "Roof inspection",
  gutters: "Gutter problem",
  other: "Something else",
};

export type PhoneCall = {
  callId: string;
  // False unless the caller clearly agreed, so an unclear answer counts as no.
  okToShare: boolean;
  activeLeak: boolean;
  wantsPerson: boolean;
  callerId: string;
  address: string;
  bestTime: string;
  summary: string;
};

export function retellSecret() {
  return process.env.RETELL_WEBHOOK_API_KEY?.trim() ?? "";
}

// Same check as `verify` in the official retell-sdk package. The header is
// "v=<timestamp>,d=<HMAC-SHA256 of the raw body followed by the timestamp>".
export function isRetellSignature(rawBody: string, header: string, secret: string) {
  const match = /^v=(\d+),d=([0-9a-f]{64})$/i.exec(header);
  if (!secret || !match) return false;
  const [, timestamp, digest] = match;
  if (Math.abs(Date.now() - Number(timestamp)) > MAX_SIGNATURE_AGE_MS) return false;
  const expected = createHmac("sha256", secret).update(rawBody + timestamp).digest();
  return timingSafeEqual(expected, Buffer.from(digest, "hex"));
}

function asRecord(value: unknown): Record<string, unknown> {
  return value && typeof value === "object" ? (value as Record<string, unknown>) : {};
}

function text(value: unknown, limit: number) {
  if (typeof value !== "string" && typeof value !== "number") return "";
  return String(value).trim().slice(0, limit);
}

function yes(value: unknown) {
  return value === true || (typeof value === "string" && value.trim().toLowerCase() === "true");
}

function phone(value: unknown) {
  const number = text(value, leadFieldLimits.phone);
  return isPhoneNumber(number) ? number : "";
}

// Retell resends a call if it gets no answer. The same call always gets the same
// lead ID and time, so a repeat replaces the saved lead instead of adding another.
function leadId(callId: string) {
  return `call-${createHash("sha256").update(callId).digest("hex").slice(0, 32)}`;
}

// Returns undefined when the call is not a lead, such as a browser test or a hang-up.
export function leadFromCall(callValue: unknown): LeadRecord | undefined {
  const call = asRecord(callValue);
  const callId = text(call.call_id, 200);
  // A browser test has no phone number, and outbound calls are not requests.
  if (!callId || call.call_type !== "phone_call" || call.direction !== "inbound") return undefined;

  const analysis = asRecord(call.call_analysis);
  const data = asRecord(analysis.custom_analysis_data);
  const start = Number(call.start_timestamp);
  const end = Number(call.end_timestamp);
  const summary = text(analysis.call_summary, leadFieldLimits.details);

  const name = text(data.caller_name, leadFieldLimits.name);
  const callback = phone(data.callback_number);
  const callerId = phone(call.from_number);
  const zip = /^\d{5}/.exec(text(data.zip, 10))?.[0] ?? "";
  const email = text(data.email, 200);
  const details = text(data.issue_details, leadFieldLimits.details);
  const activeLeak = yes(data.active_leak);
  const service = text(data.service_type, leadFieldLimits.issue);

  const hasDetails = Boolean(name || callback || zip || details || activeLeak);
  if (!hasDetails && !(end - start >= MIN_CALL_MS)) return undefined;

  return {
    id: leadId(callId),
    createdAt: new Date(start > 0 ? start : Date.now()).toISOString(),
    name,
    phone: callback || callerId,
    zip,
    email:
      email.length <= leadFieldLimits.email && /^[^\s@,<>]+@[^\s@,<>]+\.[^\s@,<>]+$/.test(email)
        ? email
        : "",
    issue: SERVICE_LABELS[service] ?? (service || "Something else"),
    details,
    source: "phone-call",
    page: "",
    utmSource: "",
    utmMedium: "",
    utmCampaign: "",
    utmTerm: "",
    utmContent: "",
    gclid: "",
    gbraid: "",
    wbraid: "",
    fbclid: "",
    referrer: "",
    landingPage: "",
    phoneCall: {
      callId,
      okToShare: yes(data.ok_to_share),
      activeLeak,
      wantsPerson: yes(data.wants_person),
      callerId,
      address: text(data.property_address, 200),
      bestTime: text(data.best_time_to_reach, 200),
      summary,
    },
  };
}
