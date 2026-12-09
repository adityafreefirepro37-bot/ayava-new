import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { PlannedPage } from "@/components/site/planned-page";
import { findIndustry, industries } from "@/content/site/industries";
import { homeAnchors } from "@/content/site/navigation";

export const dynamicParams = false;

export function generateStaticParams() {
  return industries.map((industry) => ({ slug: industry.slug }));
}

type Props = { params: Promise<{ slug: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const industry = findIndustry((await params).slug);
  return industry ? { title: industry.name, description: industry.summary } : {};
}

export default async function IndustryPage({ params }: Props) {
  const industry = findIndustry((await params).slug);
  if (!industry) notFound();
  return (
    <PlannedPage
      title={industry.name}
      summary={`Digital marketing, creative technology and AI-enabled growth work for ${industry.summary.charAt(0).toLowerCase()}${industry.summary.slice(1)}`}
      crumbs={[
        { label: "Home", href: "/" },
        { label: "Industries", href: homeAnchors.industries },
        { label: industry.name },
      ]}
    >
      <p className="text-fg-muted text-body-sm measure">
        The full industry page, with the challenges we focus on and how we approach them, is being
        prepared.
      </p>
    </PlannedPage>
  );
}
