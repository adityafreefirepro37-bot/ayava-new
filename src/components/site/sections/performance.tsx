import { Check } from "lucide-react";
import { Container } from "@/components/layout/container";
import { Section } from "@/components/layout/section";
import { Badge } from "@/components/ui/badge";
import { Heading } from "@/components/ui/typography";
import { GlowFrame } from "@/components/visual/glow-frame";
import { Stagger, StaggerItem } from "@/design-system/animations";
import { measurementAreas, reportingPrinciples } from "@/content/site/company";
import { SiteIcon } from "../icon";
import { SectionHeading } from "../section-heading";

/**
 * 12 Performance showcase (reference 15). Rebuilt as a measurement framework:
 * the areas Ayava tracks and reports on. It shows no numbers, charts or case
 * results, and says so in its label.
 */
export function Performance() {
  return (
    <Section id="performance" aria-labelledby="performance-heading" className="overflow-hidden">
      <Container size="site" className="grid gap-10 lg:grid-cols-[1fr_1.4fr] lg:gap-14">
        <div className="grid content-start justify-items-start gap-8">
          <SectionHeading
            id="performance-heading"
            eyebrow="Performance"
            title="What We Measure,"
            accent="and Why."
            description="Growth is judged on the metrics that matter to your business. These are the measurement areas we plan, track and report on with you."
          />
          <GlowFrame intensity="sm" className="bg-surface w-full">
            <div className="grid gap-4 p-6">
              <Heading as="h3" size="sm">
                How we report
              </Heading>
              <ul className="grid gap-3">
                {reportingPrinciples.map((item) => (
                  <li key={item} className="text-fg-secondary flex gap-3 text-body-sm">
                    <Check aria-hidden="true" className="text-accent-text mt-0.5 size-4 shrink-0" />
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          </GlowFrame>
        </div>

        <div className="grid content-start gap-4">
          <Badge tone="brand" className="justify-self-start">
            Measurement areas, not results
          </Badge>
          <Stagger as="ul" gap="tight" className="grid gap-4 sm:grid-cols-2">
            {measurementAreas.map((area) => (
              <StaggerItem
                as="li"
                key={area.title}
                className="border-border bg-surface grid content-start gap-3 rounded-panel border p-5 sm:last:col-span-2"
              >
                <span className="flex items-center gap-3">
                  <span className="border-border-brand bg-selected text-accent-text inline-flex size-10 items-center justify-center rounded-md border">
                    <SiteIcon name={area.icon} className="size-5" />
                  </span>
                  <h3 className="font-display text-fg text-body font-semibold">{area.title}</h3>
                </span>
                <p className="text-fg-secondary text-body-sm">{area.description}</p>
              </StaggerItem>
            ))}
          </Stagger>
        </div>
      </Container>
    </Section>
  );
}
