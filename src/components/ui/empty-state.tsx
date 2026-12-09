import type { ReactNode } from "react";
import { cn } from "@/lib/cn";

export interface EmptyStateProps {
  title: string;
  description?: ReactNode;
  icon?: ReactNode;
  /** Only real actions (a working link or handler). Omit rather than show a dead button. */
  action?: ReactNode;
  headingLevel?: "h2" | "h3" | "h4";
  className?: string;
}

/** Shown when a list or view has no data yet. Honest: says what is missing and why. */
export function EmptyState({
  title,
  description,
  icon,
  action,
  headingLevel = "h3",
  className,
}: EmptyStateProps) {
  const Heading = headingLevel;
  return (
    <div
      className={cn(
        "border-border flex flex-col items-center gap-4 rounded-lg border border-dashed px-6 py-12 text-center",
        className,
      )}
    >
      {icon ? (
        <span
          aria-hidden="true"
          className="border-border-brand bg-selected text-accent-text inline-flex size-12 items-center justify-center rounded-pill border [&_svg]:size-6"
        >
          {icon}
        </span>
      ) : null}
      <div className="grid max-w-md gap-1.5">
        <Heading className="font-display text-fg text-heading-sm font-semibold">{title}</Heading>
        {description ? <p className="text-fg-secondary text-body-sm">{description}</p> : null}
      </div>
      {action}
    </div>
  );
}
