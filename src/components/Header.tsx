"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { nav, site } from "@/config/site";
import { Logo } from "./Logo";

export function Header() {
  const pathname = usePathname();
  return (
    <header className="site-header">
      <Link href="/" className="logo-link" aria-label="Cleveland Home Roofing home">
        <Logo />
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
        <a className="nav-call" href={`tel:${site.phoneTel}`}>
          Call {site.phoneDisplay}
        </a>
      </nav>
    </header>
  );
}
