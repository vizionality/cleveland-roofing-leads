import Link from "next/link";
import type { SearchEntry } from "@/lib/search";

export function SearchResults({ results, onNavigate }: { results: SearchEntry[]; onNavigate?: () => void }) {
  return (
    <ul className="search-results">
      {results.map((entry) => {
        const content = (
          <>
            <span className="search-kind">
              {entry.kind}
              {entry.context ? ` · ${entry.context}` : ""}
            </span>
            <span className="search-title">{entry.title}</span>
            <span className="search-summary">{entry.summary}</span>
          </>
        );
        return (
          <li key={entry.href}>
            {entry.kind === "FAQ" ? (
              // A plain link, so the browser reports the #question and the FAQ opens it.
              <a href={entry.href} onClick={onNavigate}>{content}</a>
            ) : (
              <Link href={entry.href} prefetch={false} onClick={onNavigate}>{content}</Link>
            )}
          </li>
        );
      })}
    </ul>
  );
}

export function SearchHelp({ onNavigate }: { onNavigate?: () => void }) {
  const links = [
    { href: "/services", label: "See all services" },
    { href: "/service-area", label: "Find your area" },
    { href: "/contact", label: "Contact us" },
  ];
  return (
    <ul className="related-links">
      {links.map((link) => (
        <li key={link.href}>
          <Link href={link.href} prefetch={false} onClick={onNavigate}>{link.label}</Link>
        </li>
      ))}
    </ul>
  );
}
