import type { Metadata } from "next";
import { JsonLd } from "@/components/JsonLd";
import { PageHero } from "@/components/PageHero";
import { site } from "@/config/site";
import { breadcrumbSchema, graph } from "@/lib/schema";
import { pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({
  title: "Privacy Policy",
  description:
    "Placeholder privacy policy for Cleveland Home Roofing, covering lead-form details, campaign parameters, and analytics placeholders.",
  path: "/privacy",
});

export default function PrivacyPage() {
  return (
    <>
      <JsonLd
        data={graph([
          breadcrumbSchema([
            { name: "Home", path: "/" },
            { name: "Privacy Policy", path: "/privacy" },
          ]),
        ])}
      />
      <PageHero
        crumbs={[{ href: "/", label: "Home" }, { href: "/privacy", label: "Privacy Policy" }]}
        eyebrow="Legal"
        title="Privacy Policy"
        lead="This placeholder policy explains what Cleveland Home Roofing collects when a homeowner sends a roofing request."
        source="privacy"
        secondaryHref="/contact"
        secondaryLabel="Contact"
      />
      <section className="section">
        <div className="narrow prose">
          <p className="answer-first">
            This placeholder policy explains what {site.name} collects when a homeowner sends a
            roofing request. Update it with counsel before launch.
          </p>
          <h2>Information we collect</h2>
          <p>
            Lead forms collect name, phone, ZIP code, service need, optional email, and optional
            details. We also store campaign parameters such as UTM values, Google and Meta ad click IDs, referrer, and landing
            page so advertising performance can be measured.
          </p>
          <h2>How information is used</h2>
          <p>
            Submissions are used to follow up about roofing requests and may be shared with local
            roofing contractors who serve the homeowner&apos;s area.
          </p>
          <h2>Analytics</h2>
          <p>
            Google Tag Manager and Google Analytics 4 can be enabled later. Until IDs are added, those
            scripts are not loaded.
          </p>
          <h2>Contact</h2>
          <p>
            Questions can be sent to {site.email} or {site.phoneDisplay}. These are placeholder
            contact details.
          </p>
        </div>
      </section>
    </>
  );
}
