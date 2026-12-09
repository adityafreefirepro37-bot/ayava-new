import type { Metadata } from "next";
import { PlannedPage } from "@/components/site/planned-page";

export const metadata: Metadata = {
  title: "Privacy",
  description: "Privacy policy for the Ayava Creatives website.",
};

export default function PrivacyPage() {
  return (
    <PlannedPage
      title="Privacy policy"
      summary="The privacy policy is being prepared and will be published before the website launches."
      crumbs={[{ label: "Home", href: "/" }, { label: "Privacy" }]}
    >
      <p className="text-fg-muted text-body-sm measure">
        Until then, this website collects no personal data: no form sends information anywhere, and
        no analytics or advertising trackers are installed.
      </p>
    </PlannedPage>
  );
}
