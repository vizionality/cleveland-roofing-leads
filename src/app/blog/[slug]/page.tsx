import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { CtaBanner } from "@/components/CtaBanner";
import { SiteImage } from "@/components/SiteImage";
import { LeadForm } from "@/components/LeadForm";
import { getPost, posts } from "@/data/posts";

type Props = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return posts.map((post) => ({ slug: post.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const post = getPost(slug);
  if (!post) return {};
  return { title: post.title, description: post.description };
}

export default async function BlogPostPage({ params }: Props) {
  const { slug } = await params;
  const post = getPost(slug);
  if (!post) notFound();

  return (
    <>
      <section className="page-hero">
        <div className="wrap">
          <p className="eyebrow">Cleveland roofing guide</p>
          <h1>{post.title}</h1>
          <p>{post.description}</p>
        </div>
      </section>
      <section className="section">
        <div className="wrap split-grid">
          <article className="prose">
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
          </article>
          <LeadForm source={`blog-${post.slug}`} defaultIssue={post.serviceIssue} />
        </div>
      </section>
      <CtaBanner />
    </>
  );
}
