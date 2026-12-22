"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { SearchHelp, SearchResults } from "@/components/SearchResults";
import { createSearch, SEARCH_QUERY_MAX, type SearchEntry } from "@/lib/search";

type Search = ReturnType<typeof createSearch>;

const SHOWN = 6;
let loadedSearch: Promise<Search> | undefined;

// The index is downloaded once, the first time someone opens search. Matching then happens
// in the browser, so what people type is not sent anywhere while they type.
function loadSearch() {
  loadedSearch ??= fetch("/search-index.json")
    .then((response) => {
      if (!response.ok) throw new Error("Search index did not load");
      return response.json() as Promise<SearchEntry[]>;
    })
    .then(createSearch)
    .catch((error) => {
      loadedSearch = undefined;
      throw error;
    });
  return loadedSearch;
}

export function SearchPanel({ id, onClose }: { id: string; onClose: (returnFocus: boolean) => void }) {
  const input = useRef<HTMLInputElement>(null);
  const [query, setQuery] = useState("");
  const [search, setSearch] = useState<Search>();
  const [failed, setFailed] = useState(false);
  const [announcement, setAnnouncement] = useState("");

  useEffect(() => {
    input.current?.focus();
    let current = true;
    loadSearch().then(
      (loaded) => current && setSearch(() => loaded),
      () => current && setFailed(true),
    );
    return () => {
      current = false;
    };
  }, []);

  const typed = query.trim();
  const outcome = useMemo(() => (search && typed ? search(typed) : undefined), [search, typed]);
  const total = outcome?.results.length ?? 0;

  let status = "Search services, local pages, guides, and common questions.";
  if (typed && failed) status = "Suggestions did not load. Press Search to see results.";
  else if (typed && !search) status = "Loading results…";
  else if (outcome && !total) status = `Nothing matched “${typed}”. Try a word like leak, hail, or gutters, or start here:`;
  else if (outcome) {
    status = `${total} ${total === 1 ? "result" : "results"} for “${typed}”`;
    if (!outcome.matchedAll) status = `No page has every word. Closest matches for “${typed}”:`;
  }

  // Wait for a pause in typing, so screen readers hear the final count and not every step.
  useEffect(() => {
    const timer = setTimeout(() => setAnnouncement(typed ? status : ""), 600);
    return () => clearTimeout(timer);
  }, [status, typed]);

  const close = () => onClose(false);

  return (
    <div className="search-panel" id={id}>
      <div className="wrap">
        <form className="search-form" role="search" action="/search">
          <input
            ref={input}
            type="text"
            name="q"
            inputMode="search"
            enterKeyHint="search"
            aria-label="Search this site"
            placeholder="Try hail or Lakewood"
            autoComplete="off"
            maxLength={SEARCH_QUERY_MAX}
            value={query}
            onChange={(event) => setQuery(event.target.value)}
          />
          <button className="btn btn-primary" type="submit">Search</button>
          <button className="icon-btn" type="button" aria-label="Close search" onClick={() => onClose(true)}>
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" aria-hidden="true">
              <path d="M6 6l12 12M18 6 6 18" />
            </svg>
          </button>
        </form>
        <p className="search-status">{status}</p>
        <p className="sr-only" role="status">{announcement}</p>
        {outcome && total ? <SearchResults results={outcome.results.slice(0, SHOWN)} onNavigate={close} /> : null}
        {outcome && !total ? <SearchHelp onNavigate={close} /> : null}
        {total > SHOWN ? (
          <a className="search-all" href={`/search?q=${encodeURIComponent(typed)}`}>See all results</a>
        ) : null}
      </div>
    </div>
  );
}
