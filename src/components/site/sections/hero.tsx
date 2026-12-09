import { ArrowRight, ArrowUpRight, BarChart3, Building2, Gauge, Route, Zap } from "lucide-react";
import Link from "next/link";
import { Container } from "@/components/layout/container";
import { Button } from "@/components/ui/button";
import { Display, Paragraph } from "@/components/ui/typography";
import { AmbientLight } from "@/components/visual/ambient-light";
import { FlowWave } from "@/components/visual/flow-wave";
import { GradientText } from "@/components/visual/gradient-text";
import { brand, hero, measurementAreas } from "@/content/site/company";
import { cn } from "@/lib/cn";
import { industries } from "@/content/site/industries";
import { services } from "@/content/site/services";
import { HeroGlow, HeroVisual } from "./hero-visual";

/*
 * Facts about the agency's offer, counted from the site's own content so they
 * can never drift from it. The reference's client counts, awards and
 * satisfaction scores are not shown: none of them is verified.
 */
const facts = [
  { value: services.length, label: "Core services", Icon: BarChart3 },
  { value: industries.length, label: "Industries", Icon: Building2 },
  { value: brand.methodology.length, label: "Stage process", Icon: Route },
  { value: measurementAreas.length, label: "Measurement areas", Icon: Gauge },
];

/** 03 Hero (reference 02). The h1 is not animated, so it paints immediately (LCP). */
export function Hero() {
  return (
    <section
      aria-labelledby="hero-heading"
      className="relative isolate overflow-hidden pt-10 pb-16 md:pt-14 lg:pt-16 lg:pb-24"
    >
      <AmbientLight tone="cyan" position="top-right" />
      <AmbientLight tone="emerald" position="bottom-left" size="md" />
      <HeroGlow />
      <div
        aria-hidden="true"
        className="absolute inset-x-0 bottom-0 -z-10 h-1/2 opacity-60 [mask-image:linear-gradient(to_bottom,transparent,black_45%)]"
      >
        <FlowWave />
      </div>
      <Container
        size="site"
        className="grid items-center gap-14 lg:grid-cols-[1fr_1.05fr] lg:gap-8 xl:grid-cols-[0.9fr_1.1fr] xl:gap-6 2xl:grid-cols-[0.82fr_1.18fr]"
      >
        <div className="grid justify-items-start gap-6 lg:gap-7">
          <p className="border-border-brand bg-surface/60 text-fg inline-flex max-w-full items-center gap-2 rounded-pill border px-4 py-2 text-body-sm font-semibold">
            <Zap aria-hidden="true" className="text-accent-text size-4 shrink-0 fill-current" />
            {hero.eyebrow}
          </p>
          <Display id="hero-heading" size="lg" className="text-balance">
            {hero.headingStart}{" "}
            <span className="relative inline-block whitespace-nowrap">
              <GradientText>{hero.headingAccent}</GradientText>
              {/* the brush underline under the accent words (reference 02) */}
              <svg
                aria-hidden="true"
                viewBox="0 0 300 16"
                preserveAspectRatio="none"
                className="absolute -bottom-[0.18em] left-[4%] h-[0.22em] w-[92%]"
              >
                <defs>
                  <linearGradient id="hero-underline" x1="0" x2="1" y1="0" y2="0">
                    <stop offset="0%" style={{ stopColor: "var(--brand)" }} />
                    <stop offset="100%" style={{ stopColor: "var(--brand-secondary)" }} />
                  </linearGradient>
                </defs>
                <path
                  d="M4 12 C80 4 200 2 296 8"
                  fill="none"
                  stroke="url(#hero-underline)"
                  strokeWidth="5"
                  strokeLinecap="round"
                />
              </svg>
            </span>{" "}
            {hero.headingEnd}
          </Display>
          <Paragraph size="lg" className="max-w-[38rem]">
            {hero.supporting}
          </Paragraph>
          <div className="flex w-full flex-col gap-3 xs:w-auto xs:flex-row xs:flex-wrap sm:gap-4">
            <Button
              asChild
              size="lg"
              className="rounded-[1rem] lg:min-h-14 lg:px-7 xl:px-5 2xl:px-7"
            >
              <Link href={hero.primary.href}>
                {hero.primary.label}
                <ArrowUpRight aria-hidden="true" />
              </Link>
            </Button>
            <Button
              asChild
              size="lg"
              variant="outline"
              className="rounded-[1rem] lg:min-h-14 lg:px-6 xl:px-5 2xl:px-6"
            >
              <Link href={hero.secondary.href}>
                <span
                  aria-hidden="true"
                  className="border-fg inline-flex size-7 items-center justify-center rounded-pill border"
                >
                  <ArrowRight className="size-3.5!" />
                </span>
                {hero.secondary.label}
              </Link>
            </Button>
          </div>
          {/* a list, read as "15 Core services": a dl may not hold the icons */}
          <ul
            aria-label="Ayava at a glance"
            className="mt-2 grid w-full grid-cols-2 gap-x-6 gap-y-5 md:grid-cols-4 md:gap-x-0"
          >
            {facts.map(({ value, label, Icon }, i) => (
              <li
                key={label}
                data-fact
                className={cn(
                  "flex items-center gap-3 lg:flex-col lg:items-start lg:gap-2",
                  i > 0 ? "md:border-divider md:border-l md:pl-5 xl:pl-6" : "md:pr-5",
                )}
              >
                <Icon aria-hidden="true" className="text-accent-text size-7 shrink-0" />
                <p className="grid">
                  <span
                    data-fact-value
                    className="font-display text-fg text-heading-md leading-none font-semibold"
                  >
                    {value}
                  </span>{" "}
                  <span data-fact-label className="text-fg-secondary text-caption">
                    {label}
                  </span>
                </p>
              </li>
            ))}
          </ul>
        </div>
        <HeroVisual />
      </Container>
    </section>
  );
}
