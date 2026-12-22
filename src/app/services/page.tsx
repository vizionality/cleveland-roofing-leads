import type { Metadata } from "next";
import Link from "next/link";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { CtaBanner } from "@/components/CtaBanner";
import { FaqSection } from "@/components/FaqSection";
import { JsonLd } from "@/components/JsonLd";
import { SiteImage } from "@/components/SiteImage";
import { LeadForm } from "@/components/LeadForm";
import { site } from "@/config/site";
import { servicesIndexFaqs } from "@/data/faqs";
import { services } from "@/data/services";
import { breadcrumbSchema, faqSchema, graph } from "@/lib/schema";
import { pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({
  title: "Cleveland Roofing Services",
  description:
    "Compare Cleveland roof repair, replacement, storm, leak, inspection, and gutter services. See how a request works and send the form for local follow-up.",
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
          faqSchema(servicesIndexFaqs),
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
        <div className="wrap about-grid">
          <div>
            <p className="eyebrow">Choosing a service</p>
            <h2>Pick the request that matches the roof problem.</h2>
            <p className="muted">
              A services overview is useful when more than one issue is showing up at once. A missing
              shingle, a wet ceiling, and overflowing gutters can be related, but they are not the
              same request. Open the service page that fits best, or describe every symptom in the
              form so the follow-up can sort them.
            </p>
          </div>
          <div className="red-card">
            <ul>
              <li><span className="check">✓</span> Repair for isolated shingle or flashing damage</li>
              <li><span className="check">✓</span> Leak tracing when water is already inside</li>
              <li><span className="check">✓</span> Storm follow-up after wind or hail</li>
              <li><span className="check">✓</span> Replacement estimates for worn-out roofs</li>
              <li><span className="check">✓</span> Inspections and gutter drainage checks</li>
            </ul>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="wrap split-grid">
          <div className="photo-round">
            <SiteImage
              src="/images/autumn-roof.jpg"
              alt="Close-up of residential roofs with autumn leaves"
            />
          </div>
          <div>
            <p className="eyebrow">Seasonal service timing</p>
            <h2>Use the milder months to catch small roof problems.</h2>
            <p className="muted">
              Cleveland roofs take summer storms, fall leaves, and winter freeze-thaw. A service
              request in spring or fall can deal with lifted shingles, tired flashing, and clogged
              gutters before snow and ice make the same openings harder to reach.
            </p>
            <div className="card-grid">
              <article className="mini-card">
                <h3><span className="icon-check">✓</span> After summer storms</h3>
                <p>Wind and hail can loosen ridge caps and open flashing joints.</p>
              </article>
              <article className="mini-card">
                <h3><span className="icon-check">✓</span> Before winter access gets hard</h3>
                <p>Fall is a practical time to request repair, gutters, or an inspection.</p>
              </article>
              <article className="mini-card">
                <h3><span className="icon-check">✓</span> After a thaw</h3>
                <p>New ceiling stains near outside walls can point to ice-dam backup.</p>
              </article>
              <article className="mini-card">
                <h3><span className="icon-check">✓</span> When the roof is simply older</h3>
                <p>Widespread curling or granule loss may call for a replacement estimate.</p>
              </article>
            </div>
          </div>
        </div>
      </section>

      <section className="section section-cream">
        <div className="wrap">
          <div className="center">
            <p className="eyebrow">What the services cover</p>
            <h2>The roof, the flashing, and the water leaving the house</h2>
            <p className="muted">
              Cleveland service requests usually involve the shingle surface, the details that keep
              water out, and the gutters that carry water away.
            </p>
          </div>
          <div className="two-cards">
            <article className="list-card">
              <h3>Roof surface and weatherproofing</h3>
              <ul>
                <li><span className="tick">✓</span> Missing, cracked, or lifted shingles</li>
                <li><span className="tick">✓</span> Ridge caps, hips, and valleys</li>
                <li><span className="tick">✓</span> Chimney, vent, and pipe-boot flashing</li>
                <li><span className="tick">✓</span> Roof-to-wall joints and drip edge</li>
                <li><span className="tick">✓</span> Storm impact and wind-lifted tabs</li>
                <li><span className="tick">✓</span> Aging roofs that may need replacement</li>
              </ul>
            </article>
            <article className="list-card">
              <h3>Leaks, drainage, and winter moisture</h3>
              <ul>
                <li><span className="tick">✓</span> Ceiling stains, drips, and attic moisture</li>
                <li><span className="tick">✓</span> Ice-dam backup at the eaves</li>
                <li><span className="tick">✓</span> Clogged gutters and downspouts</li>
                <li><span className="tick">✓</span> Fascia and roof-edge overflow</li>
                <li><span className="tick">✓</span> Low-slope porch or addition roofs</li>
                <li><span className="tick">✓</span> Inspection notes before a repair decision</li>
              </ul>
            </article>
          </div>
          <div className="offer-bar">
            <div>
              <h3>Not sure which service to open?</h3>
              <p>Send one request with every symptom. There is no obligation after you ask for a callback.</p>
            </div>
            <div className="offer-actions">
              <a className="btn btn-primary" href="#request">
                Request service
              </a>
              <a className="phone-link" href={`tel:${site.phoneTel}`}>
                {site.phoneDisplay}
              </a>
            </div>
          </div>
        </div>
      </section>

      <section className="section section-gray">
        <div className="wrap">
          <div className="center">
            <p className="eyebrow">How a services request works</p>
            <h2>How Roofing Help Works</h2>
            <p className="muted">
              The same short path works whether you need a repair, an inspection, or a replacement estimate.
            </p>
          </div>
          <div className="steps">
            <article className="step">
              <div className="num">01</div>
              <h3>Choose a service or describe the problem</h3>
              <p>Open a service page, or use the form and list what you can see from the ground or indoors.</p>
            </article>
            <article className="step">
              <div className="num">02</div>
              <h3>A local contact follows up</h3>
              <p>The request can be matched by ZIP code so timing and next steps can be discussed.</p>
            </article>
            <article className="step">
              <div className="num">03</div>
              <h3>You decide what to do next</h3>
              <p>Repair, inspection, gutter work, or replacement can be explained. You choose whether to proceed.</p>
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
        items={servicesIndexFaqs}
        title="Services questions"
        intro="Answers about choosing a Cleveland roofing service, combining issues, and sending a request."
      />

      <section className="section section-gray" id="request">
        <div className="wrap" style={{ maxWidth: 520 }}>
          <LeadForm source="services-index" />
        </div>
      </section>
      <CtaBanner />
    </>
  );
}
