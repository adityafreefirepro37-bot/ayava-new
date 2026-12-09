import type { ComponentPropsWithoutRef, ElementType } from "react";
import { cn } from "@/lib/cn";

const sizes = {
  prose: "max-w-(--container-prose)",
  md: "max-w-md",
  lg: "max-w-lg",
  xl: "max-w-xl",
  /* default site width: 1280 content inside 1440 viewports */
  default: "max-w-xl",
  wide: "max-w-2xl",
  /*
   * public site: the header bar's width and inner inset, so every section lines
   * up with the logo and the header CTA (navbar: max-w-2xl inside the gutter,
   * px-4 / xl:px-6 / 2xl:px-7 inside the bar)
   */
  site: "max-w-[calc(var(--container-2xl)_+_2_*_var(--layout-gutter))] lg:px-[calc(var(--layout-gutter)_+_1rem)] xl:px-[calc(var(--layout-gutter)_+_1.5rem)] 2xl:px-[calc(var(--layout-gutter)_+_1.75rem)]",
  full: "max-w-none",
} as const;

export type ContainerSize = keyof typeof sizes;

type ContainerProps<T extends ElementType> = {
  as?: T;
  size?: ContainerSize;
} & Omit<ComponentPropsWithoutRef<T>, "as">;

/** Centres content and applies the fluid page gutter (16px → 40px). */
export function Container<T extends ElementType = "div">({
  as,
  size = "default",
  className,
  ...props
}: ContainerProps<T>) {
  const Component: ElementType = as ?? "div";
  return (
    <Component
      className={cn("mx-auto w-full px-(--layout-gutter)", sizes[size], className)}
      {...props}
    />
  );
}
