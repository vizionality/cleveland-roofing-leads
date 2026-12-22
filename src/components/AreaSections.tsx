import Link from "next/link";
import { SiteImage } from "@/components/SiteImage";
import type { AreaSection } from "@/data/areas";

function toneClass(tone?: "plain" | "gray" | "cream") {
  if (tone === "gray") return "section section-gray";
  if (tone === "cream") return "section section-cream";
  return "section";
}

export function AreaSections({ sections }: { sections: AreaSection[] }) {
  return (
    <>
      {sections.map((section) => {
        if (section.type === "prose") {
          return (
            <section className={toneClass(section.tone)} key={section.heading}>
              <div className="wrap narrow-area">
                <p className="eyebrow">{section.eyebrow}</p>
                <h2>{section.heading}</h2>
                {section.paragraphs.map((paragraph) => (
                  <p className="muted" key={paragraph}>
                    {paragraph}
                  </p>
                ))}
                {section.links ? (
                  <ul className="related-links">
                    {section.links.map((link) => (
                      <li key={link.href}>
                        <Link href={link.href}>{link.label}</Link>
                      </li>
                    ))}
                  </ul>
                ) : null}
              </div>
            </section>
          );
        }

        if (section.type === "split") {
          return (
            <section className={toneClass(section.tone)} key={section.heading}>
              <div className="wrap split-grid">
                <div className="photo-round">
                  <SiteImage src={section.image} alt={section.imageAlt} />
                </div>
                <div>
                  <p className="eyebrow">{section.eyebrow}</p>
                  <h2>{section.heading}</h2>
                  {section.paragraphs.map((paragraph) => (
                    <p className="muted" key={paragraph}>
                      {paragraph}
                    </p>
                  ))}
                  {section.bullets ? (
                    <ul className="area-bullets">
                      {section.bullets.map((item) => (
                        <li key={item}>{item}</li>
                      ))}
                    </ul>
                  ) : null}
                </div>
              </div>
            </section>
          );
        }

        if (section.type === "cards") {
          return (
            <section className={toneClass(section.tone)} key={section.heading}>
              <div className="wrap">
                <div className="center">
                  <p className="eyebrow">{section.eyebrow}</p>
                  <h2>{section.heading}</h2>
                  <p className="muted">{section.intro}</p>
                </div>
                <div className="card-grid">
                  {section.items.map((item) => (
                    <article className="mini-card" key={item.title}>
                      <h3>
                        <span className="icon-check">✓</span> {item.title}
                      </h3>
                      <p>{item.text}</p>
                    </article>
                  ))}
                </div>
              </div>
            </section>
          );
        }

        if (section.type === "checklist") {
          return (
            <section className={toneClass(section.tone)} key={section.heading}>
              <div className="wrap">
                <div className="center">
                  <p className="eyebrow">{section.eyebrow}</p>
                  <h2>{section.heading}</h2>
                  <p className="muted">{section.intro}</p>
                </div>
                <div className="two-cards">
                  <article className="list-card">
                    <h3>{section.leftTitle}</h3>
                    <ul>
                      {section.leftItems.map((item) => (
                        <li key={item}>
                          <span className="tick">✓</span> {item}
                        </li>
                      ))}
                    </ul>
                  </article>
                  <article className="list-card">
                    <h3>{section.rightTitle}</h3>
                    <ul>
                      {section.rightItems.map((item) => (
                        <li key={item}>
                          <span className="tick">✓</span> {item}
                        </li>
                      ))}
                    </ul>
                  </article>
                </div>
              </div>
            </section>
          );
        }

        return (
          <section className={toneClass(section.tone)} key={section.heading}>
            <div className="wrap">
              <p className="eyebrow">{section.eyebrow}</p>
              <h2>{section.heading}</h2>
              <p className="muted">{section.intro}</p>
              <ul className="related-links">
                {section.links.map((link) => (
                  <li key={link.href}>
                    <Link href={link.href}>{link.label}</Link>
                  </li>
                ))}
              </ul>
            </div>
          </section>
        );
      })}
    </>
  );
}
