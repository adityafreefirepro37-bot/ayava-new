import type { Metadata } from "next";
import { PlannedPage } from "@/components/site/planned-page";
import { brand } from "@/content/site/company";

export const metadata: Metadata = {
  title: "About",
  description: brand.description,
};

export default function AboutPage() {
  return (
    <PlannedPage
      title="About Ayava Creatives"
      summary={brand.description}
      crumbs={[{ label: "Home", href: "/" }, { label: "About" }]}
    >
      <p className="text-fg-muted text-body-sm measure">
        The full About page, with our story, team and way of working, is being prepared.
      </p>
    </PlannedPage>
  );
}
