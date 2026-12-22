import type { Metadata } from "next";
import { CtaBanner } from "@/components/CtaBanner";
import { SiteImage } from "@/components/SiteImage";
import { LeadForm } from "@/components/LeadForm";
import { site } from "@/config/site";

export const metadata: Metadata = {
  title: "Contact",
  description: "Request a Cleveland roofing callback or use the placeholder contact details.",
};

export default function ContactPage() {
  return (
    <>
      <section className="page-hero">
        <div className="wrap">
          <p className="eyebrow">Contact</p>
          <h1>Request Roofing Help</h1>
          <p>Send the form or call. A local roofing follow-up can use the details you share.</p>
        </div>
      </section>
      <section className="section">
        <div className="wrap split-grid">
          <div>
            <h2>Cleveland, Ohio</h2>
            <p className="muted">{site.placeholderNotice}</p>
            <p>
              Phone: <a href={`tel:${site.phoneTel}`}>{site.phoneDisplay}</a>
            </p>
            <p>
              Email: <a href={`mailto:${site.email}`}>{site.email}</a>
            </p>
            <p>Hours: {site.hours}</p>
            <p>Service area: {site.serviceArea}</p>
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
