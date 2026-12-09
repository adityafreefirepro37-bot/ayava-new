import type { Metadata } from "next";
import { PlannedPage } from "@/components/site/planned-page";

export const metadata: Metadata = {
  title: "Terms",
  description: "Terms of use for the Ayava Creatives website.",
};

export default function TermsPage() {
  return (
    <PlannedPage
      title="Terms of use"
      summary="The terms of use are being prepared and will be published before the website launches."
      crumbs={[{ label: "Home", href: "/" }, { label: "Terms" }]}
    />
  );
}
