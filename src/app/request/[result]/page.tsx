import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { PageHero } from "@/components/PageHero";
import { site } from "@/config/site";
import { pageMetadata } from "@/lib/seo";

// Where the form lands when it is sent without JavaScript.
const results = {
  sent: {
    eyebrow: "Request received",
    title: "Thanks. We Have Your Request.",
    lead: "Your roofing request was saved. There is nothing else you need to do.",
    description: "Confirmation that your Cleveland Home Roofing request was received.",
  },
  problem: {
    eyebrow: "Request not sent",
    title: "Your Request Was Not Sent",
    lead: "Please try again. Include your full name, a 10-digit phone number, a 5-digit ZIP code, and what is happening.",
    description: "Your Cleveland Home Roofing request was not sent. Try the form again.",
  },
} as const;

type Props = { params: Promise<{ result: string }> };

export const dynamicParams = false;

export function generateStaticParams() {
  return Object.keys(results).map((result) => ({ result }));
}

function getResult(result: string) {
  return result === "sent" || result === "problem" ? results[result] : undefined;
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { result } = await params;
  const copy = getResult(result);
  if (!copy) return {};
  return {
    ...pageMetadata({ title: copy.title, description: copy.description, path: `/request/${result}` }),
    robots: { index: false, follow: true },
  };
}

export default async function RequestResultPage({ params }: Props) {
  const { result } = await params;
  const copy = getResult(result);
  if (!copy) notFound();

  return (
    <PageHero
      crumbs={[{ href: "/", label: "Home" }, { href: `/request/${result}`, label: copy.eyebrow }]}
      eyebrow={copy.eyebrow}
      title={copy.title}
      lead={copy.lead}
      source="request-problem"
      card={
        result === "sent" ? (
          <div className="form-card thanks">
            <h3>What happens next</h3>
            <p>
              A Cleveland roofing follow-up will use the phone number you entered. If you need help
              sooner, call <a href={`tel:${site.phoneTel}`}>{site.phoneDisplay}</a>.
            </p>
          </div>
        ) : undefined
      }
    />
  );
}
