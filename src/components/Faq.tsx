"use client";

import { useState } from "react";

export function Faq({ items }: { items: { q: string; a: string }[] }) {
  const [open, setOpen] = useState<number | null>(0);
  return (
    <div>
      {items.map((item, index) => {
        const expanded = open === index;
        const panelId = `faq-panel-${index}-${item.q.slice(0, 24).replace(/\W+/g, "-").toLowerCase()}`;
        return (
          <div className="faq-item" key={item.q}>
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
