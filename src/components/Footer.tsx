import Link from "next/link";
import { site } from "@/config/site";
import { Logo } from "./Logo";

export function Footer() {
  return (
    <footer className="site-footer">
      <div className="footer-grid">
        <div>
          <Logo />
          <p>{site.tagline}</p>
          <p>Greater Cleveland roofing requests.</p>
        </div>
        <div>
          <h3>Cleveland</h3>
          <p>{site.city}</p>
          <p>{site.serviceArea}</p>
          <a href={`tel:${site.phoneTel}`}>{site.phoneDisplay}</a>
        </div>
        <div>
          <h3>Request help</h3>
          <p>Repair, replacement, leaks, storm damage, inspections, and gutters.</p>
          <a href={`tel:${site.phoneTel}`}>{site.phoneDisplay}</a>
        </div>
        <div>
          <h3>Contact</h3>
          <p>{site.hours}</p>
          <p>
            <a href={`mailto:${site.email}`}>{site.email}</a>
          </p>
          <a href={`tel:${site.phoneTel}`}>{site.phoneDisplay}</a>
        </div>
      </div>
      <div className="footer-note">
        <div>© {new Date().getFullYear()} {site.name}. Lead requests are shared with local roofing contractors.</div>
        <div className="footer-links">
          <Link href="/privacy">Privacy Policy</Link>
          <Link href="/terms">Terms</Link>
          <Link href="/contact">Contact</Link>
          <Link href="/blog">Blog</Link>
        </div>
      </div>
    </footer>
  );
}
