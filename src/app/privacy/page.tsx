import type { Metadata } from "next";
import { site } from "@/config/site";

export const metadata: Metadata = { title: "Privacy Policy" };

export default function PrivacyPage() {
  return (
    <section className="section">
      <div className="narrow prose">
        <p className="eyebrow">Legal</p>
        <h1>Privacy Policy</h1>
        <p>
          This placeholder policy describes how {site.name} handles information submitted through
          this website. Update it with counsel before launch.
        </p>
        <h2>Information we collect</h2>
        <p>
          Lead forms collect name, phone, ZIP code, service need, optional email, and optional
          details. We also store campaign parameters such as UTM values, gclid, referrer, and landing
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
  );
}
