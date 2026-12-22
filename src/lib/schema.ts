import { hasRealEmail, hasRealPhone, site } from "@/config/site";
import { absoluteUrl, getSiteUrl, organizationId, websiteId } from "@/lib/seo";

export function organizationSchema() {
  return {
    "@type": "Organization",
    "@id": organizationId(),
    name: site.name,
    url: getSiteUrl(),
    logo: absoluteUrl("/logo.png"),
    description:
      "Cleveland Home Roofing is a homeowner request desk for roof repair, replacement, leak, storm, inspection, and gutter follow-up in Cleveland and nearby suburbs.",
    areaServed: {
      "@type": "AdministrativeArea",
      name: "Greater Cleveland, Ohio",
    },
    ...(hasRealPhone ? { telephone: site.phoneTel } : {}),
    ...(hasRealEmail ? { email: site.email } : {}),
  };
}

export function websiteSchema() {
  return {
    "@type": "WebSite",
    "@id": websiteId(),
    name: site.name,
    url: getSiteUrl(),
    description:
      "Request roof repair, replacement, leak, storm damage, inspection, and gutter help for homes in Cleveland, Ohio.",
    publisher: { "@id": organizationId() },
    inLanguage: "en-US",
  };
}

export function breadcrumbSchema(items: { name: string; path: string }[]) {
  return {
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: item.name,
      item: absoluteUrl(item.path),
    })),
  };
}

export function faqSchema(items: { q: string; a: string }[]) {
  return {
    "@type": "FAQPage",
    mainEntity: items.map((item) => ({
      "@type": "Question",
      name: item.q,
      acceptedAnswer: {
        "@type": "Answer",
        text: item.a,
      },
    })),
  };
}

export function graph(nodes: Record<string, unknown>[]) {
  return {
    "@context": "https://schema.org",
    "@graph": nodes,
  };
}
