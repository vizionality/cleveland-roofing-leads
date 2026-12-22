import type { Metadata } from "next";
import Link from "next/link";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { CtaBanner } from "@/components/CtaBanner";
import { JsonLd } from "@/components/JsonLd";
import { SiteImage } from "@/components/SiteImage";
import { LeadForm } from "@/components/LeadForm";
import { services } from "@/data/services";
import { breadcrumbSchema, graph } from "@/lib/schema";
import { pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({
  title: "Cleveland Roofing Services",
  description:
    "Roof repair, replacement, storm damage, leak repair, inspections, and gutters for Cleveland and Greater Cleveland homes.",
  path: "/services",
  image: "/images/unsplash-roofer.jpg",
  imageAlt: "Roofer working on a residential shingle roof",
});

export default function ServicesPage() {
  return (
    <>
      <JsonLd
        data={graph([
          breadcrumbSchema([
            { name: "Home", path: "/" },
            { name: "Services", path: "/services" },
          ]),
        ])}
      />
      <section className="page-hero">
        <div className="wrap">
          <Breadcrumbs items={[{ href: "/", label: "Home" }, { href: "/services", label: "Services" }]} />
          <p className="eyebrow">Services</p>
          <h1>Roofing Help for Cleveland Homes</h1>
          <p>
            Cleveland Home Roofing collects homeowner requests for roof repair, replacement, leaks,
            storm damage, inspections, and gutters. Choose a service, then send the form.
          </p>
        </div>
      </section>
      <section className="section">
        <div className="wrap">
          <p className="answer-first">
            Start with the problem you can see: missing shingles, a ceiling stain, storm damage, an
            aging roof, or gutters that overflow. Each service page explains what that request covers
            in Cleveland weather, including freeze-thaw cycles, lake-effect snow, and summer storms.
          </p>
          <div className="service-grid">
            {services.map((service) => (
              <Link className="service-card" href={`/services/${service.slug}`} key={service.slug}>
                <SiteImage src={service.image} alt={service.imageAlt} sizes="(max-width: 960px) 100vw, 360px" />
                <div className="body">
                  <h2>{service.title}</h2>
                  <p>{service.summary}</p>
                </div>
              </Link>
            ))}
          </div>
          <p>
            Not sure which request fits? Read the <Link href="/service-area">Greater Cleveland service area</Link>{" "}
            or the <Link href="/blog">homeowner roofing guides</Link>.
          </p>
        </div>
      </section>
      <section className="section section-gray">
        <div className="wrap" style={{ maxWidth: 520 }}>
          <LeadForm source="services-index" />
        </div>
      </section>
      <CtaBanner />
    </>
  );
}
