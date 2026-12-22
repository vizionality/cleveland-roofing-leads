import type { Metadata } from "next";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { SearchHelp, SearchResults } from "@/components/SearchResults";
import { SEARCH_QUERY_MAX } from "@/lib/search";
import { searchSite } from "@/lib/searchIndex";
import { pageMetadata } from "@/lib/seo";

const SHOWN = 30;

type Props = { searchParams: Promise<{ q?: string | string[] }> };

// The search text stays out of the metadata, and is never logged or saved.
export const metadata: Metadata = {
  ...pageMetadata({
    title: "Search",
    description: "Search Cleveland Home Roofing services, local pages, homeowner guides, and common questions.",
    path: "/search",
  }),
  robots: { index: false, follow: true },
};

export default async function SearchPage({ searchParams }: Props) {
  const { q } = await searchParams;
  const query = ((Array.isArray(q) ? q[0] : q) ?? "").trim().slice(0, SEARCH_QUERY_MAX);
  const { results, matchedAll } = searchSite(query);
  const shown = results.slice(0, SHOWN);

  let heading = "What are you looking for?";
  if (query && !results.length) heading = `Nothing matched “${query}”`;
  else if (query && !matchedAll) heading = `Closest matches for “${query}”`;
  else if (query) heading = `${results.length} ${results.length === 1 ? "result" : "results"} for “${query}”`;

  return (
    <>
      <section className="page-hero">
        <div className="wrap">
          <Breadcrumbs items={[{ href: "/", label: "Home" }, { href: "/search", label: "Search" }]} />
          <p className="eyebrow">Search</p>
          <h1>Search This Site</h1>
          <form className="search-form" role="search" action="/search">
            <input
              // A new key shows the new search text when only the address changes.
              key={query}
              id="search-q"
              type="text"
              name="q"
              inputMode="search"
              enterKeyHint="search"
              aria-label="Search this site"
              placeholder="Try hail or Lakewood"
              autoComplete="off"
              maxLength={SEARCH_QUERY_MAX}
              defaultValue={query}
            />
            <button className="btn btn-primary" type="submit">Search</button>
          </form>
        </div>
      </section>
      <section className="section search-page">
        <div className="narrow">
          <h2>{heading}</h2>
          {shown.length ? (
            <>
              {!matchedAll ? <p className="muted">No page has every word, so these match some of them.</p> : null}
              {results.length > SHOWN ? (
                <p className="muted">Showing the best {SHOWN}. Add a word to narrow it down.</p>
              ) : null}
              <SearchResults results={shown} />
            </>
          ) : (
            <>
              <p className="muted">
                {query
                  ? "Try a simpler word, such as leak, hail, or gutters. You can also start from one of these pages, or tell us what is happening and request a callback."
                  : "Type a roof problem, a service, or your city, or start from one of these pages."}
              </p>
              <SearchHelp />
            </>
          )}
        </div>
      </section>
    </>
  );
}
