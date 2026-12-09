import { ArrowRight, FolderOpen } from "lucide-react";
import Link from "next/link";
import { PortfolioCard } from "@/components/cards/portfolio-card";
import { Container } from "@/components/layout/container";
import { Section } from "@/components/layout/section";
import { Button } from "@/components/ui/button";
import { Carousel } from "@/components/ui/carousel";
import { Heading, Paragraph } from "@/components/ui/typography";
import { GlowFrame } from "@/components/visual/glow-frame";
import { primaryAction } from "@/content/site/navigation";
import { caseStudies } from "@/content/site/proof";
import type { VerifiedCaseStudy } from "@/content/site/types";
import { SectionHeading } from "../section-heading";

const caseStudyParts = ["The challenge", "The approach", "The work delivered", "Verified results"];

/**
 * 07 Featured work (reference 06). Case studies render in a carousel only from
 * verified records. With none, the section says so instead of showing samples.
 * Cards are not links yet: case-study detail pages are out of scope for Prompt 02.
 */
export function FeaturedWork({ items = caseStudies }: { items?: readonly VerifiedCaseStudy[] }) {
  return (
    <Section id="work" spacing="md" tone="secondary" aria-labelledby="work-heading">
      <Container size="site" className="grid gap-10">
        <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <SectionHeading
            id="work-heading"
            eyebrow="Featured work"
            title="Selected"
            accent="Work."
            description="Projects published with each client's approval, with results we can stand behind."
          />
          <Button asChild variant="outline" size="md" className="self-start md:self-auto">
            <Link href="/work">
              Explore Our Work
              <ArrowRight aria-hidden="true" />
            </Link>
          </Button>
        </div>

        {items.length > 0 ? (
          <Carousel label="Featured work" perView="3">
            {items.map((item) => (
              <PortfolioCard
                key={item.slug}
                title={item.title}
                client={item.client}
                category={item.category}
                summary={item.summary}
                image={item.image}
                results={item.results}
              />
            ))}
          </Carousel>
        ) : (
          <GlowFrame intensity="sm" className="bg-surface">
            <div className="grid gap-8 p-6 md:p-10 lg:grid-cols-[1.2fr_1fr] lg:items-center">
              <div className="grid justify-items-start gap-4">
                <span className="border-border-brand bg-selected text-accent-text inline-flex size-12 items-center justify-center rounded-lg border">
                  <FolderOpen aria-hidden="true" className="size-6" />
                </span>
                <Heading as="h3" size="md">
                  Case studies are being prepared
                </Heading>
                <Paragraph>
                  We publish a project only when the client has approved it and the results have
                  been checked. Until then, this space stays empty rather than showing sample work.
                </Paragraph>
                <Button asChild size="md">
                  <Link href={primaryAction.href}>{primaryAction.label}</Link>
                </Button>
              </div>
              <div className="border-border bg-bg/50 grid gap-3 rounded-lg border p-5">
                <p className="text-fg-muted text-micro font-semibold tracking-eyebrow uppercase">
                  Every case study will show
                </p>
                <ol className="grid gap-2">
                  {caseStudyParts.map((part, i) => (
                    <li key={part} className="text-fg flex items-center gap-3 text-body-sm">
                      <span className="text-accent-text font-display text-caption font-semibold tabular-nums">
                        {String(i + 1).padStart(2, "0")}
                      </span>
                      {part}
                    </li>
                  ))}
                </ol>
              </div>
            </div>
          </GlowFrame>
        )}
      </Container>
    </Section>
  );
}
