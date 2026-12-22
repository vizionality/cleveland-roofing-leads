import type { Metadata } from "next";
import { CtaBanner } from "@/components/CtaBanner";
import { SiteImage } from "@/components/SiteImage";
import { LeadForm } from "@/components/LeadForm";

export const metadata: Metadata = {
  title: "Cleveland Service Area",
  description: "Roofing estimate requests for Cleveland and nearby Greater Cleveland communities.",
};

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
      <section className="page-hero">
        <div className="wrap">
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
            <h2>Neighborhoods and suburbs</h2>
            <p>
              Cleveland housing includes older gabled homes, brick two-stories, and suburban ranches.
              Weather is the common thread: summer storms, fall leaves in the gutters, and winter ice
              at the eaves.
            </p>
            <ul>
              {areas.map((area) => (
                <li key={area}>{area}</li>
              ))}
            </ul>
            <p>
              Include your ZIP code on the form so the request can be matched locally. Nearby ZIPs
              outside this list can still be submitted.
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
      <CtaBanner />
    </>
  );
}
