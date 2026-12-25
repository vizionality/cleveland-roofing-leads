import { areas, type AreaSection } from "@/data/areas";
import {
  homeFaqs,
  postAnswers,
  postFaqs,
  serviceAreaFaqs,
  serviceFaqs,
  servicesIndexFaqs,
  type FaqItem,
} from "@/data/faqs";
import { posts } from "@/data/posts";
import { services } from "@/data/services";
import { faqId } from "@/lib/faqId";
import { createSearch, toWords, type SearchEntry } from "@/lib/search";

// Services, local pages, posts, and FAQs come from src/data, so new ones are searchable
// automatically. A new page outside those files needs a line here.
const mainPages: { href: string; title: string; summary: string; words?: string }[] = [
  {
    href: "/",
    title: "Home",
    summary: "Roof repair, replacement, leak, storm, inspection, and gutter requests for Cleveland homes.",
  },
  {
    href: "/services",
    title: "All Services",
    summary: "Compare the roofing services you can request and choose the right one.",
  },
  {
    href: "/service-area",
    title: "Service Area",
    summary: "Cleveland and nearby communities with a local roofing page.",
    words: "suburbs towns cities neighborhoods locations map zip code near me",
  },
  {
    href: "/about",
    title: "About",
    summary: "What Cleveland Home Roofing does, and how requests reach local contractors.",
    words: "company who we are",
  },
  {
    href: "/contact",
    title: "Contact",
    summary: "Send a roofing request or find the phone number, email, and hours.",
    words: "call phone email hours open quote estimate form callback appointment schedule",
  },
  {
    href: "/blog",
    title: "Blog",
    summary: "Guides for Cleveland homeowners on leaks, storms, ice, and replacement decisions.",
    words: "articles posts advice tips",
  },
  {
    href: "/privacy",
    title: "Privacy Policy",
    summary: "What is collected when you send a roofing request, and how it is used.",
    words: "data personal information cookies tracking",
  },
  {
    href: "/terms",
    title: "Terms of Use",
    summary: "The terms for using this site and sending a request.",
    words: "legal conditions agreement",
  },
];

function uniqueWords(...text: string[]) {
  return [...new Set(toWords(text.join(" ")))].join(" ");
}

function shorten(text: string, max = 150) {
  if (text.length <= max) return text;
  return `${text.slice(0, text.lastIndexOf(" ", max)).replace(/[\s,;:.]+$/, "")}…`;
}

function sectionText(section: AreaSection): string[] {
  const shared = [section.eyebrow, section.heading];
  switch (section.type) {
    case "prose":
      return [...shared, ...section.paragraphs];
    case "split":
      return [...shared, ...section.paragraphs, ...(section.bullets ?? [])];
    case "cards":
      return [...shared, section.intro, ...section.items.flatMap((item) => [item.title, item.text])];
    case "checklist":
      return [
        ...shared,
        section.intro,
        section.leftTitle,
        ...section.leftItems,
        section.rightTitle,
        ...section.rightItems,
      ];
    case "links":
      return [...shared, section.intro];
  }
}

function faqEntries(items: FaqItem[] | undefined, path: string, context: string): SearchEntry[] {
  return (items ?? []).map((item) => ({
    kind: "FAQ",
    title: item.q,
    summary: shorten(item.a),
    href: `${path}#${faqId(item.q)}`,
    context,
    words: uniqueWords(item.a),
  }));
}

export const searchIndex: SearchEntry[] = [
  ...services.map((service): SearchEntry => ({
    kind: "Service",
    title: service.title,
    summary: service.summary,
    href: `/services/${service.slug}`,
    topics: uniqueWords(service.eyebrow, service.formIssue, ...service.bullets),
    words: uniqueWords(
      service.intro,
      ...service.details,
      ...(service.sections ?? []).flatMap((section) => [section.heading, ...section.paragraphs, ...(section.bullets ?? [])]),
    ),
  })),
  ...mainPages.map((page): SearchEntry => ({ kind: "Page", ...page, words: page.words ?? "" })),
  ...areas.map((area): SearchEntry => ({
    kind: "Local page",
    title: area.name,
    summary: area.cardSummary,
    href: `/service-area/${area.slug}`,
    words: uniqueWords(
      area.description,
      area.hero,
      area.answerFirst,
      ...area.highlights,
      ...area.sections.flatMap(sectionText),
    ),
  })),
  ...posts.map((post): SearchEntry => ({
    kind: "Blog",
    title: post.title,
    summary: post.description,
    href: `/blog/${post.slug}`,
    words: uniqueWords(
      postAnswers[post.slug] ?? "",
      ...post.sections.flatMap((section) => [section.heading, ...section.paragraphs, ...(section.bullets ?? [])]),
    ),
  })),
  ...faqEntries(homeFaqs, "/", "Home"),
  ...faqEntries(servicesIndexFaqs, "/services", "All Services"),
  ...services.flatMap((service) =>
    faqEntries(serviceFaqs[service.slug], `/services/${service.slug}`, service.title),
  ),
  ...faqEntries(serviceAreaFaqs, "/service-area", "Service Area"),
  ...areas.flatMap((area) => faqEntries(area.faqs, `/service-area/${area.slug}`, area.name)),
  ...posts.flatMap((post) => faqEntries(postFaqs[post.slug], `/blog/${post.slug}`, "Blog")),
];

export const searchSite = createSearch(searchIndex);
