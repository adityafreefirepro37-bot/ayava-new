import { cva, type VariantProps } from "class-variance-authority";
import type { ComponentPropsWithoutRef } from "react";
import { cn } from "@/lib/cn";

export const badgeVariants = cva(
  "inline-flex max-w-full items-center gap-1.5 rounded-pill border px-2.5 py-0.5 text-micro font-semibold whitespace-nowrap [&_svg]:size-3.5 [&_svg]:shrink-0",
  {
    variants: {
      tone: {
        neutral: "border-border bg-surface text-fg-secondary",
        brand: "border-border-brand bg-selected text-accent-text",
        success: "border-transparent bg-success-subtle text-success",
        warning: "border-transparent bg-warning-subtle text-warning",
        error: "border-transparent bg-error-subtle text-error",
        info: "border-transparent bg-info-subtle text-info",
      },
    },
    defaultVariants: { tone: "neutral" },
  },
);

export interface BadgeProps
  extends ComponentPropsWithoutRef<"span">, VariantProps<typeof badgeVariants> {}

/** Short status or category label. Not interactive; use a Button for actions. */
export function Badge({ tone, className, ...props }: BadgeProps) {
  return <span className={cn(badgeVariants({ tone }), className)} {...props} />;
}
