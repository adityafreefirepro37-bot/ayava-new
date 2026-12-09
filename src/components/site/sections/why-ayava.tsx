import { Logo } from "@/components/brand/logo";
import { Container } from "@/components/layout/container";
import { Section } from "@/components/layout/section";
import { AmbientLight } from "@/components/visual/ambient-light";
import { Stagger, StaggerItem } from "@/design-system/animations";
import { differentiators, introPillars } from "@/content/site/company";
import { cn } from "@/lib/cn";
import { SiteIcon } from "../icon";
import { SectionHeading } from "../section-heading";

const layerWidths = ["w-[78%]", "w-[86%]", "w-[93%]", "w-full"];

/** The reference's stacked glass layers: the brand on top, the four disciplines beneath. */
function LayerStack() {
  return (
    <div aria-hidden="true" className="relative mx-auto grid w-full max-w-md justify-items-center">
      <div className="bg-surface-elevated border-border-brand glow-md relative z-10 flex w-[68%] items-center justify-center rounded-panel border px-6 py-6">
        <Logo variant="wordmark" height={30} alt="" />
      </div>
      {introPillars.map((pillar, i) => (
        <div
          key={pillar.title}
          style={{ zIndex: 9 - i }}
          className={cn(
            "bg-gradient-panel bg-surface border-border-brand relative -mt-3 flex items-center justify-between gap-4 rounded-panel border px-5 pt-7 pb-4 shadow-lg",
            layerWidths[i],
          )}
        >
          <span className="font-display text-fg text-body font-semibold">{pillar.title}</span>
          <SiteIcon name={pillar.icon} className="text-accent-text size-5" />
        </div>
      ))}
    </div>
  );
}

/** 09 Why Ayava (reference 08): six differentiators and the stacked-layer visual. */
export function WhyAyava() {
  return (
    <Section
      id="why-ayava"
      tone="secondary"
      aria-labelledby="why-heading"
      className="overflow-hidden"
    >
      <AmbientLight tone="emerald" position="top-left" size="md" />
      <Container
        size="site"
        className="grid items-center gap-12 lg:grid-cols-[1.35fr_1fr] lg:gap-16"
      >
        <div className="grid gap-10">
          <SectionHeading
            id="why-heading"
            eyebrow="Why Ayava"
            title="Built Different."
            accent="Built to Connect."
            description="Strategy, creative, technology and AI under one roof, working from one plan."
          />
          <Stagger as="ul" className="grid gap-x-8 gap-y-6 md:grid-cols-2">
            {differentiators.map((item) => (
              <StaggerItem as="li" key={item.title} className="flex gap-4">
                <span className="border-border-brand bg-selected text-accent-text inline-flex size-11 shrink-0 items-center justify-center rounded-lg border">
                  <SiteIcon name={item.icon} className="size-5" />
                </span>
                <div className="grid gap-1">
                  <h3 className="font-display text-fg text-body font-semibold">{item.title}</h3>
                  <p className="text-fg-secondary text-body-sm">{item.description}</p>
                </div>
              </StaggerItem>
            ))}
          </Stagger>
        </div>
        <LayerStack />
      </Container>
    </Section>
  );
}
