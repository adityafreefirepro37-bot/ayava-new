import { ArrowRight, ArrowUpRight } from "lucide-react";
import Link from "next/link";
import { Container } from "@/components/layout/container";
import { Section } from "@/components/layout/section";
import { Button } from "@/components/ui/button";
import { Heading, Paragraph } from "@/components/ui/typography";
import { GeometricMotif } from "@/components/visual/geometric-motif";
import { Stagger, StaggerItem } from "@/design-system/animations";
import { aiPrinciples, aiTopics, automationFlow } from "@/content/site/company";
import { homeAnchors, primaryAction } from "@/content/site/navigation";
import { serviceHref } from "@/content/site/services";
import { SiteIcon } from "../icon";
import { SectionHeading } from "../section-heading";
import { SectionStrip } from "../section-strip";

/**
 * 11 AI and technology (reference 10). The reference's "Powered by" vendor
 * logos are not used: no logo files have been supplied, and a logo row here
 * would read as endorsement. Confirmed partners appear in the trust strip (FD-17).
 */
export function AiTechnology() {
  return (
    <Section id="ai" tone="secondary" aria-labelledby="ai-heading" className="overflow-hidden">
      <GeometricMotif variant="grid" className="opacity-70" />
      <Container size="site" className="grid gap-12">
        <div className="grid gap-10 lg:grid-cols-[1fr_1.35fr] lg:gap-14">
          <div className="grid content-start justify-items-start gap-6">
            <SectionHeading
              id="ai-heading"
              eyebrow="AI and technology"
              title="AI-Enabled Growth for"
              accent="Modern Brands."
              description="We use AI and automation to help businesses work smarter, create faster and run more efficiently. People stay in charge of every decision."
            />
            <div className="flex w-full flex-col gap-3 xs:w-auto xs:flex-row xs:flex-wrap">
              <Button asChild size="lg">
                <Link href={serviceHref("ai-automation-and-business-systems")}>
                  Explore AI Automation
                  <ArrowUpRight aria-hidden="true" />
                </Link>
              </Button>
              <Button asChild size="lg" variant="outline">
                <Link href={homeAnchors.process}>
                  How we work
                  <ArrowRight aria-hidden="true" />
                </Link>
              </Button>
            </div>
          </div>

          <div className="grid gap-4">
            <p className="text-fg-muted tracking-eyebrow text-micro font-semibold uppercase">
              Where AI helps
            </p>
            <Stagger as="ul" gap="tight" className="grid gap-3 sm:grid-cols-2">
              {aiTopics.map((topic) => (
                <StaggerItem
                  as="li"
                  key={topic.title}
                  className="border-border bg-surface/85 flex gap-4 rounded-lg border p-4 sm:last:col-span-2"
                >
                  <span className="border-border-brand bg-selected text-accent-text inline-flex size-10 shrink-0 items-center justify-center rounded-md border">
                    <SiteIcon name={topic.icon} className="size-5" />
                  </span>
                  <div className="grid gap-0.5">
                    <h3 className="font-display text-fg text-body-sm font-semibold">
                      {topic.title}
                    </h3>
                    <p className="text-fg-muted text-caption">{topic.description}</p>
                  </div>
                </StaggerItem>
              ))}
            </Stagger>
          </div>
        </div>

        <div className="border-border-brand bg-gradient-panel bg-surface grid gap-6 rounded-panel border p-6 md:p-8 lg:grid-cols-[16rem_1fr] lg:items-center lg:gap-10">
          <div className="grid gap-2">
            <Heading as="h3" size="md">
              A connected <span className="text-accent-text">automation system</span>
            </Heading>
            <Paragraph size="sm" measure="none">
              The kind of end-to-end flow we design for marketing, sales and delivery.
            </Paragraph>
          </div>
          <ol className="grid gap-3 sm:grid-cols-2 lg:flex lg:items-center lg:gap-2">
            {automationFlow.map((step, i) => (
              <li key={step.title} className="flex items-center gap-2 lg:flex-1">
                <span className="border-border bg-bg/70 flex w-full items-center gap-3 rounded-lg border p-3 lg:flex-col lg:gap-2 lg:text-center">
                  <SiteIcon name={step.icon} className="text-accent-text size-6" />
                  <span className="text-fg text-caption font-semibold">
                    <span className="sr-only">Step {i + 1}: </span>
                    {step.title}
                  </span>
                </span>
                {i < automationFlow.length - 1 ? (
                  <ArrowRight
                    aria-hidden="true"
                    className="text-accent-text size-4 shrink-0 max-lg:hidden"
                  />
                ) : null}
              </li>
            ))}
          </ol>
        </div>

        <SectionStrip
          label="How we use AI responsibly"
          items={aiPrinciples}
          action={{ label: "Discuss an AI project", href: primaryAction.href }}
        />
      </Container>
    </Section>
  );
}
