import type { Metadata } from "next";
import Link from "next/link";
import { CtaBanner } from "@/components/CtaBanner";
import { SiteImage } from "@/components/SiteImage";
import { LeadForm } from "@/components/LeadForm";
import { services } from "@/data/services";

export const metadata: Metadata = {
  title: "Roofing Services",
  description: "Roof repair, replacement, storm damage, leak repair, inspections, and gutters in Cleveland.",
};

export default function ServicesPage() {
  return (
    <>
      <section className="page-hero">
        <div className="wrap">
          <p className="eyebrow">Services</p>
          <h1>Roofing Help for Cleveland Homes</h1>
          <p>Choose a service, then send the form. Requests can cover repair, replacement, leaks, storms, inspections, and gutters.</p>
        </div>
      </section>
      <section className="section">
        <div className="wrap service-grid">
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
