import type { ComponentPropsWithoutRef, ElementType } from "react";
import { cn } from "@/lib/cn";

const gaps = {
  "0": "gap-0",
  "1": "gap-1",
  "2": "gap-2",
  "3": "gap-3",
  "4": "gap-4",
  "6": "gap-6",
  "8": "gap-8",
  "10": "gap-10",
  "12": "gap-12",
  "16": "gap-16",
} as const;

const aligns = {
  start: "items-start",
  center: "items-center",
  end: "items-end",
  stretch: "items-stretch",
  baseline: "items-baseline",
} as const;

const justifies = {
  start: "justify-start",
  center: "justify-center",
  end: "justify-end",
  between: "justify-between",
} as const;

export type StackGap = keyof typeof gaps;

type StackProps<T extends ElementType> = {
  as?: T;
  /** `row` stacks vertically below md and goes horizontal from md, unless `wrap` is set. */
  direction?: "column" | "row" | "responsive";
  gap?: StackGap;
  align?: keyof typeof aligns;
  justify?: keyof typeof justifies;
  wrap?: boolean;
} & Omit<ComponentPropsWithoutRef<T>, "as">;

/** One-dimensional flex layout with token spacing (4px base). */
export function Stack<T extends ElementType = "div">({
  as,
  direction = "column",
  gap = "4",
  align,
  justify,
  wrap,
  className,
  ...props
}: StackProps<T>) {
  const Component: ElementType = as ?? "div";
  return (
    <Component
      className={cn(
        "flex",
        direction === "column" && "flex-col",
        direction === "row" && "flex-row",
        direction === "responsive" && "flex-col md:flex-row",
        wrap && "flex-wrap",
        gaps[gap],
        align && aligns[align],
        justify && justifies[justify],
        className,
      )}
      {...props}
    />
  );
}
