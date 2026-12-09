import type { ReactNode } from "react";
import { cn } from "@/lib/cn";
import { AmbientLight } from "./ambient-light";
import { FlowWave } from "./flow-wave";
import { GeometricMotif } from "./geometric-motif";

export interface GradientBackgroundProps {
  /**
   * - `ambient`: two soft radial lights (default section backdrop)
   * - `wave`: flowing ribbon along the bottom edge (hero, CTA, footer)
   * - `grid`: ambient light plus a fading tech grid (AI and technology)
   * - `band`: full brand gradient band (thin CTA strips; text must be midnight)
   */
  variant?: "ambient" | "wave" | "grid" | "band";
  children?: ReactNode;
  className?: string;
  /** Respect reduced motion automatically; set false to freeze the wave everywhere. */
  animated?: boolean;
}

/**
 * Positions brand light and motifs behind its children. The decorative layers
 * sit at -z-10 inside an isolated, overflow-clipped box, so they never cover
 * content or widen the page.
 */
export function GradientBackground({
  variant = "ambient",
  children,
  className,
  animated = true,
}: GradientBackgroundProps) {
  return (
    <div
      className={cn(
        "relative isolate overflow-hidden",
        variant === "band" &&
          "bg-gradient-brand text-fg-on-gradient animate-gradient-shift bg-size-[200%_100%]",
        className,
      )}
    >
      {variant === "ambient" || variant === "grid" || variant === "wave" ? (
        <>
          <AmbientLight tone="cyan" position="top-right" />
          <AmbientLight tone="emerald" position="bottom-left" size="md" />
        </>
      ) : null}
      {variant === "grid" ? <GeometricMotif variant="grid" /> : null}
      {variant === "wave" ? (
        <div
          aria-hidden="true"
          className="absolute inset-x-0 bottom-0 -z-10 h-[55%] opacity-80 [mask-image:linear-gradient(to_bottom,transparent,black_35%)]"
        >
          <FlowWave animated={animated} />
        </div>
      ) : null}
      {children}
    </div>
  );
}
