import type { Metadata } from "next";
import { PlannedPage } from "@/components/site/planned-page";

export const metadata: Metadata = {
  title: "Careers",
  description: "Careers at Ayava Creatives.",
};

/* Hiring confirmed by the founder (FD-18). No roles are listed until they are supplied. */
export default function CareersPage() {
  return (
    <PlannedPage
      title="Careers"
      summary="Ayava Creatives is hiring. Open roles will be listed here."
      crumbs={[{ label: "Home", href: "/" }, { label: "Careers" }]}
    >
      <p className="text-fg-muted text-body-sm measure">
        No roles are published yet. Until they are, get in touch through the contact page.
      </p>
    </PlannedPage>
  );
}
