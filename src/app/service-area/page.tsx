import type { Metadata } from "next";
import Link from "next/link";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { CtaBanner } from "@/components/CtaBanner";
import { FaqSection } from "@/components/FaqSection";
import { JsonLd } from "@/components/JsonLd";
import { LeadForm } from "@/components/LeadForm";
import { site } from "@/config/site";
import { areas } from "@/data/areas";
import { serviceAreaFaqs } from "@/data/faqs";
import { breadcrumbSchema, faqSchema, graph } from "@/lib/schema";
import { pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({
  title: "Cleveland and Greater Cleveland Service Area",
  description:
    "Roofing requests for Cleveland and nearby suburbs, with a local page for each listed community. Include a ZIP code so the request can be matched locally.",
  path: "/service-area",
  image: "/images/cleveland-carroll.jpg",
  imageAlt: "Brick house with a pitched roof on Carroll Avenue in Cleveland",
});

export default function ServiceAreaPage() {
  return (
    <>
      <JsonLd
        data={graph([
          breadcrumbSchema([
            { name: "Home", path: "/" },
            { name: "Service area", path: "/service-area" },
          ]),
          faqSchema(serviceAreaFaqs),
        ])}
      />
      <section className="page-hero">
        <div className="wrap">
          <Breadcrumbs items={[{ href: "/", label: "Home" }, { href: "/service-area", label: "Service area" }]} />
          <p className="eyebrow">Service area</p>
          <h1>Greater Cleveland Roofing Requests</h1>
          <p>
            This site collects homeowner requests for roof repair, replacement, leaks, storm damage,
            inspections, and gutters in Cleveland and nearby communities.
          </p>
        </div>
      </section>

      <section className="section">
        <div className="wrap about-grid">
          <div>
            <p className="eyebrow">Where requests come from</p>
            <h2>Cleveland and nearby suburbs</h2>
            <p className="answer-first">
              Greater Cleveland roofing requests cover the city of Cleveland and nearby suburbs.
              Include your ZIP code so the request can be matched locally. Nearby ZIPs outside the
              list below can still be submitted.
            </p>
            <p className="muted">
              Housing changes from older city streets to post-war suburbs and later west-side and
              southwest communities. Open the local page that matches the house, or send the form
              with the ZIP code if the community is not listed.
            </p>
          </div>
          <div className="red-card">
            <ul>
              <li><span className="check">✓</span> Cleveland and nearby suburbs</li>
              <li><span className="check">✓</span> A local page for each listed community</li>
              <li><span className="check">✓</span> ZIP codes outside the list can still be sent</li>
              <li><span className="check">✓</span> Repair, replacement, leaks, storms, and gutters</li>
            </ul>
          </div>
        </div>
      </section>

      <section className="section section-gray">
        <div className="wrap">
          <div className="center">
            <p className="eyebrow">Neighborhoods and suburbs</p>
            <h2>Open the page for the community</h2>
            <p className="muted">
              Each local page covers housing, typical roof issues, and weather for that place. The
              list is a guide, not a hard boundary.
            </p>
          </div>
          <div className="area-grid">
            {areas.map((area) => (
              <Link className="area-card" href={`/service-area/${area.slug}`} key={area.slug}>
                <h3>{area.name}</h3>
                <p>{area.cardSummary}</p>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="section section-cream">
        <div className="wrap">
          <div className="center">
            <p className="eyebrow">Local roofing conditions</p>
            <h2>Weather that shows up on Greater Cleveland roofs</h2>
            <p className="muted">
              The same region does not weather every roof the same way. Lakeshore streets and inland
              suburbs can see different wind and snow, but storms, leaves, and ice are widely shared.
            </p>
          </div>
          <div className="card-grid">
            <article className="mini-card">
              <h3><span className="icon-check">✓</span> Summer storms</h3>
              <p>Wind and hail can lift shingles and open flashing.</p>
            </article>
            <article className="mini-card">
              <h3><span className="icon-check">✓</span> Fall leaves</h3>
              <p>Clogged gutters can overflow at the roof edge.</p>
            </article>
            <article className="mini-card">
              <h3><span className="icon-check">✓</span> Lake-effect snow</h3>
              <p>Heavier near Lake Erie, with melt and ice that can find small openings.</p>
            </article>
            <article className="mini-card">
              <h3><span className="icon-check">✓</span> Freeze-thaw</h3>
              <p>Repeated freezing can push water under shingles at the eaves.</p>
            </article>
          </div>
          <div className="offer-bar">
            <div>
              <h3>Not sure which local page fits?</h3>
              <p>Send the ZIP code with the form. Nearby communities outside the list can still request help.</p>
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

      <section className="section">
        <div className="wrap">
          <div className="center">
            <p className="eyebrow">How it works</p>
            <h2>How Roofing Help Works</h2>
            <p className="muted">A local request starts with the house, the ZIP code, and the problem you can see.</p>
          </div>
          <div className="steps">
            <article className="step">
              <div className="num">01</div>
              <h3>Choose the community or send the ZIP</h3>
              <p>Open a local page, or use the form and include the ZIP code even if the suburb is not listed.</p>
            </article>
            <article className="step">
              <div className="num">02</div>
              <h3>A local contact follows up</h3>
              <p>The request can be matched locally so timing and next steps can be discussed.</p>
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
        items={serviceAreaFaqs}
        title="Service area questions"
        intro="Answers about Cleveland, nearby suburbs, ZIP codes, and local roofing requests."
      />

      <section className="section section-gray" id="request">
        <div className="wrap area-form-wrap">
          <LeadForm source="service-area" />
        </div>
      </section>
      <CtaBanner />
    </>
  );
}
