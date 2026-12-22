import { leadFieldLimits } from "@/lib/leadLimits";

// Query parameters saved with each lead. gclid, gbraid, and wbraid come from
// Google Ads, and fbclid comes from Meta (Facebook and Instagram).
const AD_PARAMS = {
  utmSource: "utm_source",
  utmMedium: "utm_medium",
  utmCampaign: "utm_campaign",
  utmTerm: "utm_term",
  utmContent: "utm_content",
  gclid: "gclid",
  gbraid: "gbraid",
  wbraid: "wbraid",
  fbclid: "fbclid",
} as const;

type AdParams = Record<keyof typeof AD_PARAMS, string>;

export type TrackingPayload = AdParams & {
  referrer: string;
  landingPage: string;
};

const STORAGE_KEY = "crp_tracking";

export function readAdParams(params: URLSearchParams): AdParams {
  const entries = Object.entries(AD_PARAMS).map(([key, param]) => [
    key,
    (params.get(param) ?? "").trim().slice(0, leadFieldLimits[key as keyof AdParams]),
  ]);
  return Object.fromEntries(entries) as AdParams;
}

// Search text stays private, so it is never saved with a lead.
function withoutSearchText(address: string) {
  try {
    const url = new URL(address);
    if (url.origin !== window.location.origin || url.pathname !== "/search") return address;
    url.searchParams.delete("q");
    return url.href;
  } catch {
    return address;
  }
}

function readVisit(): TrackingPayload {
  return {
    ...readAdParams(new URLSearchParams(window.location.search)),
    referrer: withoutSearchText(document.referrer).slice(0, leadFieldLimits.referrer),
    landingPage: withoutSearchText(window.location.href).slice(0, leadFieldLimits.landingPage),
  };
}

// Some browsers block storage, including some in-app ones. Tracking must never stop a lead.
function readStored(): Partial<TrackingPayload> | undefined {
  try {
    const raw = sessionStorage.getItem(STORAGE_KEY);
    return raw ? (JSON.parse(raw) as Partial<TrackingPayload>) : undefined;
  } catch {
    return undefined;
  }
}

export function captureTracking(): TrackingPayload {
  const visit = readVisit();
  const stored = readStored();
  const fromAd = Object.keys(AD_PARAMS).some((key) => visit[key as keyof AdParams]);
  // A new ad click replaces the earlier one as a whole, so two campaigns never mix.
  if (stored && !fromAd) return { ...visit, ...stored };
  try {
    sessionStorage.setItem(STORAGE_KEY, JSON.stringify(visit));
  } catch {
    // Storage is blocked. The current page's values are still returned.
  }
  return visit;
}

declare global {
  interface Window {
    dataLayer?: Record<string, unknown>[];
  }
}

// The event has no details on purpose. Never send lead details to analytics.
export function pushLeadEvent() {
  window.dataLayer = window.dataLayer || [];
  window.dataLayer.push({ event: "generate_lead" });
}
