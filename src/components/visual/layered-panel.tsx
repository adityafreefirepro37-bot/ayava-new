import type { ComponentPropsWithoutRef } from "react";
import { cn } from "@/lib/cn";

/**
 * Stacked-glass look from the references: an opaque panel with one offset
 * layer behind it. Opaque on purpose (no heavy backdrop blur), so text
 * contrast never depends on what is behind it.
 */
export function LayeredPanel({ className, children, ...props }: ComponentPropsWithoutRef<"div">) {
  return (
    <div className={cn("relative isolate", className)} {...props}>
      <div
        aria-hidden="true"
        className="border-border bg-surface/60 absolute inset-0 -z-10 translate-x-3 translate-y-3 rounded-panel border"
      />
      <div className="bg-gradient-panel border-border-brand relative h-full rounded-panel border p-6 shadow-lg md:p-8">
        {children}
      </div>
    </div>
  );
}
