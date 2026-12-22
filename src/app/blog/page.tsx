import type { Metadata } from "next";
import Link from "next/link";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { CtaBanner } from "@/components/CtaBanner";
import { JsonLd } from "@/components/JsonLd";
import { SiteImage } from "@/components/SiteImage";
import { posts } from "@/data/posts";
import { formatDate } from "@/lib/formatDate";
import { breadcrumbSchema, graph } from "@/lib/schema";
import { pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({
  title: "Cleveland Roofing Blog",
  description:
    "Cleveland homeowner guides on roof repair, storms, ice dams, replacement cost, shingles, gutters, and inspections.",
  path: "/blog",
  image: "/images/autumn-roof.jpg",
  imageAlt: "Autumn leaves collecting on a residential roof",
});

const newestFirst = [...posts].sort((a, b) => b.date.localeCompare(a.date));
// Three cards per row on desktop: a lone last card is avoided by widening the first.
const widenFirst = newestFirst.length % 3 === 1;

export default function BlogIndexPage() {
  return (
    <>
      <JsonLd
        data={graph([
          breadcrumbSchema([
            { name: "Home", path: "/" },
            { name: "Blog", path: "/blog" },
          ]),
        ])}
      />
      <section className="page-hero">
        <div className="wrap">
          <Breadcrumbs items={[{ href: "/", label: "Home" }, { href: "/blog", label: "Blog" }]} />
          <p className="eyebrow">Blog</p>
          <h1>Cleveland Roofing Guides</h1>
          <p>Practical articles for homeowners dealing with leaks, storms, winter ice, and replacement decisions.</p>
        </div>
      </section>
      <section className="section">
        <div className="wrap">
          <p className="answer-first">
            These guides answer common Cleveland roofing questions in plain language: what to do
            after a storm, why ice dams form, what changes replacement cost, and when a fall
            inspection is useful. They are general homeowner information, not insurance or legal advice.
          </p>
          <div className="blog-grid">
            {newestFirst.map((post, index) => {
              const wide = widenFirst && index === 0;
              return (
                <Link className={wide ? "blog-card blog-card-wide" : "blog-card"} href={`/blog/${post.slug}`} key={post.slug}>
                  <SiteImage src={post.image} alt={post.imageAlt} sizes={wide ? "(max-width: 960px) 100vw, 560px" : "(max-width: 960px) 100vw, 360px"} />
                  <div className="body">
                    <h2>{post.title}</h2>
                    <p className="meta-line">
                      <time dateTime={post.date}>{formatDate(post.date)}</time> · Cleveland Home Roofing
                    </p>
                    <p>{post.description}</p>
                  </div>
                </Link>
              );
            })}
          </div>
        </div>
      </section>
      <CtaBanner />
    </>
  );
}
