import Link from "next/link";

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
