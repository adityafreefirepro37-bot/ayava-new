import type { Metadata } from "next";
import { PlannedPage } from "@/components/site/planned-page";

export const metadata: Metadata = {
  title: "Work",
  description: "Case studies from Ayava Creatives, published with client approval.",
};

export default function WorkPage() {
  return (
    <PlannedPage
      title="Our work"
      summary="Case studies will appear here once each client has approved publication and the results have been verified."
      crumbs={[{ label: "Home", href: "/" }, { label: "Work" }]}
    >
      <p className="text-fg-muted text-body-sm measure">
        We do not publish sample projects, invented brands or unverified numbers.
      </p>
    </PlannedPage>
  );
}
