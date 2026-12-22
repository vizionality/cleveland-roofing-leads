import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { CtaBanner } from "@/components/CtaBanner";
import { FaqSection } from "@/components/FaqSection";
import { JsonLd } from "@/components/JsonLd";
import { SiteImage } from "@/components/SiteImage";
import { LeadForm } from "@/components/LeadForm";
import { serviceFaqs } from "@/data/faqs";
import { getService, services } from "@/data/services";
import { breadcrumbSchema, faqSchema, graph, organizationSchema } from "@/lib/schema";
import { absoluteUrl, pageMetadata } from "@/lib/seo";

type Props = { params: Promise<{ slug: string }> };

const relatedPosts: Record<string, { href: string; label: string }[]> = {
  "roof-repair": [
    { href: "/blog/signs-you-need-roof-repair-cleveland", label: "8 signs you need a roof repair" },
    { href: "/services/leak-repair", label: "Roof leak repair" },
  ],
  "roof-replacement": [
    { href: "/blog/roof-replacement-cost-cleveland", label: "What affects replacement cost" },
    { href: "/blog/choosing-shingles-cleveland-weather", label: "Choosing shingles for Cleveland weather" },
  ],
  "storm-damage": [
    { href: "/blog/cleveland-storm-damage-roof-what-to-do-first", label: "What to do after storm damage" },
    { href: "/blog/roof-insurance-claim-northeast-ohio", label: "Roof insurance claims in Northeast Ohio" },
  ],
  "leak-repair": [
    { href: "/blog/ice-dams-cleveland-roofs", label: "Ice dams on Cleveland roofs" },
    { href: "/blog/gutters-downspouts-roof-leaks", label: "Gutters and roof leaks" },
  ],
  "roof-inspection": [
    { href: "/blog/fall-roof-inspection-before-cleveland-winter", label: "Fall roof inspection before winter" },
    { href: "/blog/what-happens-during-roof-inspection", label: "What happens during an inspection" },
  ],
  gutters: [
    { href: "/blog/gutters-downspouts-roof-leaks", label: "Gutters, downspouts, and roof leaks" },
    { href: "/services/leak-repair", label: "Roof leak repair" },
  ],
};

export function generateStaticParams() {
  return services.map((service) => ({ slug: service.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const service = getService(slug);
  if (!service) return {};
  return pageMetadata({
    title: `${service.title} in Cleveland, Ohio`,
    description: `${service.summary} Request local follow-up for Cleveland and nearby suburbs.`,
    path: `/services/${service.slug}`,
    image: service.image,
    imageAlt: service.imageAlt,
  });
}

export default async function ServicePage({ params }: Props) {
  const { slug } = await params;
  const service = getService(slug);
  if (!service) notFound();
  const faqs = serviceFaqs[service.slug] ?? [];
  const related = relatedPosts[service.slug] ?? [];

  return (
    <>
      <JsonLd
        data={graph([
          breadcrumbSchema([
            { name: "Home", path: "/" },
            { name: "Services", path: "/services" },
            { name: service.title, path: `/services/${service.slug}` },
          ]),
          {
            "@type": "Service",
            name: `${service.title} in Cleveland, Ohio`,
            serviceType: service.title,
            description: service.intro,
            url: absoluteUrl(`/services/${service.slug}`),
            provider: { "@id": organizationSchema()["@id"] },
            areaServed: "Greater Cleveland, Ohio",
          },
          faqSchema(faqs),
        ])}
      />
      <section className="page-hero">
        <div className="wrap">
          <Breadcrumbs
            items={[
              { href: "/", label: "Home" },
              { href: "/services", label: "Services" },
              { href: `/services/${service.slug}`, label: service.title },
            ]}
          />
          <p className="eyebrow">{service.eyebrow}</p>
          <h1>{service.title} in Cleveland</h1>
          <p>{service.summary}</p>
        </div>
      </section>
      <section className="section">
        <div className="wrap split-grid">
          <div className="photo-round">
            <SiteImage src={service.image} alt={service.imageAlt} />
          </div>
          <div className="prose">
            <p className="answer-first">{service.intro}</p>
            <h2>What this request covers</h2>
            <ul>
              {service.bullets.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
            {service.details.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
            <h2>Related Cleveland roofing pages</h2>
            <ul className="related-links">
              <li><Link href="/services">All services</Link></li>
              <li><Link href="/service-area">Service area</Link></li>
              {related.map((item) => (
                <li key={item.href}><Link href={item.href}>{item.label}</Link></li>
              ))}
            </ul>
            <div className="inner-form-wrap">
              <LeadForm source={`service-${service.slug}`} defaultIssue={service.formIssue} />
            </div>
          </div>
        </div>
      </section>
      <FaqSection
        items={faqs}
        title={`${service.title} questions`}
        intro={`Clear answers about ${service.title.toLowerCase()} requests for Cleveland homeowners.`}
      />
      <CtaBanner />
    </>
  );
}
