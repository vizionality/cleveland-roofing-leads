import { site } from "@/config/site";

export function HowItWorks({
  eyebrow = "How it works",
  title = "How Roofing Help Works",
  intro = "A simple process to request roof repair or a replacement estimate.",
  steps,
}: {
  eyebrow?: string;
  title?: string;
  intro?: string;
  steps?: { title: string; text: string }[];
}) {
  const items = steps ?? [
    {
      title: "Tell us what you need",
      text: "Fill out the short form or call. Include your ZIP and what is happening.",
    },
    {
      title: "We follow up",
      text: "A local roofing contact can confirm details and talk through timing.",
    },
    {
      title: "You review the options",
      text: "Repair, inspection, or replacement can be explained. You decide what to do next.",
    },
  ];

  return (
    <section className="section section-gray">
      <div className="wrap">
        <div className="center">
          <p className="eyebrow">{eyebrow}</p>
          <h2>{title}</h2>
          <p className="muted">{intro}</p>
        </div>
        <div className="steps">
          {items.map((step, index) => (
            <article className="step" key={step.title}>
              <div className="num">{String(index + 1).padStart(2, "0")}</div>
              <h3>{step.title}</h3>
              <p>{step.text}</p>
            </article>
          ))}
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
  );
}
