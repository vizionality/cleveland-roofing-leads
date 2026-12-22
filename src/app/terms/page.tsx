import type { Metadata } from "next";
import { site } from "@/config/site";

export const metadata: Metadata = { title: "Terms" };

export default function TermsPage() {
  return (
    <section className="section">
      <div className="narrow prose">
        <p className="eyebrow">Legal</p>
        <h1>Terms of Use</h1>
        <p>
          These placeholder terms apply to {site.name}. Replace them with reviewed terms before
          launch.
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
