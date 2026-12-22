import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Page not found",
  robots: { index: false, follow: true },
};

export default function NotFound() {
  return (
    <section className="section">
      <div className="narrow">
        <h1>Page not found</h1>
        <p>That page is not on this site.</p>
        <Link className="btn btn-primary" href="/">
          Back home
        </Link>
      </div>
    </section>
  );
}
