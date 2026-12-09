import { ArrowRight, ArrowUpRight } from "lucide-react";
import Link from "next/link";
import { Container } from "@/components/layout/container";
import { Button } from "@/components/ui/button";
import { Eyebrow, Paragraph } from "@/components/ui/typography";
import { GlowFrame } from "@/components/visual/glow-frame";
import { GradientBackground } from "@/components/visual/gradient-background";
import { GradientText } from "@/components/visual/gradient-text";
import { finalCta } from "@/content/site/company";
import { primaryAction, secondaryAction } from "@/content/site/navigation";
import type { IconName } from "@/content/site/types";
import { SiteIcon } from "../icon";

const nextSteps: readonly { title: string; icon: IconName }[] = [
  { title: "Share your goals", icon: "strategy" },
  { title: "Get a clear first view", icon: "audit" },
  { title: "Decide the next step together", icon: "human" },
];

/** 15 Final CTA (reference 13), with the locked Prompt 02 copy. The confirmed launch offer (FD-08) runs in the announcement bar. */
export function FinalCta() {
  return (
    <section aria-labelledby="cta-heading" className="py-(--section-y)">
      <Container size="site">
        <GlowFrame intensity="md" className="overflow-hidden">
          <GradientBackground variant="wave" className="bg-surface rounded-panel">
            <div className="grid gap-8 px-6 py-12 md:px-12 md:py-16 lg:grid-cols-[1.4fr_1fr] lg:items-center lg:px-16">
              <div className="grid justify-items-start gap-5">
                <Eyebrow withRule>{finalCta.eyebrow}</Eyebrow>
                <h2
                  id="cta-heading"
                  className="font-display text-fg text-display-lg text-balance font-semibold"
                >
                  {finalCta.headingStart} <GradientText>{finalCta.headingAccent}</GradientText>
                </h2>
                <Paragraph size="lg">{finalCta.copy}</Paragraph>
                <div className="flex w-full flex-col gap-3 xs:w-auto xs:flex-row xs:flex-wrap">
                  <Button asChild size="lg">
                    <Link href={primaryAction.href}>
                      {primaryAction.label}
                      <ArrowUpRight aria-hidden="true" />
                    </Link>
                  </Button>
                  <Button asChild size="lg" variant="outline">
                    <Link href={secondaryAction.href}>
                      {secondaryAction.label}
                      <ArrowRight aria-hidden="true" />
                    </Link>
                  </Button>
                </div>
              </div>
              <ol aria-label="What happens next" className="grid gap-3">
                {nextSteps.map((step, i) => (
                  <li
                    key={step.title}
                    className="border-border bg-bg/70 flex items-center gap-4 rounded-lg border p-4"
                  >
                    <span className="text-accent-text font-display text-caption font-semibold tabular-nums">
                      {String(i + 1).padStart(2, "0")}
                    </span>
                    <SiteIcon name={step.icon} className="text-accent-text size-5" />
                    <span className="text-fg text-body-sm font-semibold">{step.title}</span>
                  </li>
                ))}
              </ol>
            </div>
          </GradientBackground>
        </GlowFrame>
      </Container>
    </section>
  );
}
