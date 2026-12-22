"use client";

import { useState } from "react";

export function Faq({ items }: { items: { q: string; a: string }[] }) {
  const [open, setOpen] = useState<number | null>(0);
  return (
    <div>
      {items.map((item, index) => {
        const expanded = open === index;
        return (
          <div className="faq-item" key={item.q}>
            <button
              type="button"
              aria-expanded={expanded}
              onClick={() => setOpen(expanded ? null : index)}
            >
              <span>{item.q}</span>
              <span className="plus" aria-hidden="true">
                {expanded ? "–" : "+"}
              </span>
            </button>
            {expanded ? <div className="answer">{item.a}</div> : null}
          </div>
        );
      })}
    </div>
  );
}
