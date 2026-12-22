export type TrackingPayload = {
  utmSource: string;
  utmMedium: string;
  utmCampaign: string;
  utmTerm: string;
  utmContent: string;
  gclid: string;
  referrer: string;
  landingPage: string;
};

const STORAGE_KEY = "crp_tracking";

function readParams(): TrackingPayload {
  const params = new URLSearchParams(window.location.search);
  return {
    utmSource: params.get("utm_source") ?? "",
    utmMedium: params.get("utm_medium") ?? "",
    utmCampaign: params.get("utm_campaign") ?? "",
    utmTerm: params.get("utm_term") ?? "",
    utmContent: params.get("utm_content") ?? "",
    gclid: params.get("gclid") ?? "",
    referrer: document.referrer || "",
    landingPage: window.location.href,
  };
}

export function captureTracking(): TrackingPayload {
  const incoming = readParams();
  const existingRaw = sessionStorage.getItem(STORAGE_KEY);
  if (existingRaw) {
    const existing = JSON.parse(existingRaw) as TrackingPayload;
    const merged: TrackingPayload = {
      ...existing,
      utmSource: incoming.utmSource || existing.utmSource,
      utmMedium: incoming.utmMedium || existing.utmMedium,
      utmCampaign: incoming.utmCampaign || existing.utmCampaign,
      utmTerm: incoming.utmTerm || existing.utmTerm,
      utmContent: incoming.utmContent || existing.utmContent,
      gclid: incoming.gclid || existing.gclid,
    };
    sessionStorage.setItem(STORAGE_KEY, JSON.stringify(merged));
    return merged;
  }
  sessionStorage.setItem(STORAGE_KEY, JSON.stringify(incoming));
  return incoming;
}

export function getTracking(): TrackingPayload {
  if (typeof window === "undefined") {
    return {
      utmSource: "",
      utmMedium: "",
      utmCampaign: "",
      utmTerm: "",
      utmContent: "",
      gclid: "",
      referrer: "",
      landingPage: "",
    };
  }
  const raw = sessionStorage.getItem(STORAGE_KEY);
  if (raw) return JSON.parse(raw) as TrackingPayload;
  return captureTracking();
}

declare global {
  interface Window {
    dataLayer?: Record<string, unknown>[];
  }
}

export function pushLeadEvent(detail: Record<string, unknown>) {
  window.dataLayer = window.dataLayer || [];
  window.dataLayer.push({
    event: "generate_lead",
    ...detail,
  });
}
