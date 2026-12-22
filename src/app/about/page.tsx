import type { Metadata } from "next";
import Link from "next/link";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { CtaBanner } from "@/components/CtaBanner";
import { JsonLd } from "@/components/JsonLd";
import { SiteImage } from "@/components/SiteImage";
import { LeadForm } from "@/components/LeadForm";
import { breadcrumbSchema, graph } from "@/lib/schema";
import { pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({
  title: "About",
  description:
    "Cleveland Roofing Pros is a homeowner request desk for roof repair, replacement, leak, storm, inspection, and gutter follow-up in Greater Cleveland.",
  path: "/about",
  image: "/images/asphalt-roofer.jpg",
  imageAlt: "Roofer working on an asphalt shingle roof",
});

export default function AboutPage() {
  return (
    <>
      <JsonLd
        data={graph([
          breadcrumbSchema([
            { name: "Home", path: "/" },
            { name: "About", path: "/about" },
          ]),
        ])}
      />
      <section className="page-hero">
        <div className="wrap">
          <Breadcrumbs items={[{ href: "/", label: "Home" }, { href: "/about", label: "About" }]} />
          <p className="eyebrow">About</p>
          <h1>A Cleveland Roofing Request Desk</h1>
          <p>
            Cleveland Roofing Pros helps homeowners ask for roof repair, replacement, leak, storm,
            inspection, and gutter follow-up.
          </p>
        </div>
      </section>
      <section className="section">
        <div className="wrap split-grid">
          <div className="photo-round">
            <SiteImage src="/images/asphalt-roofer.jpg" alt="Roofer working on an asphalt shingle roof" />
          </div>
          <div className="prose">
            <p className="answer-first">
              Cleveland Roofing Pros is a website where homeowners request roofing follow-up. It is
              not a claim of licenses, reviews, or a published street address.
            </p>
            <h2>What this site does</h2>
            <p>
              Homeowners send a request through this website. Those requests can be shared with
              local roofing contractors who serve Greater Cleveland.
            </p>
            <p>
              Copy, photos, and the logo are written for Cleveland roofing. Stock photographs show
              typical houses and roofing work. They are not photos of this brand&apos;s jobs or crews.
            </p>
            <h2>What we will not invent</h2>
            <ul>
              <li>Customer reviews</li>
              <li>License numbers</li>
              <li>A street address</li>
              <li>A live phone number, until one is supplied</li>
            </ul>
            <p>
              Learn how requests work on the <Link href="/services">services</Link> and{" "}
              <Link href="/service-area">service area</Link> pages, or read the{" "}
              <Link href="/blog">Cleveland roofing guides</Link>.
            </p>
            <div className="inner-form-wrap">
              <LeadForm source="about" />
            </div>
          </div>
        </div>
      </section>
      <CtaBanner />
    </>
  );
}
