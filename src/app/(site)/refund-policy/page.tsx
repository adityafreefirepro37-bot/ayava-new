import type { Metadata } from "next";
import { PlannedPage } from "@/components/site/planned-page";

export const metadata: Metadata = {
  title: "Refund policy",
  description: "Refund policy for Ayava Creatives services.",
};

/* The founder confirmed Ayava offers refunds (FD-18); the policy text is not written yet. */
export default function RefundPolicyPage() {
  return (
    <PlannedPage
      title="Refund policy"
      summary="The refund policy is being prepared and will be published before the website launches."
      crumbs={[{ label: "Home", href: "/" }, { label: "Refund policy" }]}
    />
  );
}
