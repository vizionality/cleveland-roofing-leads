import type { Metadata } from "next";
import Link from "next/link";
import { CtaBanner } from "@/components/CtaBanner";
import { SiteImage } from "@/components/SiteImage";
import { posts } from "@/data/posts";

export const metadata: Metadata = {
  title: "Roofing Blog",
  description: "Cleveland homeowner guides on roof repair, storms, ice dams, replacement cost, and inspections.",
};

export default function BlogIndexPage() {
  return (
    <>
      <section className="page-hero">
        <div className="wrap">
          <p className="eyebrow">Blog</p>
          <h1>Cleveland Roofing Guides</h1>
          <p>Practical articles for homeowners dealing with leaks, storms, winter ice, and replacement decisions.</p>
        </div>
      </section>
      <section className="section">
        <div className="wrap blog-grid">
          {posts.map((post) => (
            <Link className="blog-card" href={`/blog/${post.slug}`} key={post.slug}>
              <SiteImage src={post.image} alt={post.imageAlt} sizes="(max-width: 960px) 100vw, 360px" />
              <div className="body">
                <h2>{post.title}</h2>
                <p>{post.description}</p>
              </div>
            </Link>
          ))}
        </div>
      </section>
      <CtaBanner />
    </>
  );
}
