import { cn } from "@/lib/cn";

const positions = {
  "top-left": "-top-1/4 -left-1/4",
  "top-right": "-top-1/4 -right-1/4",
  "bottom-left": "-bottom-1/4 -left-1/4",
  "bottom-right": "-bottom-1/4 -right-1/4",
  center: "top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2",
} as const;

export interface AmbientLightProps {
  tone?: "cyan" | "emerald";
  position?: keyof typeof positions;
  /** Relative size of the glow. */
  size?: "md" | "lg";
  className?: string;
}

/**
 * Soft radial light behind content (references: hero, AI section). One or two
 * per section at most. Decorative and clipped by the parent (give the parent
 * `relative overflow-hidden`), so it never causes horizontal scrolling.
 */
export function AmbientLight({
  tone = "cyan",
  position = "top-right",
  size = "lg",
  className,
}: AmbientLightProps) {
  return (
    <div
      aria-hidden="true"
      className={cn(
        "pointer-events-none absolute -z-10 aspect-square",
        size === "lg" ? "w-[min(70rem,140vw)]" : "w-[min(40rem,100vw)]",
        positions[position],
        className,
      )}
      style={{ backgroundImage: `var(--gradient-ambient-${tone})` }}
    />
  );
}
