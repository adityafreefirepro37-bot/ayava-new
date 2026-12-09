import { Separator } from "radix-ui";
import type { ComponentPropsWithoutRef } from "react";
import { cn } from "@/lib/cn";

export interface DividerProps extends ComponentPropsWithoutRef<typeof Separator.Root> {
  /** `brand` is a gradient hairline for section breaks; use sparingly. */
  tone?: "default" | "brand";
}

/**
 * Horizontal or vertical rule. Decorative by default (hidden from assistive
 * tech); pass `decorative={false}` when it separates distinct content groups.
 */
export function Divider({
  orientation = "horizontal",
  decorative = true,
  tone = "default",
  className,
  ...props
}: DividerProps) {
  return (
    <Separator.Root
      orientation={orientation}
      decorative={decorative}
      className={cn(
        "shrink-0",
        orientation === "horizontal" ? "h-px w-full" : "h-full w-px self-stretch",
        tone === "brand" ? "bg-gradient-brand opacity-70" : "bg-divider",
        className,
      )}
      {...props}
    />
  );
}
