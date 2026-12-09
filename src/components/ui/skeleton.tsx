import type { ComponentPropsWithoutRef } from "react";
import { cn } from "@/lib/cn";

/**
 * Loading placeholder. Decorative: the loading region itself should carry
 * aria-busy="true" and a text status for assistive tech.
 */
export function Skeleton({ className, ...props }: ComponentPropsWithoutRef<"div">) {
  return (
    <div
      aria-hidden="true"
      className={cn(
        "bg-skeleton animate-shimmer rounded-md bg-[linear-gradient(90deg,transparent,var(--skeleton-shine),transparent)] bg-size-[200%_100%] bg-no-repeat",
        className,
      )}
      {...props}
    />
  );
}
