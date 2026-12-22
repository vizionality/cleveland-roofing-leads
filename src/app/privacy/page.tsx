import type { Metadata } from "next";
import Link from "next/link";
import { JsonLd } from "@/components/JsonLd";
import { PageHero } from "@/components/PageHero";
import { site } from "@/config/site";
import { breadcrumbSchema, graph } from "@/lib/schema";
import { pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({
  title: "Privacy Policy",
  description:
    "How Cleveland Home Roofing handles the details you send in a roofing request, along with campaign parameters and analytics.",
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
        lead="What we collect when you send a roofing request, how it is used, and who it may be shared with."
        source="privacy"
        secondaryHref="/contact"
        secondaryLabel="Contact"
      />
      <section className="section">
        <div className="narrow prose">
          <p className="answer-first">
            This policy explains what {site.name} collects when a homeowner sends a
            roofing request.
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
            Send privacy questions through the <Link href="/contact">contact page</Link>.
          </p>
        </div>
      </section>
    </>
  );
}
