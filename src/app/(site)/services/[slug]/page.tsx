import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { PlannedPage } from "@/components/site/planned-page";
import { findService, serviceCategories, services } from "@/content/site/services";
import { homeAnchors } from "@/content/site/navigation";

export const dynamicParams = false;

export function generateStaticParams() {
  return services.map((service) => ({ slug: service.slug }));
}

type Props = { params: Promise<{ slug: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const service = findService((await params).slug);
  return service ? { title: service.name, description: service.summary } : {};
}

export default async function ServicePage({ params }: Props) {
  const service = findService((await params).slug);
  if (!service) notFound();
  const category = serviceCategories.find((c) => c.id === service.categoryId);
  return (
    <PlannedPage
      title={service.name}
      summary={service.summary}
      crumbs={[
        { label: "Home", href: "/" },
        { label: "Services", href: homeAnchors.services },
        { label: service.name },
      ]}
    >
      <p className="text-fg-muted text-body-sm measure">
        Part of {category?.label.toLowerCase() ?? "our services"}. The full service page, with
        scope, approach and deliverables, is being prepared.
      </p>
    </PlannedPage>
  );
}
