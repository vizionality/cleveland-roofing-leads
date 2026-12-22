export const leadFieldLimits = {
  name: 80,
  phone: 20,
  zip: 5,
  email: 120,
  issue: 80,
  details: 1000,
  company: 80,
  source: 80,
  page: 200,
  utmSource: 120,
  utmMedium: 120,
  utmCampaign: 120,
  utmTerm: 120,
  utmContent: 120,
  gclid: 300,
  gbraid: 200,
  wbraid: 200,
  fbclid: 500,
  referrer: 400,
  landingPage: 400,
} as const;

// Hidden from people. Named so browser autofill does not fill it in.
export const HONEYPOT_FIELD = "hp_check";

// Ten digits, with or without the US country code: 216..., 1 216..., or +1 216...
export function isPhoneNumber(value: string) {
  return /^1?\d{10}$/.test(value.replace(/\D/g, ""));
}
