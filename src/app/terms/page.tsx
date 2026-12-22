import type { Metadata } from "next";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { JsonLd } from "@/components/JsonLd";
import { site } from "@/config/site";
import { breadcrumbSchema, graph } from "@/lib/schema";
import { pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({
  title: "Terms of Use",
  description:
    "Placeholder terms for Cleveland Home Roofing. Sending a roofing request does not hire a contractor or guarantee a price.",
  path: "/terms",
});

export default function TermsPage() {
  return (
    <section className="section">
      <JsonLd
        data={graph([
          breadcrumbSchema([
            { name: "Home", path: "/" },
            { name: "Terms of Use", path: "/terms" },
          ]),
        ])}
      />
      <div className="narrow prose">
        <Breadcrumbs items={[{ href: "/", label: "Home" }, { href: "/terms", label: "Terms of Use" }]} />
        <p className="eyebrow">Legal</p>
        <h1>Terms of Use</h1>
        <p className="answer-first">
          These placeholder terms say that a roofing request is a follow-up ask, not a contract for
          repairs. Replace them with reviewed terms before launch.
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
        <h2>Placeholder content</h2>
        <p>
          Reviews, phone numbers, and email addresses on this site are placeholders until real
          details are supplied.
        </p>
        <h2>Contact</h2>
        <p>
          {site.email} · {site.phoneDisplay}
        </p>
      </div>
    </section>
  );
}
