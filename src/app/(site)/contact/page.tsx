import type { Metadata } from "next";
import { PlannedPage } from "@/components/site/planned-page";
import { Heading, Paragraph } from "@/components/ui/typography";
import { StatusIndicator } from "@/components/ui/status-indicator";

export const metadata: Metadata = {
  title: "Contact",
  description: "Start a project or book a consultation with Ayava Creatives.",
};

export default function ContactPage() {
  return (
    <PlannedPage
      title="Start a project"
      summary="Tell us about your business and what you want to achieve. The enquiry form is being built so that every message is stored safely before anyone is notified."
      crumbs={[{ label: "Home", href: "/" }, { label: "Contact" }]}
      hideAction
    >
      <div className="grid w-full gap-4 md:grid-cols-2">
        <section
          aria-labelledby="enquiry-heading"
          className="border-border bg-surface grid content-start gap-3 rounded-panel border p-6"
        >
          <Heading as="h2" size="sm" id="enquiry-heading">
            Project enquiry
          </Heading>
          <StatusIndicator status="not-configured" label="Enquiry form not available yet" />
          <Paragraph size="sm" measure="none">
            The form is not live. Nothing can be submitted from this page yet.
          </Paragraph>
        </section>
        <section
          id="consultation"
          aria-labelledby="consultation-heading"
          className="border-border bg-surface grid content-start gap-3 rounded-panel border p-6"
        >
          <Heading as="h2" size="sm" id="consultation-heading">
            Book a consultation
          </Heading>
          <StatusIndicator status="not-configured" label="Booking not available yet" />
          <Paragraph size="sm" measure="none">
            Consultation booking opens together with the enquiry form. Contact details are published
            here once they are confirmed.
          </Paragraph>
        </section>
      </div>
    </PlannedPage>
  );
}
