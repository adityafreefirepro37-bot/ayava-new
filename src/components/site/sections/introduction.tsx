import { Container } from "@/components/layout/container";
import { Section } from "@/components/layout/section";
import { Paragraph } from "@/components/ui/typography";
import { Stagger, StaggerItem } from "@/design-system/animations";
import { introPillars, introStrip } from "@/content/site/company";
import { cn } from "@/lib/cn";
import { SiteIcon } from "../icon";
import { SectionHeading } from "../section-heading";
import { SectionStrip } from "../section-strip";

/* The reference's tilted tall panels, applied from 1024px only. */
const tilt = [
  "lg:-rotate-2 lg:translate-y-6",
  "lg:rotate-1",
  "lg:-rotate-1 lg:translate-y-4",
  "lg:rotate-2 lg:-translate-y-2",
];

/** 05 Introduction (reference 04): the light, editorial section. */
export function Introduction() {
  return (
    <Section id="about" tone="light" aria-labelledby="intro-heading" className="overflow-hidden">
      <Container size="site" className="grid gap-12 lg:gap-16">
        <div className="grid items-end gap-8 lg:grid-cols-[1.1fr_1fr] lg:gap-16">
          <SectionHeading
            id="intro-heading"
            eyebrow="About Ayava Creatives"
            title="We Build Brands, Experiences and"
            accent="Growth Systems."
          />
          <div className="grid gap-4">
            <Paragraph size="lg">
              Ayava Creatives brings strategy, creative work, technology and AI into one team, so
              your brand, website, campaigns and systems are planned together and pull in the same
              direction.
            </Paragraph>
            <Paragraph>
              We start by understanding your business, then build what it needs and keep improving
              what works.
            </Paragraph>
          </div>
        </div>

        <Stagger as="ul" className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4 lg:gap-6 lg:py-6">
          {introPillars.map((pillar, i) => (
            <StaggerItem as="li" key={pillar.title}>
              <div
                className={cn(
                  "border-border bg-surface relative grid h-full content-start gap-4 overflow-hidden rounded-panel border p-6 shadow-md transition-transform duration-(--duration-slow) motion-safe:hover:rotate-0 lg:min-h-80 lg:p-7",
                  tilt[i],
                )}
              >
                <span
                  aria-hidden="true"
                  className="bg-gradient-brand absolute inset-x-0 top-0 h-1"
                />
                <span className="text-accent-text font-display text-caption font-semibold tabular-nums">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <span className="border-border-brand bg-selected text-accent-text inline-flex size-12 items-center justify-center rounded-lg border">
                  <SiteIcon name={pillar.icon} />
                </span>
                <h3 className="font-display text-fg text-heading-md font-semibold">
                  {pillar.title}
                </h3>
                <p className="text-fg-secondary text-body-sm">{pillar.description}</p>
              </div>
            </StaggerItem>
          ))}
        </Stagger>

        <SectionStrip label="What sets our approach apart" items={introStrip} />
      </Container>
    </Section>
  );
}
