"use client";

import { useState } from "react";
import { ServiceCard } from "@/components/cards/service-card";
import { serviceHref } from "@/content/site/services";
import type { Service, ServiceCategory } from "@/content/site/types";
import { cn } from "@/lib/cn";
import { SiteIcon } from "../icon";

export interface ServiceExplorerProps {
  services: readonly Service[];
  categories: readonly ServiceCategory[];
}

const ALL = "all";

/**
 * Category filter and service grid (reference 05). The filter is a group of
 * toggle buttons (aria-pressed); the result count is announced politely.
 * Every card stays a real link to its service page.
 */
export function ServiceExplorer({ services, categories }: ServiceExplorerProps) {
  const [active, setActive] = useState<string>(ALL);
  const visible = active === ALL ? services : services.filter((s) => s.categoryId === active);
  const activeLabel = categories.find((c) => c.id === active)?.label;
  const filters = [
    { id: ALL, label: "All services", count: services.length },
    ...categories.map((c) => ({
      id: c.id,
      label: c.label,
      count: services.filter((s) => s.categoryId === c.id).length,
    })),
  ];

  return (
    <div className="grid gap-8">
      <div className="min-w-0">
        <div
          role="group"
          aria-label="Filter services by category"
          className="-mx-(--layout-gutter) flex gap-2 overflow-x-auto px-(--layout-gutter) pb-2 [scrollbar-width:thin] md:mx-0 md:flex-wrap md:justify-center md:overflow-visible md:px-0"
        >
          {filters.map((filter) => {
            const pressed = active === filter.id;
            return (
              <button
                key={filter.id}
                type="button"
                aria-pressed={pressed}
                onClick={() => setActive(filter.id)}
                className={cn(
                  "inline-flex min-h-11 shrink-0 items-center justify-between gap-3 rounded-pill border px-4 text-body-sm font-medium whitespace-nowrap transition-ui",
                  pressed
                    ? "bg-gradient-cta text-fg-on-gradient border-transparent"
                    : "border-border bg-surface text-fg-secondary hover:border-border-brand hover:text-fg",
                )}
              >
                {filter.label}
                <span
                  className={cn(
                    "rounded-pill px-2 text-caption tabular-nums",
                    pressed ? "bg-bg/15" : "bg-hover text-fg-muted",
                  )}
                >
                  <span className="sr-only">, </span>
                  {filter.count}
                  <span className="sr-only"> services</span>
                </span>
              </button>
            );
          })}
        </div>
      </div>

      <div className="grid gap-4">
        <p className="sr-only" aria-live="polite" aria-atomic="true">
          {active === ALL
            ? `Showing all ${services.length} services`
            : `Showing ${visible.length} services in ${activeLabel}`}
        </p>
        <ul className="grid gap-4 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {visible.map((service) => (
            <li key={service.slug}>
              <ServiceCard
                title={service.name}
                description={service.summary}
                icon={<SiteIcon name={service.icon} />}
                href={serviceHref(service.slug)}
                className="h-full gap-4 md:p-6"
              />
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
