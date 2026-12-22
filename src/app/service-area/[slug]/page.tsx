import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { AreaSections } from "@/components/AreaSections";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { CtaBanner } from "@/components/CtaBanner";
import { FaqSection } from "@/components/FaqSection";
import { JsonLd } from "@/components/JsonLd";
import { LeadForm } from "@/components/LeadForm";
import { site } from "@/config/site";
import { areas, getArea } from "@/data/areas";
import { breadcrumbSchema, faqSchema, graph, organizationSchema } from "@/lib/schema";
import { absoluteUrl, pageMetadata } from "@/lib/seo";

type Props = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return areas.map((area) => ({ slug: area.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const area = getArea(slug);
  if (!area) return {};
  return pageMetadata({
    title: area.title,
    description: area.description,
    path: `/service-area/${area.slug}`,
    image: area.image,
    imageAlt: area.imageAlt,
  });
}

export default async function AreaDetailPage({ params }: Props) {
  const { slug } = await params;
  const area = getArea(slug);
  if (!area) notFound();

  const form = (
    <section className="section section-gray" id="request">
      <div className="wrap area-form-wrap">
        <LeadForm source={`area-${area.slug}`} />
      </div>
    </section>
  );

  return (
    <>
      <JsonLd
        data={graph([
          breadcrumbSchema([
            { name: "Home", path: "/" },
            { name: "Service area", path: "/service-area" },
            { name: area.name, path: `/service-area/${area.slug}` },
          ]),
          {
            "@type": "Service",
            name: area.title,
            description: area.description,
            url: absoluteUrl(`/service-area/${area.slug}`),
            provider: { "@id": organizationSchema()["@id"] },
            areaServed: {
              "@type": "City",
              name: `${area.name}, Ohio`,
            },
          },
          faqSchema(area.faqs),
        ])}
      />
      <section className="page-hero">
        <div className="wrap">
          <Breadcrumbs
            items={[
              { href: "/", label: "Home" },
              { href: "/service-area", label: "Service area" },
              { href: `/service-area/${area.slug}`, label: area.name },
            ]}
          />
          <p className="eyebrow">{area.eyebrow}</p>
          <h1>{area.h1}</h1>
          <p>{area.hero}</p>
        </div>
      </section>
      <section className="section">
        <div className="wrap about-grid">
          <div>
            <p className="eyebrow">{area.name} roofing requests</p>
            <h2>{area.h1}</h2>
            <p className="answer-first">{area.answerFirst}</p>
            <p className="muted">
              Sending the form does not hire a contractor. You can also{" "}
              <Link href="/contact">request a quote</Link> or call{" "}
              <a href={`tel:${site.phoneTel}`}>{site.phoneDisplay}</a>.
            </p>
          </div>
          <div className="red-card">
            <ul>
              {area.highlights.map((item) => (
                <li key={item}><span className="check">✓</span> {item}</li>
              ))}
            </ul>
          </div>
        </div>
      </section>
      {area.form === "inline" ? form : null}
      <AreaSections sections={area.sections} />
      <section className="section section-gray">
        <div className="wrap">
          <div className="center">
            <p className="eyebrow">How a local request works</p>
            <h2>How Roofing Help Works</h2>
            <p className="muted">The same short path applies whether the house is in {area.name} or a nearby community.</p>
          </div>
          <div className="steps">
            <article className="step">
              <div className="num">01</div>
              <h3>Describe the roof and the ZIP code</h3>
              <p>Say what you can see from the ground or indoors. Include the ZIP so the request can be matched locally.</p>
            </article>
            <article className="step">
              <div className="num">02</div>
              <h3>A local contact follows up</h3>
              <p>Timing, access, and next steps can be discussed after the request is received.</p>
            </article>
            <article className="step">
              <div className="num">03</div>
              <h3>You decide what to do next</h3>
              <p>Repair, inspection, or replacement can be explained. You choose whether to proceed.</p>
            </article>
            <article className="step call-block">
              <p className="eyebrow">Prefer to talk now?</p>
              <h3>
                Call <a href={`tel:${site.phoneTel}`}>{site.phoneDisplay}</a>
              </h3>
              <p>Placeholder number. Swap in the live tracking number before ads go live.</p>
            </article>
          </div>
        </div>
      </section>
      <FaqSection
        items={area.faqs}
        title={`${area.name} roofing questions`}
        intro={`Local answers for homeowners requesting roofing help in ${area.name}.`}
      />
      {area.form === "end" ? form : null}
      <CtaBanner />
    </>
  );
}
