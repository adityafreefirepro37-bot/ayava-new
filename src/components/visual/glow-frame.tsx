import type { ComponentPropsWithoutRef } from "react";
import { cn } from "@/lib/cn";

export interface GlowFrameProps extends ComponentPropsWithoutRef<"div"> {
  /** `sm` for cards on hover/focus, `md` for a featured panel. Never stack levels. */
  intensity?: "sm" | "md";
  /** Show the gradient hairline border (1px). */
  gradientBorder?: boolean;
}

/**
 * Subtle glowing outline around a featured element. Use on at most one or two
 * elements per view so it keeps its meaning ("this matters").
 */
export function GlowFrame({
  intensity = "sm",
  gradientBorder = true,
  className,
  children,
  ...props
}: GlowFrameProps) {
  return (
    <div
      className={cn(
        "relative rounded-panel",
        intensity === "sm" ? "glow-sm" : "glow-md",
        gradientBorder &&
          "before:bg-gradient-brand before:pointer-events-none before:absolute before:inset-0 before:rounded-[inherit] before:p-px before:[mask:linear-gradient(#000_0_0)_content-box_exclude,linear-gradient(#000_0_0)]",
        className,
      )}
      {...props}
    >
      {children}
    </div>
  );
}
