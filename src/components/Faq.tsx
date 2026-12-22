"use client";

import { useEffect, useState } from "react";
import { faqId } from "@/lib/faqId";

export function Faq({ items }: { items: { q: string; a: string }[] }) {
  const [open, setOpen] = useState<number | null>(0);

  // Search results link to one question. Open it, then bring it into view.
  useEffect(() => {
    function openLinked() {
      const index = items.findIndex((item) => `#${faqId(item.q)}` === window.location.hash);
      if (index < 0) return;
      setOpen(index);
      requestAnimationFrame(() => document.getElementById(faqId(items[index].q))?.scrollIntoView());
    }
    openLinked();
    window.addEventListener("hashchange", openLinked);
    return () => window.removeEventListener("hashchange", openLinked);
  }, [items]);

  return (
    <div>
      {items.map((item, index) => {
        const expanded = open === index;
        const panelId = `faq-panel-${index}-${item.q.slice(0, 24).replace(/\W+/g, "-").toLowerCase()}`;
        return (
          <div className="faq-item" id={faqId(item.q)} key={item.q}>
            <h3>
              <button
                type="button"
                aria-expanded={expanded}
                aria-controls={panelId}
                onClick={() => setOpen(expanded ? null : index)}
              >
                <span>{item.q}</span>
                <span className="plus" aria-hidden="true">
                  {expanded ? "–" : "+"}
                </span>
              </button>
            </h3>
            <div className="answer" id={panelId} hidden={!expanded}>
              {item.a}
            </div>
          </div>
        );
      })}
    </div>
  );
}
