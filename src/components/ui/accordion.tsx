"use client";

import { ChevronDown } from "lucide-react";
import { Accordion as RadixAccordion } from "radix-ui";
import type { ComponentPropsWithoutRef, ReactNode } from "react";
import { cn } from "@/lib/cn";

export const Accordion = RadixAccordion.Root;

export function AccordionItem({
  className,
  ...props
}: ComponentPropsWithoutRef<typeof RadixAccordion.Item>) {
  return <RadixAccordion.Item className={cn("border-divider border-b", className)} {...props} />;
}

export interface AccordionTriggerProps extends ComponentPropsWithoutRef<
  typeof RadixAccordion.Trigger
> {
  /** Heading level wrapping the trigger, so the accordion fits the page outline. */
  headingLevel?: "h2" | "h3" | "h4";
  children: ReactNode;
}

export function AccordionTrigger({
  headingLevel = "h3",
  className,
  children,
  ...props
}: AccordionTriggerProps) {
  const Heading = headingLevel;
  return (
    <RadixAccordion.Header asChild>
      <Heading className="m-0 font-sans">
        <RadixAccordion.Trigger
          className={cn(
            "group text-fg hover:text-accent-text flex min-h-14 w-full items-center justify-between gap-4 py-4 text-left text-body font-semibold transition-ui",
            "disabled:cursor-not-allowed disabled:opacity-50 disabled:hover:text-fg",
            className,
          )}
          {...props}
        >
          {children}
          <ChevronDown
            aria-hidden="true"
            className="text-fg-muted size-5 shrink-0 transition-transform duration-(--duration-fast) group-data-[state=open]:rotate-180"
          />
        </RadixAccordion.Trigger>
      </Heading>
    </RadixAccordion.Header>
  );
}

export function AccordionContent({
  className,
  children,
  ...props
}: ComponentPropsWithoutRef<typeof RadixAccordion.Content>) {
  return (
    <RadixAccordion.Content
      className="text-fg-secondary overflow-hidden text-body-sm data-[state=closed]:animate-[ay-collapse_var(--duration-fast)_var(--ease-standard)] data-[state=open]:animate-[ay-expand_var(--duration-base)_var(--ease-emphasized)]"
      {...props}
    >
      <div className={cn("measure pb-5", className)}>{children}</div>
    </RadixAccordion.Content>
  );
}
