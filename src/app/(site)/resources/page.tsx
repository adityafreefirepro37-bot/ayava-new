import type { Metadata } from "next";
import { PlannedPage } from "@/components/site/planned-page";

export const metadata: Metadata = {
  title: "Resources",
  description:
    "Articles and guides on marketing, technology, business and AI from Ayava Creatives.",
};

export default function ResourcesPage() {
  return (
    <PlannedPage
      title="Insights and resources"
      summary="Articles and guides on marketing, technology, business, and AI and automation will be published here."
      crumbs={[{ label: "Home", href: "/" }, { label: "Resources" }]}
    >
      <p className="text-fg-muted text-body-sm measure">No articles have been published yet.</p>
    </PlannedPage>
  );
}
