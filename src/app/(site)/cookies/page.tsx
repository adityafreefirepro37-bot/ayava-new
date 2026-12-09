import type { Metadata } from "next";
import { PlannedPage } from "@/components/site/planned-page";

export const metadata: Metadata = {
  title: "Cookies policy",
  description: "Cookies policy for the Ayava Creatives website.",
};

export default function CookiesPage() {
  return (
    <PlannedPage
      title="Cookies policy"
      summary="The cookies policy is being prepared and will be published before the website launches."
      crumbs={[{ label: "Home", href: "/" }, { label: "Cookies policy" }]}
    >
      <p className="text-fg-muted text-body-sm measure">
        Until then, this website sets no analytics or advertising cookies.
      </p>
    </PlannedPage>
  );
}
