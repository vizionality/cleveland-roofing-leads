import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { CtaBanner } from "@/components/CtaBanner";
import { SiteImage } from "@/components/SiteImage";
import { LeadForm } from "@/components/LeadForm";
import { getService, services } from "@/data/services";

type Props = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return services.map((service) => ({ slug: service.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const service = getService(slug);
  if (!service) return {};
  return { title: service.title, description: service.summary };
}

export default async function ServicePage({ params }: Props) {
  const { slug } = await params;
  const service = getService(slug);
  if (!service) notFound();

  return (
    <>
      <section className="page-hero">
        <div className="wrap">
          <p className="eyebrow">{service.eyebrow}</p>
          <h1>{service.title} in Cleveland</h1>
          <p>{service.summary}</p>
        </div>
      </section>
      <section className="section">
        <div className="wrap split-grid">
          <div className="photo-round">
            <SiteImage src={service.image} alt={service.imageAlt} />
          </div>
          <div className="prose">
            <p>{service.intro}</p>
            <ul>
              {service.bullets.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
            {service.details.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
            <div className="inner-form-wrap">
              <LeadForm source={`service-${service.slug}`} defaultIssue={service.formIssue} />
            </div>
          </div>
        </div>
      </section>
      <CtaBanner />
    </>
  );
}
