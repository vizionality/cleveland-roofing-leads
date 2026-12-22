import { Faq } from "@/components/Faq";
import type { FaqItem } from "@/data/faqs";

export function FaqSection({
  items,
  title = "Roofing Questions",
  intro,
}: {
  items: FaqItem[];
  title?: string;
  intro: string;
}) {
  return (
    <section className="section">
      <div className="wrap faq-grid">
        <div>
          <p className="eyebrow">Frequently asked questions</p>
          <h2>{title}</h2>
          <p className="muted">{intro}</p>
        </div>
        <Faq items={items} />
      </div>
    </section>
  );
}
