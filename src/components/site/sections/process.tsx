import { ArrowRight } from "lucide-react";
import { Container } from "@/components/layout/container";
import { Section } from "@/components/layout/section";
import { Stagger, StaggerItem } from "@/design-system/animations";
import { processStages, processStrip } from "@/content/site/company";
import { primaryAction } from "@/content/site/navigation";
import { SiteIcon } from "../icon";
import { SectionHeading } from "../section-heading";
import { SectionStrip } from "../section-strip";

/**
 * 10 Our process (reference 09). Five numbered stages joined by a glowing
 * connector on large screens and a vertical timeline on phones. The list is an
 * ordered list, so the sequence is announced.
 */
export function Process() {
  return (
    <Section id="process" aria-labelledby="process-heading" className="overflow-hidden">
      <Container size="site" className="grid gap-12 lg:gap-16">
        <SectionHeading
          id="process-heading"
          eyebrow="Our process"
          eyebrowStyle="pill"
          title="A Structured Process for"
          accent="Sustainable Growth."
          description="Audit, architect, build, measure, scale: five stages that turn business goals into a plan, the plan into work, and the work into learning."
          align="center"
        />

        <Stagger as="ol" className="relative grid gap-8 lg:grid-cols-5 lg:gap-6">
          {/* the line runs from the first icon to the last icon's left edge (5 columns, 4 × 1.5rem gaps) */}
          <li
            aria-hidden="true"
            className="bg-gradient-brand glow-sm pointer-events-none absolute top-11 right-[calc((100%_-_6rem)/5)] left-11 h-px max-lg:hidden"
          />
          {processStages.map((stage, i) => {
            const last = i === processStages.length - 1;
            return (
              <StaggerItem
                as="li"
                key={stage.name}
                className="relative grid grid-cols-[4rem_1fr] gap-x-5 gap-y-3 lg:grid-cols-1 lg:content-start lg:justify-items-start"
              >
                {!last ? (
                  <span
                    aria-hidden="true"
                    className="bg-gradient-brand absolute top-20 bottom-[-2rem] left-8 w-px opacity-60 lg:hidden"
                  />
                ) : null}
                <span className="bg-gradient-panel bg-surface border-border-brand glow-sm relative z-10 row-span-2 inline-flex size-16 items-center justify-center rounded-panel border lg:row-span-1 lg:size-22">
                  <SiteIcon name={stage.icon} className="text-accent-text size-7 lg:size-9" />
                </span>
                {!last ? (
                  <span
                    aria-hidden="true"
                    className="border-border-brand bg-bg text-accent-text absolute top-11 -right-3 z-10 inline-flex size-8 translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-pill border max-lg:hidden"
                  >
                    <ArrowRight className="size-4" />
                  </span>
                ) : null}
                <h3 className="font-display text-fg flex items-center gap-3 self-end text-heading-sm font-semibold lg:self-auto">
                  <span className="border-border-brand text-accent-text rounded-md border px-2 py-0.5 text-body-sm tabular-nums">
                    {String(stage.step).padStart(2, "0")}
                  </span>
                  {stage.name}
                </h3>
                <p className="text-fg-secondary col-start-2 text-body-sm lg:col-start-1">
                  {stage.description}
                </p>
              </StaggerItem>
            );
          })}
        </Stagger>

        <SectionStrip
          label="What the process gives you"
          items={processStrip}
          action={{ label: "Start with an audit", href: primaryAction.href }}
        />
      </Container>
    </Section>
  );
}
