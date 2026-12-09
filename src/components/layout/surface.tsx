import { cva, type VariantProps } from "class-variance-authority";
import type { ComponentPropsWithoutRef, ElementType } from "react";
import { cn } from "@/lib/cn";

export const surfaceVariants = cva("relative", {
  variants: {
    level: {
      /* flat: same as canvas, outlined */
      base: "bg-bg",
      raised: "bg-surface",
      elevated: "bg-surface-elevated shadow-md",
      /* soft cyan-tinted panel used by the references for feature blocks */
      panel: "bg-gradient-panel",
    },
    border: {
      none: "",
      subtle: "border border-border",
      brand: "border border-border-brand",
    },
    radius: {
      none: "rounded-none",
      md: "rounded-md",
      lg: "rounded-lg",
      panel: "rounded-panel",
    },
    padding: {
      none: "",
      sm: "p-4",
      md: "p-5 md:p-6",
      lg: "p-6 md:p-8 lg:p-10",
    },
  },
  defaultVariants: { level: "raised", border: "subtle", radius: "lg", padding: "md" },
});

type SurfaceProps<T extends ElementType> = {
  as?: T;
  /** Force light or dark tokens for this subtree. */
  theme?: "light" | "dark";
} & VariantProps<typeof surfaceVariants> &
  Omit<ComponentPropsWithoutRef<T>, "as">;

/** A token-driven background layer: the base of cards, panels and popovers. */
export function Surface<T extends ElementType = "div">({
  as,
  theme,
  level,
  border,
  radius,
  padding,
  className,
  ...props
}: SurfaceProps<T>) {
  const Component: ElementType = as ?? "div";
  return (
    <Component
      data-theme={theme}
      className={cn(surfaceVariants({ level, border, radius, padding }), className)}
      {...props}
    />
  );
}
