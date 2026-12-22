"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { nav, site } from "@/config/site";
import { Logo } from "./Logo";

export function Header() {
  const pathname = usePathname();
  const onBlog = pathname === "/blog" || pathname.startsWith("/blog/");
  const quoteHref = onBlog ? "/contact" : "#request";

  return (
    <header className="site-header">
      <div className="header-bar">
        <Link href="/" className="logo-link" aria-label="Cleveland Home Roofing home">
          <Logo variant="nav" />
        </Link>
        <nav className="nav" aria-label="Primary">
          {nav.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              aria-current={pathname === item.href ? "page" : undefined}
            >
              {item.label}
            </Link>
          ))}
        </nav>
        <div className="header-actions">
          <a className="header-phone" href={`tel:${site.phoneTel}`}>
            {site.phoneDisplay}
          </a>
          <Link className="btn btn-primary header-quote" href={quoteHref}>
            Request Quote
          </Link>
        </div>
      </div>
    </header>
  );
}
