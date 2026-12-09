import { cn } from "@/lib/cn";

export type Status = "online" | "busy" | "away" | "offline" | "error" | "not-configured";

const config: Record<Status, { label: string; dot: string }> = {
  online: { label: "Online", dot: "bg-success" },
  busy: { label: "Busy", dot: "bg-warning" },
  away: { label: "Away", dot: "bg-fg-muted" },
  offline: { label: "Offline", dot: "border border-fg-muted bg-transparent" },
  error: { label: "Error", dot: "bg-error" },
  /* integrations that are not set up yet report this, never a fake "connected" */
  "not-configured": {
    label: "Not configured",
    dot: "border border-dashed border-fg-muted bg-transparent",
  },
};

export interface StatusIndicatorProps {
  status: Status;
  /** Override the default text label. The label is always present (colour is not enough). */
  label?: string;
  /** Pulse for live states (disabled under reduced motion). */
  pulse?: boolean;
  className?: string;
}

export function StatusIndicator({ status, label, pulse = false, className }: StatusIndicatorProps) {
  const { label: defaultLabel, dot } = config[status];
  return (
    <span
      className={cn(
        "text-fg-secondary inline-flex items-center gap-2 text-caption font-medium",
        className,
      )}
    >
      <span aria-hidden="true" className="relative inline-flex size-2.5">
        {pulse ? (
          <span
            className={cn("absolute inset-0 rounded-pill opacity-60 motion-safe:animate-ping", dot)}
          />
        ) : null}
        <span className={cn("relative inline-flex size-2.5 rounded-pill", dot)} />
      </span>
      {label ?? defaultLabel}
    </span>
  );
}
