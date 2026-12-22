import type { ReactNode } from "react";
import Link from "next/link";
import { Breadcrumbs, type Crumb } from "@/components/Breadcrumbs";
import { LeadForm } from "@/components/LeadForm";

export function PageHero({
  crumbs,
  eyebrow,
  title,
  lead,
  text,
  source,
  defaultIssue,
  secondaryHref = "/services",
  secondaryLabel = "View Services",
  card,
}: {
  crumbs: Crumb[];
  eyebrow: string;
  title: string;
  lead: string;
  /** Optional second paragraph under the lead. */
  text?: string;
  source: string;
  defaultIssue?: string;
  secondaryHref?: string;
  secondaryLabel?: string;
  /** Shown in place of the request form. */
  card?: ReactNode;
}) {
  return (
    <section className="hero-shell">
      <div className="hero">
        <div className="hero-grid">
          <div>
            <Breadcrumbs items={crumbs} />
            <p className="eyebrow">{eyebrow}</p>
            <h1>{title}</h1>
            <p className="lead">{lead}</p>
            {text ? <p className="lead">{text}</p> : null}
            <div className="hero-actions">
              {card ? null : (
                <a className="btn btn-primary" href="#request">
                  Request Service
                </a>
              )}
              <Link className="btn btn-dark" href={secondaryHref}>
                {secondaryLabel}
              </Link>
            </div>
          </div>
          <div id="request">
            {card ?? <LeadForm source={source} defaultIssue={defaultIssue} />}
          </div>
        </div>
      </div>
    </section>
  );
}
