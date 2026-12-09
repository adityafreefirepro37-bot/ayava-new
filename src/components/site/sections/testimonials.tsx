import { MessageSquareQuote } from "lucide-react";
import { TestimonialCard } from "@/components/cards/testimonial-card";
import { Container } from "@/components/layout/container";
import { Section } from "@/components/layout/section";
import { Carousel } from "@/components/ui/carousel";
import { Heading, Paragraph } from "@/components/ui/typography";
import { testimonials } from "@/content/site/proof";
import type { VerifiedTestimonial } from "@/types/content";
import { SectionHeading } from "../section-heading";

/**
 * 13 Testimonials (reference 12). Quotes render in a carousel only from
 * VerifiedTestimonial records (the type requires a verification source). No
 * star ratings or review counts are shown. With no verified quotes, the
 * section explains the policy instead of showing sample quotes.
 */
export function Testimonials({ items = testimonials }: { items?: readonly VerifiedTestimonial[] }) {
  return (
    <Section id="testimonials" tone="secondary" aria-labelledby="testimonials-heading">
      <Container size="site" className="grid gap-10">
        <SectionHeading
          id="testimonials-heading"
          eyebrow="Testimonials"
          eyebrowStyle="pill"
          title="In Our"
          accent="Clients' Words."
          align="center"
          description={
            items.length > 0
              ? "Feedback shared with permission by the businesses we work with."
              : undefined
          }
        />
        {items.length > 0 ? (
          <Carousel label="Client testimonials" perView="3">
            {items.map((item) => (
              <TestimonialCard
                key={`${item.author}-${item.verification.verifiedOn}`}
                testimonial={item}
                className="h-full"
              />
            ))}
          </Carousel>
        ) : (
          <div className="border-border bg-surface mx-auto grid max-w-2xl justify-items-center gap-4 rounded-panel border p-8 text-center md:p-10">
            <span className="border-border-brand bg-selected text-accent-text inline-flex size-12 items-center justify-center rounded-lg border">
              <MessageSquareQuote aria-hidden="true" className="size-6" />
            </span>
            <Heading as="h3" size="md">
              Client feedback, with permission only
            </Heading>
            <Paragraph className="mx-auto">
              Client quotes will appear here once each client has approved their words being
              published. We do not show invented quotes, ratings or review counts.
            </Paragraph>
          </div>
        )}
      </Container>
    </Section>
  );
}
