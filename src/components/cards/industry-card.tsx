import type { ReactNode } from "react";
import { cn } from "@/lib/cn";
import { BaseCard, CardLink } from "./base-card";

export interface IndustryCardProps {
  name: string;
  /** One line on what Ayava does for this industry. */
  summary?: string;
  icon?: ReactNode;
  href?: string;
  headingLevel?: "h2" | "h3" | "h4";
  className?: string;
}

/** Compact industry tile (reference 07). Works in 2-up grids on phones. */
export function IndustryCard({
  name,
  summary,
  icon,
  href,
  headingLevel = "h3",
  className,
}: IndustryCardProps) {
  const Heading = headingLevel;
  return (
    <BaseCard interactive={Boolean(href)} className={cn("items-start gap-3 p-5", className)}>
      {icon ? (
        <span aria-hidden="true" className="text-accent-text [&_svg]:size-7">
          {icon}
        </span>
      ) : null}
      <Heading className="font-sans text-fg text-body font-semibold">
        {href ? <CardLink href={href}>{name}</CardLink> : name}
      </Heading>
      {summary ? <p className="text-fg-muted text-caption">{summary}</p> : null}
    </BaseCard>
  );
}
