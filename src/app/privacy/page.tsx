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
          <h2>Phone calls</h2>
          <p>
            An AI assistant answers our phone. Calls may be recorded and transcribed. We save the
            caller&apos;s phone number and the details they give, such as name, address, ZIP code,
            email, and roof problem. The assistant asks for permission before details are shared with
            a contractor. An outside phone service answers the calls and stores the recordings for us.
          </p>
          <h2>How information is used</h2>
          <p>
            Submissions are used to follow up about roofing requests and may be shared with local
            roofing contractors who serve the homeowner&apos;s area.
          </p>
          <h2>Analytics</h2>
          <p>
            We use Google Tag Manager and Google Analytics to see how people find and use this site,
            including page visits, taps on the phone number, and sent forms. Google Analytics uses
            cookies. We do not send your name, phone number, email, or request details to Google
            Analytics.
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
