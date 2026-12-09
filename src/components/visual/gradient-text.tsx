import type { ComponentPropsWithoutRef } from "react";
import { cn } from "@/lib/cn";

/**
 * Brand gradient applied to a few words of a headline (as in the hero
 * reference). Large text only (≥24px): every stop of the dark-theme gradient
 * is ≥7.6:1 on midnight; the light theme swaps to ink stops (≥4.5:1 on paper).
 */
export function GradientText({ className, ...props }: ComponentPropsWithoutRef<"span">) {
  return <span className={cn("text-gradient box-decoration-clone", className)} {...props} />;
}
