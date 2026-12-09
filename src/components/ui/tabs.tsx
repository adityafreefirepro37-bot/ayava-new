"use client";

import { Tabs as RadixTabs } from "radix-ui";
import type { ComponentPropsWithoutRef } from "react";
import { cn } from "@/lib/cn";

/** Tabs (Radix): arrow keys move between tabs; Tab moves into the panel. */
export const Tabs = RadixTabs.Root;

export interface TabsListProps extends ComponentPropsWithoutRef<typeof RadixTabs.List> {
  /** `pill` for segmented controls, `underline` for section tabs. */
  variant?: "pill" | "underline";
}

export function TabsList({ variant = "underline", className, ...props }: TabsListProps) {
  return (
    <RadixTabs.List
      data-variant={variant}
      className={cn(
        "group/tabs flex max-w-full overflow-x-auto [scrollbar-width:none]",
        variant === "underline" && "border-divider gap-1 border-b",
        variant === "pill" && "bg-surface border-border w-fit gap-1 rounded-pill border p-1",
        className,
      )}
      {...props}
    />
  );
}

export function TabsTrigger({
  className,
  ...props
}: ComponentPropsWithoutRef<typeof RadixTabs.Trigger>) {
  return (
    <RadixTabs.Trigger
      className={cn(
        "text-fg-secondary hover:text-fg inline-flex min-h-11 shrink-0 items-center justify-center gap-2 px-4 text-body-sm font-medium whitespace-nowrap transition-ui disabled:pointer-events-none disabled:opacity-50",
        "group-data-[variant=underline]/tabs:-mb-px group-data-[variant=underline]/tabs:border-b-2 group-data-[variant=underline]/tabs:border-transparent",
        "group-data-[variant=underline]/tabs:data-[state=active]:border-brand group-data-[variant=underline]/tabs:data-[state=active]:text-fg",
        "group-data-[variant=pill]/tabs:rounded-pill group-data-[variant=pill]/tabs:data-[state=active]:bg-gradient-cta group-data-[variant=pill]/tabs:data-[state=active]:text-fg-on-gradient",
        className,
      )}
      {...props}
    />
  );
}

export function TabsContent({
  className,
  ...props
}: ComponentPropsWithoutRef<typeof RadixTabs.Content>) {
  return <RadixTabs.Content className={cn("pt-6", className)} {...props} />;
}
