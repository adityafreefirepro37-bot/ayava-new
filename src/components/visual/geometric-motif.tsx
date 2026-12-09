import { useId } from "react";
import { cn } from "@/lib/cn";

export interface GeometricMotifProps {
  /**
   * - `grid`: fine line grid that fades out (technology sections)
   * - `dots`: dot matrix (process, methodology)
   * - `rings`: concentric orbits around a focal point (AI, ecosystem diagrams)
   */
  variant?: "grid" | "dots" | "rings";
  className?: string;
}

/** Quiet geometric texture. Decorative; keep opacity low behind text. */
export function GeometricMotif({ variant = "grid", className }: GeometricMotifProps) {
  const id = useId().replace(/:/g, "");
  return (
    <svg
      aria-hidden="true"
      focusable="false"
      className={cn(
        "text-brand pointer-events-none absolute inset-0 -z-10 h-full w-full",
        className,
      )}
    >
      <defs>
        <radialGradient id={`${id}-fade`} cx="50%" cy="40%" r="65%">
          <stop offset="0%" stopColor="white" stopOpacity="1" />
          <stop offset="100%" stopColor="white" stopOpacity="0" />
        </radialGradient>
        <mask id={`${id}-mask`}>
          <rect width="100%" height="100%" fill={`url(#${id}-fade)`} />
        </mask>
        {variant === "grid" ? (
          <pattern id={`${id}-p`} width="48" height="48" patternUnits="userSpaceOnUse">
            <path
              d="M48 0H0V48"
              fill="none"
              stroke="currentColor"
              strokeOpacity="0.14"
              strokeWidth="1"
            />
          </pattern>
        ) : null}
        {variant === "dots" ? (
          <pattern id={`${id}-p`} width="22" height="22" patternUnits="userSpaceOnUse">
            <circle cx="2" cy="2" r="1.1" fill="currentColor" fillOpacity="0.28" />
          </pattern>
        ) : null}
      </defs>
      {variant === "rings" ? (
        <g mask={`url(#${id}-mask)`} fill="none" stroke="currentColor" strokeWidth="1">
          {[80, 150, 230, 320, 420].map((r, i) => (
            <circle
              key={r}
              cx="50%"
              cy="50%"
              r={r}
              strokeOpacity={0.24 - i * 0.035}
              strokeDasharray={i % 2 ? "2 6" : undefined}
            />
          ))}
        </g>
      ) : (
        <rect width="100%" height="100%" fill={`url(#${id}-p)`} mask={`url(#${id}-mask)`} />
      )}
    </svg>
  );
}
