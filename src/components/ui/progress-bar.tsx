"use client";

import { Progress } from "radix-ui";
import { useId } from "react";
import { cn } from "@/lib/cn";

export interface ProgressBarProps {
  /** 0–max. Omit (or null) for an indeterminate state. */
  value?: number | null;
  max?: number;
  /** Visible label; also the accessible name. */
  label: string;
  showValue?: boolean;
  className?: string;
}

export function ProgressBar({
  value = null,
  max = 100,
  label,
  showValue = true,
  className,
}: ProgressBarProps) {
  const id = useId();
  const pct = value === null ? null : Math.round((Math.min(Math.max(value, 0), max) / max) * 100);
  return (
    <div className={cn("grid gap-2", className)}>
      <div className="flex items-baseline justify-between gap-4">
        <span id={id} className="text-fg-secondary text-body-sm font-medium">
          {label}
        </span>
        {showValue && pct !== null ? (
          <span className="text-fg text-body-sm font-semibold tabular-nums" aria-hidden="true">
            {pct}%
          </span>
        ) : null}
      </div>
      <Progress.Root
        value={value}
        max={max}
        aria-labelledby={id}
        className="bg-surface-elevated relative h-2 overflow-hidden rounded-pill"
      >
        <Progress.Indicator
          className={cn(
            "bg-gradient-brand h-full rounded-pill transition-[width] duration-(--duration-slow) ease-(--ease-emphasized)",
            pct === null && "animate-shimmer w-1/3 motion-reduce:w-full motion-reduce:opacity-40",
          )}
          style={pct === null ? undefined : { width: `${pct}%` }}
        />
      </Progress.Root>
    </div>
  );
}
