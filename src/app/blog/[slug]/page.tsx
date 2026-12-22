import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { CtaBanner } from "@/components/CtaBanner";
import { FaqSection } from "@/components/FaqSection";
import { JsonLd } from "@/components/JsonLd";
import { SiteImage } from "@/components/SiteImage";
import { postAnswers, postFaqs } from "@/data/faqs";
import { getPost, posts } from "@/data/posts";
import { breadcrumbSchema, faqSchema, graph, organizationSchema } from "@/lib/schema";
import { absoluteUrl, pageMetadata } from "@/lib/seo";

type Props = { params: Promise<{ slug: string }> };

const relatedService: Record<string, { href: string; label: string }> = {
  "Storm or wind damage": { href: "/services/storm-damage", label: "Storm and leak damage" },
  "Roof leak": { href: "/services/leak-repair", label: "Roof leak repair" },
  "Roof replacement estimate": { href: "/services/roof-replacement", label: "Roof replacement" },
  "Missing or damaged shingles": { href: "/services/roof-repair", label: "Roof repair" },
  "Roof inspection": { href: "/services/roof-inspection", label: "Roof inspection" },
  "Gutter problem": { href: "/services/gutters", label: "Gutters and drainage" },
};

export function generateStaticParams() {
  return posts.map((post) => ({ slug: post.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const post = getPost(slug);
  if (!post) return {};
  return pageMetadata({
    title: post.title,
    description: post.description,
    path: `/blog/${post.slug}`,
    image: post.image,
    imageAlt: post.imageAlt,
    type: "article",
  });
}

export default async function BlogPostPage({ params }: Props) {
  const { slug } = await params;
  const post = getPost(slug);
  if (!post) notFound();
  const faqs = postFaqs[post.slug] ?? [];
  const answer = postAnswers[post.slug] ?? post.description;
  const serviceLink = relatedService[post.serviceIssue];

  return (
    <>
      <JsonLd
        data={graph([
          breadcrumbSchema([
            { name: "Home", path: "/" },
            { name: "Blog", path: "/blog" },
            { name: post.title, path: `/blog/${post.slug}` },
          ]),
          {
            "@type": "BlogPosting",
            headline: post.title,
            description: post.description,
            datePublished: post.date,
            dateModified: "2026-12-22",
            image: absoluteUrl(post.image),
            mainEntityOfPage: absoluteUrl(`/blog/${post.slug}`),
            author: { "@id": organizationSchema()["@id"] },
            publisher: { "@id": organizationSchema()["@id"] },
            inLanguage: "en-US",
          },
          faqSchema(faqs),
        ])}
      />
      <section className="page-hero">
        <div className="wrap">
          <Breadcrumbs
            items={[
              { href: "/", label: "Home" },
              { href: "/blog", label: "Blog" },
              { href: `/blog/${post.slug}`, label: post.title },
            ]}
          />
          <p className="eyebrow">Cleveland roofing guide</p>
          <h1>{post.title}</h1>
          <p>{post.description}</p>
        </div>
      </section>
      <section className="section">
        <div className="wrap split-grid blog-layout">
          <article className="prose">
            <p className="meta-line">
              By Cleveland Home Roofing · Published <time dateTime={post.date}>{post.date}</time> · Updated{" "}
              <time dateTime="2026-12-22">2026-12-22</time>
            </p>
            <p className="answer-first">{answer}</p>
            <div className="photo-round" style={{ marginBottom: 20 }}>
              <SiteImage src={post.image} alt={post.imageAlt} />
            </div>
            {post.sections.map((section) => (
              <section key={section.heading}>
                <h2>{section.heading}</h2>
                {section.paragraphs.map((paragraph) => (
                  <p key={paragraph}>{paragraph}</p>
                ))}
                {section.bullets ? (
                  <ul>
                    {section.bullets.map((item) => (
                      <li key={item}>{item}</li>
                    ))}
                  </ul>
                ) : null}
              </section>
            ))}
            <h2>Related pages</h2>
            <ul className="related-links">
              <li><Link href="/blog">All roofing guides</Link></li>
              <li><Link href="/service-area">Greater Cleveland service area</Link></li>
              {serviceLink ? <li><Link href={serviceLink.href}>{serviceLink.label}</Link></li> : null}
              <li><Link href="/contact">Request a quote</Link></li>
            </ul>
            <p>
              <Link className="btn btn-primary" href="/contact">
                Request a quote
              </Link>
            </p>
          </article>
          <aside className="form-card blog-quote-card">
            <h2>Request a quote</h2>
            <p className="sub">
              This guide is general homeowner information. Use the contact form if you want a local
              roofing follow-up for your Cleveland-area home.
            </p>
            <Link className="btn btn-primary btn-block" href="/contact">
              Request a quote
            </Link>
          </aside>
        </div>
      </section>
      <FaqSection
        items={faqs}
        title="Questions from this guide"
        intro="Short answers drawn from this Cleveland roofing article."
      />
      <CtaBanner />
    </>
  );
}
