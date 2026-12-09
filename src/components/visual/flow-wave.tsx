import { useId } from "react";
import { cn } from "@/lib/cn";

export interface FlowWaveProps {
  /** Number of strands in the ribbon. More strands read as a denser, silkier wave. */
  strands?: number;
  /** Slow horizontal drift (CSS only, so it stops under reduced motion). */
  animated?: boolean;
  className?: string;
}

/*
 * The flowing cyan-to-green ribbon from the references (hero, CTA, footer),
 * drawn as an SVG of thin sine strands with the brand gradient. Purely
 * decorative: aria-hidden, no pointer events, never behind body text at full
 * strength (keep it to edges or lower opacity).
 */

const W = 1440;
const H = 480;

function strandPath(i: number, total: number): string {
  const t = i / Math.max(total - 1, 1);
  const baseY = H * (0.42 + 0.22 * t);
  const amp = 70 + 50 * Math.sin(t * Math.PI);
  const phase = t * 1.4;
  const points: string[] = [];
  const steps = 24;
  for (let s = 0; s <= steps; s++) {
    const x = (W * s) / steps;
    const k = (s / steps) * Math.PI * 2;
    const y = baseY + amp * Math.sin(k * 0.9 + phase) * (0.55 + 0.45 * Math.cos(k * 0.5 - phase));
    points.push(`${s === 0 ? "M" : "L"}${x.toFixed(1)} ${y.toFixed(1)}`);
  }
  return points.join(" ");
}

export function FlowWave({ strands = 28, animated = true, className }: FlowWaveProps) {
  const id = useId().replace(/:/g, "");
  const paths = Array.from({ length: strands }, (_, i) => strandPath(i, strands));
  return (
    <svg
      aria-hidden="true"
      focusable="false"
      viewBox={`0 0 ${W} ${H}`}
      preserveAspectRatio="xMidYMid slice"
      className={cn("pointer-events-none block h-full w-full", className)}
    >
      <defs>
        <linearGradient id={`${id}-g`} x1="0" x2="1" y1="0" y2="0">
          <stop offset="0%" style={{ stopColor: "var(--ay-emerald)" }} stopOpacity="0" />
          <stop offset="18%" style={{ stopColor: "var(--ay-emerald)" }} />
          <stop offset="50%" style={{ stopColor: "var(--ay-turquoise)" }} />
          <stop offset="78%" style={{ stopColor: "var(--ay-cyan)" }} />
          <stop offset="100%" style={{ stopColor: "var(--ay-blue)" }} stopOpacity="0" />
        </linearGradient>
      </defs>
      <g
        fill="none"
        stroke={`url(#${id}-g)`}
        strokeWidth="1.1"
        strokeLinecap="round"
        className={animated ? "motion-safe:animate-wave-drift" : undefined}
      >
        {paths.map((d, i) => (
          <path key={i} d={d} opacity={0.18 + 0.5 * Math.sin((i / strands) * Math.PI)} />
        ))}
      </g>
    </svg>
  );
}
