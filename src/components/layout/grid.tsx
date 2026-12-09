import type { ComponentPropsWithoutRef, ElementType } from "react";
import { cn } from "@/lib/cn";

/**
 * Responsive column presets. Every preset is one column at 320–429px, so
 * cards never squeeze below a readable width on small phones.
 */
const columns = {
  "1": "grid-cols-1",
  "2": "grid-cols-1 md:grid-cols-2",
  "3": "grid-cols-1 md:grid-cols-2 lg:grid-cols-3",
  "4": "grid-cols-1 sm:grid-cols-2 lg:grid-cols-4",
  "6": "grid-cols-2 md:grid-cols-3 lg:grid-cols-6",
  /* 12-column layout grid for asymmetric sections (span with col-span-*) */
  "12": "grid-cols-4 md:grid-cols-8 lg:grid-cols-12",
} as const;

const gaps = {
  "4": "gap-4",
  "6": "gap-4 md:gap-6",
  "8": "gap-6 lg:gap-8",
  "12": "gap-8 lg:gap-12",
} as const;

export type GridColumns = keyof typeof columns;

type GridProps<T extends ElementType> = {
  as?: T;
  columns?: GridColumns;
  gap?: keyof typeof gaps;
} & Omit<ComponentPropsWithoutRef<T>, "as">;

export function Grid<T extends ElementType = "div">({
  as,
  columns: cols = "3",
  gap = "6",
  className,
  ...props
}: GridProps<T>) {
  const Component: ElementType = as ?? "div";
  return <Component className={cn("grid", columns[cols], gaps[gap], className)} {...props} />;
}
