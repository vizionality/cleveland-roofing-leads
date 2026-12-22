"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  useEffect,
  useRef,
  useState,
  type ComponentType,
  type FocusEvent,
  type KeyboardEvent,
  type MouseEvent,
} from "react";
import { nav, site } from "@/config/site";
import { Logo } from "./Logo";

type Panel = ComponentType<{ id: string; onClose: (returnFocus: boolean) => void }>;

const MENU_ID = "site-menu";
const SEARCH_ID = "site-search";

export function Header() {
  const pathname = usePathname();
  const onBlog = pathname === "/blog" || pathname.startsWith("/blog/");
  const onSearch = pathname === "/search";
  const quoteHref = onBlog || onSearch ? "/contact" : "#request";

  const header = useRef<HTMLElement>(null);
  const menuToggle = useRef<HTMLButtonElement>(null);
  const searchToggle = useRef<HTMLAnchorElement>(null);
  const [open, setOpen] = useState<"menu" | "search" | null>(null);
  const [SearchPanel, setSearchPanel] = useState<Panel>();
  const [ready, setReady] = useState(false);

  useEffect(() => setReady(true), []);
  useEffect(() => setOpen(null), [pathname]);

  useEffect(() => {
    if (!open) return;
    function onPointerDown(event: PointerEvent) {
      if (!header.current?.contains(event.target as Node)) setOpen(null);
    }
    document.addEventListener("pointerdown", onPointerDown);
    return () => document.removeEventListener("pointerdown", onPointerDown);
  }, [open]);

  function close(returnFocus: boolean) {
    if (returnFocus) (open === "menu" ? menuToggle : searchToggle).current?.focus();
    setOpen(null);
  }

  function onKeyDown(event: KeyboardEvent) {
    if (event.key === "Escape" && open) close(true);
  }

  // Tabbing past the header closes the panel, so it never covers what has focus.
  function onBlur(event: FocusEvent) {
    if (open && event.relatedTarget && !header.current?.contains(event.relatedTarget)) setOpen(null);
  }

  // The icon is a link to /search, which is where it goes without JavaScript.
  async function onSearchClick(event: MouseEvent<HTMLAnchorElement>) {
    if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
    event.preventDefault();
    if (onSearch) {
      setOpen(null);
      document.getElementById("search-q")?.focus();
      return;
    }
    if (open === "search") {
      setOpen(null);
      return;
    }
    if (!SearchPanel) {
      try {
        const loaded = await import("./SearchPanel");
        setSearchPanel(() => loaded.SearchPanel);
      } catch {
        window.location.assign("/search");
        return;
      }
    }
    setOpen("search");
  }

  const searchButtonProps = ready && !onSearch
    ? ({ role: "button", "aria-expanded": open === "search", "aria-controls": SEARCH_ID } as const)
    : {};

  return (
    <header className="site-header" ref={header} onKeyDown={onKeyDown} onBlur={onBlur}>
      <div className="header-bar">
        <Link href="/" className="logo-link" aria-label="Cleveland Home Roofing home">
          <Logo variant="nav" />
        </Link>
        <button
          ref={menuToggle}
          className="icon-btn menu-toggle"
          type="button"
          aria-label="Menu"
          aria-expanded={open === "menu"}
          aria-controls={MENU_ID}
          onClick={() => setOpen(open === "menu" ? null : "menu")}
        >
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" aria-hidden="true">
            <path d={open === "menu" ? "M6 6l12 12M18 6 6 18" : "M4 7h16M4 12h16M4 17h16"} />
          </svg>
        </button>
        <nav className={open === "menu" ? "nav nav-open" : "nav"} id={MENU_ID} aria-label="Primary">
          {nav.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              aria-current={pathname === item.href ? "page" : undefined}
              onClick={() => setOpen(null)}
            >
              {item.label}
            </Link>
          ))}
        </nav>
        <div className="header-actions">
          <Link
            ref={searchToggle}
            className="icon-btn search-toggle"
            href="/search"
            prefetch={false}
            aria-label="Search"
            {...searchButtonProps}
            onClick={onSearchClick}
            onKeyDown={(event) => {
              if (event.key !== " ") return;
              event.preventDefault();
              event.currentTarget.click();
            }}
          >
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" aria-hidden="true">
              <circle cx="10.5" cy="10.5" r="6.5" />
              <path d="M15.5 15.5 21 21" />
            </svg>
          </Link>
          <a className="header-phone" href={`tel:${site.phoneTel}`}>
            {site.phoneDisplay}
          </a>
          <Link className="btn btn-primary header-quote" href={quoteHref} onClick={() => setOpen(null)}>
            Request Quote
          </Link>
        </div>
      </div>
      {open === "search" && SearchPanel ? <SearchPanel id={SEARCH_ID} onClose={close} /> : null}
    </header>
  );
}
