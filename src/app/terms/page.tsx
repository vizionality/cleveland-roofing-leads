import type { Metadata } from "next";
import Link from "next/link";
import { JsonLd } from "@/components/JsonLd";
import { PageHero } from "@/components/PageHero";
import { breadcrumbSchema, graph } from "@/lib/schema";
import { pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({
  title: "Terms of Use",
  description:
    "Terms for using Cleveland Home Roofing. Sending a roofing request does not hire a contractor or guarantee a price.",
  path: "/terms",
});

export default function TermsPage() {
  return (
    <>
      <JsonLd
        data={graph([
          breadcrumbSchema([
            { name: "Home", path: "/" },
            { name: "Terms of Use", path: "/terms" },
          ]),
        ])}
      />
      <PageHero
        crumbs={[{ href: "/", label: "Home" }, { href: "/terms", label: "Terms of Use" }]}
        eyebrow="Legal"
        title="Terms of Use"
        lead="What it means to send a roofing request through this site, and what it does not commit you to."
        source="terms"
        secondaryHref="/contact"
        secondaryLabel="Contact"
      />
      <section className="section">
        <div className="narrow prose">
          <p className="answer-first">
            A roofing request asks for a follow-up. It is not a contract for repairs.
          </p>
          <h2>Lead requests</h2>
          <p>
            Sending a form asks for a follow-up about roofing services. It does not create a contract
            for repairs, guarantee a price, or obligate you to hire a contractor.
          </p>
          <h2>No professional advice</h2>
          <p>
            Blog articles are general homeowner information. They are not engineering, insurance, or
            legal advice.
          </p>
          <h2>Contact</h2>
          <p>
            Send questions about these terms through the <Link href="/contact">contact page</Link>.
          </p>
        </div>
      </section>
    </>
  );
}
