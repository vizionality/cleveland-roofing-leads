import type { Metadata } from "next";
import Link from "next/link";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { CtaBanner } from "@/components/CtaBanner";
import { FaqSection } from "@/components/FaqSection";
import { JsonLd } from "@/components/JsonLd";
import { SiteImage } from "@/components/SiteImage";
import { LeadForm } from "@/components/LeadForm";
import { serviceAreaFaqs } from "@/data/faqs";
import { breadcrumbSchema, faqSchema, graph } from "@/lib/schema";
import { pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({
  title: "Cleveland and Greater Cleveland Service Area",
  description:
    "Roofing estimate requests for Cleveland, Lakewood, Parma, Cleveland Heights, Shaker Heights, Euclid, and nearby Greater Cleveland communities.",
  path: "/service-area",
  image: "/images/cleveland-carroll.jpg",
  imageAlt: "Brick house with a pitched roof on Carroll Avenue in Cleveland",
});

const areas = [
  "Cleveland",
  "Lakewood",
  "Parma",
  "Cleveland Heights",
  "Shaker Heights",
  "Euclid",
  "Garfield Heights",
  "Maple Heights",
  "South Euclid",
  "University Heights",
  "Brooklyn",
  "Parma Heights",
  "Fairview Park",
  "Rocky River",
  "Westlake",
  "Strongsville",
];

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
        <div className="wrap split-grid">
          <div className="photo-round">
            <SiteImage
              src="/images/cleveland-carroll.jpg"
              alt="Brick house with a pitched roof on Carroll Avenue in Cleveland's Ohio City neighborhood"
            />
          </div>
          <div className="prose">
            <p className="answer-first">
              Greater Cleveland roofing requests cover the city of Cleveland and nearby suburbs.
              Include your ZIP code so the request can be matched locally. Nearby ZIPs outside the
              list below can still be submitted.
            </p>
            <h2>Neighborhoods and suburbs</h2>
            <p>
              Cleveland housing includes older gabled homes, brick two-stories, and suburban ranches.
              Weather is the common thread: summer storms, fall leaves in the gutters, lake-effect
              snow, and winter ice at the eaves.
            </p>
            <ul>
              {areas.map((area) => (
                <li key={area}>{area}</li>
              ))}
            </ul>
            <h2>Local roofing conditions</h2>
            <table className="fact-table">
              <thead>
                <tr>
                  <th>Condition</th>
                  <th>Why it matters for roofs</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td>Summer storms</td>
                  <td>Wind and hail can lift shingles and open flashing.</td>
                </tr>
                <tr>
                  <td>Fall leaves</td>
                  <td>Clogged gutters can overflow at the roof edge.</td>
                </tr>
                <tr>
                  <td>Lake-effect snow and freeze-thaw</td>
                  <td>Ice dams and repeated freezing can push water under shingles.</td>
                </tr>
              </tbody>
            </table>
            <p>
              Browse <Link href="/services">roofing services</Link> or read{" "}
              <Link href="/blog/ice-dams-cleveland-roofs">how ice dams form on Cleveland roofs</Link>.
            </p>
          </div>
        </div>
      </section>
      <section className="section section-gray">
        <div className="wrap split-grid">
          <div className="photo-round">
            <SiteImage
              src="/images/cleveland-bridge.jpg"
              alt="Houses along Bridge Avenue in Cleveland's Ohio City neighborhood"
            />
          </div>
          <LeadForm source="service-area" />
        </div>
      </section>
      <FaqSection
        items={serviceAreaFaqs}
        title="Service area questions"
        intro="Answers about Cleveland, nearby suburbs, ZIP codes, and local roofing requests."
      />
      <CtaBanner />
    </>
  );
}
