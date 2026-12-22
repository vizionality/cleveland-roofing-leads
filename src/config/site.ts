export const site = {
  name: "Cleveland Home Roofing",
  shortName: "CHR",
  tagline: "Roof repair, replacement, and storm help for Cleveland homeowners.",
  domainHint: "clevelandhomeroofing.com",
  phoneDisplay: "(216) 555-0148",
  phoneTel: "+12165550148",
  email: "hello@example.com",
  city: "Cleveland, Ohio",
  serviceArea: "Greater Cleveland",
  hours: "Monday–Saturday, 8:00 a.m. to 6:00 p.m.",
  placeholderNotice:
    "Placeholder contact details. Replace the phone number, email, and any address before launch.",
} as const;

// 555-01xx numbers and example.com addresses are reserved for fictional use.
// Structured data leaves the phone and email out until real ones are set above.
export const hasRealPhone = !/^\+1\d{3}55501\d{2}$/.test(site.phoneTel);
export const hasRealEmail = !/@example\.(com|org|net)$/i.test(site.email);

export const analytics = {
  gtmId: process.env.NEXT_PUBLIC_GTM_ID?.trim() ?? "",
  ga4Id: process.env.NEXT_PUBLIC_GA4_ID?.trim() ?? "",
} as const;

export const nav = [
  { href: "/", label: "Home" },
  { href: "/services", label: "Services" },
  { href: "/service-area", label: "Service Area" },
  { href: "/about", label: "About" },
  { href: "/blog", label: "Blog" },
  { href: "/contact", label: "Contact" },
] as const;
