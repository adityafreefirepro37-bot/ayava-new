import { ArrowUpRight } from "lucide-react";
import Link from "next/link";
import type { IconName, Link as LinkData } from "@/content/site/types";
import { cn } from "@/lib/cn";
import { Button } from "@/components/ui/button";
import { SiteIcon } from "./icon";

export interface SectionStripProps {
  items: readonly { title: string; icon: IconName; description?: string }[];
  action?: LinkData;
  /** Accessible name for the list of items. */
  label: string;
  className?: string;
}

/**
 * The rounded strip that closes most reference sections: icon items separated
 * by hairlines, and one CTA. Wraps to a grid on small screens.
 */
export function SectionStrip({ items, action, label, className }: SectionStripProps) {
  return (
    <div
      className={cn(
        "border-border bg-surface/70 flex flex-col gap-6 rounded-panel border p-5 md:p-6 lg:flex-row lg:items-center lg:gap-8",
        className,
      )}
    >
      <ul
        aria-label={label}
        className="grid flex-1 gap-4 sm:grid-cols-2 lg:flex lg:flex-wrap lg:items-center lg:gap-0"
      >
        {items.map((item, i) => (
          <li
            key={item.title}
            className={cn(
              "flex items-center gap-3 lg:flex-1 lg:px-6",
              i > 0 && "lg:border-divider lg:border-l",
              i === 0 && "lg:pl-0",
            )}
          >
            <SiteIcon name={item.icon} className="text-accent-text size-7" />
            <span className="grid">
              <span className="text-fg text-body-sm font-semibold">{item.title}</span>
              {item.description ? (
                <span className="text-fg-muted text-caption">{item.description}</span>
              ) : null}
            </span>
          </li>
        ))}
      </ul>
      {action ? (
        <Button asChild size="md" className="self-start lg:self-auto">
          <Link href={action.href}>
            {action.label}
            <ArrowUpRight aria-hidden="true" />
          </Link>
        </Button>
      ) : null}
    </div>
  );
}
