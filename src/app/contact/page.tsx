import type { Metadata } from "next";
import Link from "next/link";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { CtaBanner } from "@/components/CtaBanner";
import { JsonLd } from "@/components/JsonLd";
import { SiteImage } from "@/components/SiteImage";
import { LeadForm } from "@/components/LeadForm";
import { site } from "@/config/site";
import { breadcrumbSchema, graph } from "@/lib/schema";
import { pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({
  title: "Contact",
  description:
    "Request a Cleveland roofing callback for repair, replacement, leaks, storms, inspections, or gutters. Phone and email on this page are placeholders until launch.",
  path: "/contact",
  image: "/images/american-suburban.jpg",
  imageAlt: "Two-story suburban house with a gray shingle roof",
});

export default function ContactPage() {
  return (
    <>
      <JsonLd
        data={graph([
          breadcrumbSchema([
            { name: "Home", path: "/" },
            { name: "Contact", path: "/contact" },
          ]),
        ])}
      />
      <section className="page-hero">
        <div className="wrap">
          <Breadcrumbs items={[{ href: "/", label: "Home" }, { href: "/contact", label: "Contact" }]} />
          <p className="eyebrow">Contact</p>
          <h1>Request Roofing Help</h1>
          <p>Send the form or call. A local roofing follow-up can use the details you share.</p>
        </div>
      </section>
      <section className="section">
        <div className="wrap split-grid">
          <div>
            <h2>Cleveland, Ohio</h2>
            <p className="answer-first">
              Use the form to request roof repair, replacement, leak, storm, inspection, or gutter
              follow-up in Greater Cleveland. Include your ZIP code. Sending the form does not hire a
              contractor.
            </p>
            <p className="muted">{site.placeholderNotice}</p>
            <p>
              Phone: <a href={`tel:${site.phoneTel}`}>{site.phoneDisplay}</a>
            </p>
            <p>
              Email: <a href={`mailto:${site.email}`}>{site.email}</a>
            </p>
            <p>Hours: {site.hours}</p>
            <p>Service area: {site.serviceArea}</p>
            <p>
              See which communities are listed on the <Link href="/service-area">service area</Link> page.
            </p>
            <div className="photo-round" style={{ marginTop: 18 }}>
              <SiteImage src="/images/american-suburban.jpg" alt="Two-story suburban house with a gray shingle roof" />
            </div>
          </div>
          <LeadForm source="contact" heading="Request service" />
        </div>
      </section>
      <CtaBanner />
    </>
  );
}
