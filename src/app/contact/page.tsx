import type { Metadata } from "next";
import Link from "next/link";
import { CtaBanner } from "@/components/CtaBanner";
import { HowItWorks } from "@/components/HowItWorks";
import { JsonLd } from "@/components/JsonLd";
import { PageHero } from "@/components/PageHero";
import { SiteImage } from "@/components/SiteImage";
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
      <PageHero
        crumbs={[{ href: "/", label: "Home" }, { href: "/contact", label: "Contact" }]}
        eyebrow="Contact"
        title="Request Roofing Help"
        lead="Send the form or call. A local roofing follow-up can use the details you share."
        source="contact"
        secondaryHref="/service-area"
        secondaryLabel="Service Area"
      />
      <section className="section">
        <div className="wrap split-grid">
          <div className="photo-round">
            <SiteImage src="/images/american-suburban.jpg" alt="Two-story suburban house with a gray shingle roof" />
          </div>
          <div>
            <p className="eyebrow">Cleveland, Ohio</p>
            <h2>How to reach the request desk</h2>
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
          </div>
        </div>
      </section>
      <HowItWorks intro="A contact request follows the same short path as the homepage form." />
      <CtaBanner />
    </>
  );
}
