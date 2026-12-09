import { ArrowUpRight } from "lucide-react";
import type { ReactNode } from "react";
import { cn } from "@/lib/cn";
import { BaseCard, CardLink } from "./base-card";

export interface ServiceCardProps {
  title: string;
  description: string;
  /** Decorative icon (lucide or brand pictogram). */
  icon?: ReactNode;
  /** Short list of included capabilities. */
  highlights?: readonly string[];
  href?: string;
  headingLevel?: "h2" | "h3" | "h4";
  className?: string;
}

/** Service offering (reference 05, growth ecosystem). */
export function ServiceCard({
  title,
  description,
  icon,
  highlights,
  href,
  headingLevel = "h3",
  className,
}: ServiceCardProps) {
  const Heading = headingLevel;
  return (
    <BaseCard interactive={Boolean(href)} className={cn("gap-5 p-6 md:p-7", className)}>
      {icon ? (
        <span
          aria-hidden="true"
          className="border-border-brand bg-selected text-accent-text inline-flex size-12 items-center justify-center rounded-lg border [&_svg]:size-6"
        >
          {icon}
        </span>
      ) : null}
      <div className="grid gap-2">
        <Heading className="font-display text-fg text-heading-sm font-semibold">
          {href ? <CardLink href={href}>{title}</CardLink> : title}
        </Heading>
        <p className="text-fg-secondary text-body-sm">{description}</p>
      </div>
      {highlights?.length ? (
        <ul className="text-fg-secondary grid gap-2 text-body-sm">
          {highlights.map((item) => (
            <li key={item} className="flex gap-2.5">
              <span
                aria-hidden="true"
                className="bg-gradient-brand mt-2 size-1.5 shrink-0 rounded-pill"
              />
              {item}
            </li>
          ))}
        </ul>
      ) : null}
      {href ? (
        <span
          aria-hidden="true"
          className="text-accent-text mt-auto inline-flex items-center gap-1.5 text-body-sm font-semibold"
        >
          Explore service
          <ArrowUpRight className="size-4 transition-transform group-hover/card:translate-x-0.5 group-hover/card:-translate-y-0.5" />
        </span>
      ) : null}
    </BaseCard>
  );
}
