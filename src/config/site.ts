export const site = {
  name: "Cleveland Roofing Pros",
  shortName: "CRP",
  tagline: "Roof repair, replacement, and storm help for Cleveland homeowners.",
  domainHint: "clevelandroofingpros.example",
  phoneDisplay: "(216) 555-0148",
  phoneTel: "+12165550148",
  email: "hello@example.com",
  city: "Cleveland, Ohio",
  serviceArea: "Greater Cleveland",
  hours: "Monday–Saturday, 8:00 a.m. to 6:00 p.m.",
  placeholderNotice:
    "Placeholder contact details. Replace the phone number, email, and any address before launch.",
} as const;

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
