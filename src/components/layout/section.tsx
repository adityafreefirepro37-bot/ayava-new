import type { ComponentPropsWithoutRef } from "react";
import { cn } from "@/lib/cn";

const spacing = {
  none: "",
  sm: "py-(--section-y-sm)",
  md: "py-(--section-y)",
  lg: "py-(--section-y-lg)",
} as const;

const tones = {
  /* inherits the page canvas */
  default: "",
  /* deep navy band for rhythm between canvas sections */
  secondary: "bg-bg-secondary",
  /* bright editorial section (reference 04: About) */
  light: "",
} as const;

export interface SectionProps extends ComponentPropsWithoutRef<"section"> {
  spacing?: keyof typeof spacing;
  tone?: keyof typeof tones;
}

/**
 * Vertical rhythm wrapper for page sections. `tone="light"` switches the
 * whole subtree to the light theme tokens via data-theme.
 */
export function Section({
  spacing: y = "md",
  tone = "default",
  className,
  ...props
}: SectionProps) {
  return (
    <section
      data-theme={tone === "light" ? "light" : undefined}
      className={cn("relative isolate", spacing[y], tones[tone], className)}
      {...props}
    />
  );
}
