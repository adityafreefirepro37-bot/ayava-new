import type { ReactNode } from "react";
import { cn } from "@/lib/cn";
import { BaseCard } from "./base-card";

export interface FeatureCardProps {
  title: string;
  description: string;
  icon?: ReactNode;
  /** Optional step number for process layouts (reference 09). */
  step?: number;
  /** `panel` adds the soft gradient panel used for highlighted features. */
  tone?: "default" | "panel";
  headingLevel?: "h2" | "h3" | "h4";
  className?: string;
}

/** Benefit, methodology pillar or process step (references 08, 09, 10). Not a link. */
export function FeatureCard({
  title,
  description,
  icon,
  step,
  tone = "default",
  headingLevel = "h3",
  className,
}: FeatureCardProps) {
  const Heading = headingLevel;
  return (
    <BaseCard
      className={cn(
        "gap-4 p-6",
        tone === "panel" && "bg-gradient-panel border-border-brand",
        className,
      )}
    >
      <div className="flex items-center gap-3">
        {step !== undefined ? (
          <span className="font-display text-gradient text-heading-md font-semibold tabular-nums">
            {String(step).padStart(2, "0")}
          </span>
        ) : null}
        {icon ? (
          <span aria-hidden="true" className="text-accent-text [&_svg]:size-6">
            {icon}
          </span>
        ) : null}
      </div>
      <Heading className="font-display text-fg text-heading-sm font-semibold">{title}</Heading>
      <p className="text-fg-secondary text-body-sm">{description}</p>
    </BaseCard>
  );
}
