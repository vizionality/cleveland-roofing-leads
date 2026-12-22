import Link from "next/link";
import { CtaBanner } from "@/components/CtaBanner";
import { SiteImage } from "@/components/SiteImage";
import { Faq } from "@/components/Faq";
import { LeadForm } from "@/components/LeadForm";
import { site } from "@/config/site";

const faqs = [
  {
    q: "What is included when I request roofing help?",
    a: "You share your name, phone, ZIP, and what is happening. A local follow-up can discuss repair, replacement, leak, storm, inspection, or gutter needs. Sending the form does not hire a contractor.",
  },
  {
    q: "How do I know if I need a repair or a replacement?",
    a: "Isolated missing shingles or a single flashing leak can often be repaired. Widespread curling, repeated leaks, or a roof near the end of its life may point to replacement. An inspection is the practical way to tell.",
  },
  {
    q: "Do you help after storms and ice dams?",
    a: "Yes. Use the form for wind damage, hail, ceiling stains, and ice-dam leaks. Stay off the roof if it is wet or icy.",
  },
  {
    q: "Which Cleveland-area communities can request service?",
    a: "The site is built for Cleveland and nearby communities such as Lakewood, Parma, Cleveland Heights, Shaker Heights, Euclid, and other Greater Cleveland ZIPs.",
  },
  {
    q: "How do I request a free estimate?",
    a: "Fill out the form on this page or call the placeholder number. Include your ZIP code so the request can be matched locally.",
  },
  {
    q: "Is there any obligation after I request a quote?",
    a: "No. Requesting a callback does not obligate you to hire a contractor or accept a proposal.",
  },
];

export default function HomePage() {
  return (
    <>
      <section className="hero-shell">
        <div className="hero">
          <div className="hero-grid">
            <div>
              <p className="eyebrow">Roof repair, replacement, and storm help in Cleveland</p>
              <h1>Keep Your Cleveland Roof Dry, Sealed, and Ready</h1>
              <p className="lead">
                Local roofing follow-up for leaks, missing shingles, storm damage, inspections, and
                replacement estimates. Tell us what is wrong today, or request a seasonal roof check
                before the next freeze.
              </p>
              <div className="badges">
                <span className="badge"><span aria-hidden="true">⌂</span> Free estimate requests</span>
                <span className="badge"><span aria-hidden="true">☂</span> Storm and leak help</span>
                <span className="badge"><span aria-hidden="true">✓</span> Repair or replacement</span>
              </div>
              <div className="hero-actions">
                <a className="btn btn-primary" href="#request">
                  Request Service
                </a>
                <Link className="btn btn-dark" href="/services/roof-inspection">
                  Roof Inspection
                </Link>
              </div>
            </div>
            <div id="request">
              <LeadForm source="home-hero" />
            </div>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="wrap about-grid">
          <div>
            <p className="eyebrow">About Cleveland Roofing Pros</p>
            <h2>Roof Repair and Replacement Help From a Local Request Desk.</h2>
              <p className="muted">
              Cleveland Roofing Pros helps homeowners in Cleveland and nearby suburbs request
              roofing follow-up. Share what is happening with your roof, and a local contractor can
              follow up about repair, replacement, leak tracing, storm damage, inspections, or
              gutters.
            </p>
          </div>
          <div className="red-card">
            <ul>
              <li><span className="check">✓</span> Free estimate requests</li>
              <li><span className="check">✓</span> Cleveland and nearby suburbs</li>
              <li><span className="check">✓</span> Repair, leaks, and storm damage</li>
              <li><span className="check">✓</span> Inspections and gutter issues</li>
            </ul>
          </div>
        </div>
      </section>

      <section className="section section-gray">
        <div className="wrap split-grid">
          <div className="photo-round">
            <SiteImage src="/images/living-room.jpg" alt="Bright living room inside a well-kept home" />
          </div>
          <div>
            <p className="eyebrow">Seasonal roof inspection</p>
            <h2>Check it in fall. Stay drier all winter.</h2>
            <p className="muted">
              A roof inspection is the local version of a seasonal tune-up. Before lake-effect snow
              and freeze-thaw cycles, a visit can catch lifted shingles, tired flashing, and clogged
              gutters while repairs are still straightforward.
            </p>
            <div className="card-grid">
              <article className="mini-card">
                <h3><span className="icon-check">✓</span> Full look before the cold</h3>
                <p>Shingles, flashing, vents, and the roof edge checked in the milder season.</p>
              </article>
              <article className="mini-card">
                <h3><span className="icon-check">✓</span> Priority notes for winter</h3>
                <p>Know which issues should be handled before ice and snow arrive.</p>
              </article>
              <article className="mini-card">
                <h3><span className="icon-check">✓</span> Clear next steps</h3>
                <p>Repair, monitor, or replace, explained in plain language.</p>
              </article>
              <article className="mini-card">
                <h3><span className="icon-check">✓</span> Free estimate request</h3>
                <p>Send the form. There is no obligation to hire anyone.</p>
              </article>
            </div>
          </div>
        </div>
      </section>

      <section className="section section-cream">
        <div className="wrap">
          <div className="center">
            <p className="eyebrow">Inside every roof inspection</p>
            <h2>One Visit, the Roof System Covered</h2>
            <p className="muted">
              A practical checklist for asphalt roofs and the gutters that drain them.
            </p>
          </div>
          <div className="two-cards">
            <article className="list-card">
              <h3>Roof surface and flashing</h3>
              <ul>
                <li><span className="tick">✓</span> Shingle condition, curling, and granule loss</li>
                <li><span className="tick">✓</span> Missing tabs, lifted edges, and exposed nails</li>
                <li><span className="tick">✓</span> Ridge caps and hip lines</li>
                <li><span className="tick">✓</span> Valleys and roof-to-wall joints</li>
                <li><span className="tick">✓</span> Chimney, vent, and pipe-boot flashing</li>
                <li><span className="tick">✓</span> Drip edge and eaves</li>
                <li><span className="tick">✓</span> Signs of prior patch repairs</li>
                <li><span className="tick">✓</span> Storm or hail impact clues</li>
              </ul>
            </article>
            <article className="list-card">
              <h3>Drainage, attic, and winter risks</h3>
              <ul>
                <li><span className="tick">✓</span> Gutter pitch, clogs, and downspouts</li>
                <li><span className="tick">✓</span> Fascia and roof-edge moisture</li>
                <li><span className="tick">✓</span> Ice-dam risk at the eaves</li>
                <li><span className="tick">✓</span> Attic ventilation openings</li>
                <li><span className="tick">✓</span> Wet insulation or daylight in the attic</li>
                <li><span className="tick">✓</span> Interior stain locations</li>
                <li><span className="tick">✓</span> Low-slope porch or addition roofs</li>
                <li><span className="tick">✓</span> Photos and a written summary when available</li>
              </ul>
            </article>
          </div>
          <div className="offer-bar">
            <div>
              <h3>Request a free roof inspection estimate</h3>
              <p>Fall and spring are practical times in Cleveland. No obligation after you send the form.</p>
            </div>
            <div className="offer-actions">
              <Link className="btn btn-primary" href="/contact">
                Request inspection
              </Link>
              <a className="phone-link" href={`tel:${site.phoneTel}`}>
                {site.phoneDisplay}
              </a>
            </div>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="wrap">
          <p className="eyebrow">Customer reviews</p>
          <h2>Homeowner Feedback Will Appear Here</h2>
          <p className="muted">
            These cards keep the template layout. They are placeholders, not real reviews, and should
            be replaced before launch.
          </p>
          <div className="review-grid">
            {[
              "Placeholder quote about a roof leak follow-up. Replace this with a real homeowner review.",
              "Placeholder quote about a replacement estimate. Replace this with a real homeowner review.",
              "Placeholder quote about storm damage. Replace this with a real homeowner review.",
              "Placeholder quote about a roof inspection. Replace this with a real homeowner review.",
            ].map((quote, index) => (
              <article className="review-card" key={quote}>
                <span className="placeholder-flag">Placeholder review</span>
                <div className="stars" aria-hidden="true">★★★★★</div>
                <p>“{quote}”</p>
                <div className="who">Sample Name {index + 1} · Cleveland area</div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="section section-gray">
        <div className="wrap">
          <div className="center">
            <p className="eyebrow">How it works</p>
            <h2>How Roofing Help Works</h2>
            <p className="muted">A simple process to request roof repair or a replacement estimate.</p>
          </div>
          <div className="steps">
            <article className="step">
              <div className="num">01</div>
              <h3>Tell us what you need</h3>
              <p>Fill out the short form or call. Include your ZIP and what is happening.</p>
            </article>
            <article className="step">
              <div className="num">02</div>
              <h3>We follow up</h3>
              <p>A local roofing contact can confirm details and talk through timing.</p>
            </article>
            <article className="step">
              <div className="num">03</div>
              <h3>You review the options</h3>
              <p>Repair, inspection, or replacement can be explained. You decide what to do next.</p>
            </article>
            <article className="step call-block">
              <p className="eyebrow">Prefer to talk now?</p>
              <h3>
                Call <a href={`tel:${site.phoneTel}`}>{site.phoneDisplay}</a>
              </h3>
              <p>Placeholder number. Swap in the live tracking number before ads go live.</p>
            </article>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="wrap faq-grid">
          <div>
            <p className="eyebrow">Frequently asked questions</p>
            <h2>Roofing Questions</h2>
            <p className="muted">Find answers to common questions about roof repair and replacement requests in Cleveland.</p>
          </div>
          <Faq items={faqs} />
        </div>
      </section>

      <CtaBanner />
    </>
  );
}
