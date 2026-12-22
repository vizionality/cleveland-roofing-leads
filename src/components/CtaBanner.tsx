import Image from "next/image";
import { site } from "@/config/site";

export function CtaBanner() {
  return (
    <section className="cta-shell">
      <div className="cta-banner">
        <Image
          src="/images/cta-brick-roof.jpg"
          alt=""
          fill
          sizes="100vw"
        />
        <div className="overlay" />
        <div className="inner">
          <h2>Need Roof Repair or a Free Estimate?</h2>
          <p>Request a callback or call now. Tell us what is happening with your Cleveland roof.</p>
          <a className="btn btn-white" href={`tel:${site.phoneTel}`}>
            {site.phoneDisplay}
          </a>
        </div>
      </div>
    </section>
  );
}
