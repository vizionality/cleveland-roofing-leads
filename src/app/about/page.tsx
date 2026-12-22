import type { Metadata } from "next";
import Link from "next/link";
import { CtaBanner } from "@/components/CtaBanner";
import { HowItWorks } from "@/components/HowItWorks";
import { JsonLd } from "@/components/JsonLd";
import { PageHero } from "@/components/PageHero";
import { SiteImage } from "@/components/SiteImage";
import { breadcrumbSchema, graph } from "@/lib/schema";
import { pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({
  title: "About",
  description:
    "Cleveland Home Roofing is a homeowner request desk for roof repair, replacement, leak, storm, inspection, and gutter follow-up in Greater Cleveland.",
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
      <PageHero
        crumbs={[{ href: "/", label: "Home" }, { href: "/about", label: "About" }]}
        eyebrow="About"
        title="A Cleveland Roofing Request Desk"
        lead="Cleveland Home Roofing helps homeowners ask for roof repair, replacement, leak, storm, inspection, and gutter follow-up."
        source="about"
      />
      <section className="section">
        <div className="wrap split-grid">
          <div className="photo-round">
            <SiteImage src="/images/asphalt-roofer.jpg" alt="Roofer working on an asphalt shingle roof" />
          </div>
          <div className="prose">
            <p className="answer-first">
              Cleveland Home Roofing is a website where homeowners request roofing follow-up. It is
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
          </div>
        </div>
      </section>
      <section className="section section-gray">
        <div className="wrap about-grid">
          <div>
            <p className="eyebrow">What a request can cover</p>
            <h2>Roof repair and replacement help from a local request desk.</h2>
            <p className="muted">
              Share what is happening with the roof. A local contractor can follow up about repair,
              replacement, leak tracing, storm damage, inspections, or gutters for Cleveland and
              nearby suburbs.
            </p>
          </div>
          <div className="red-card">
            <ul>
              <li><span className="check">✓</span> Free estimate requests</li>
              <li><span className="check">✓</span> Cleveland and nearby suburbs</li>
              <li><span className="check">✓</span> Repair, leaks, and storm damage</li>
              <li><span className="check">✓</span> Inspections and gutter issues</li>
            </ul>
          </div>
        </div>
      </section>
      <HowItWorks intro="The same short path used on the homepage applies when you start from the about page." />
      <CtaBanner />
    </>
  );
}
