"use client";

import { Tooltip as RadixTooltip } from "radix-ui";
import type { ReactElement, ReactNode } from "react";
import { cn } from "@/lib/cn";

export interface TooltipProps {
  /** The trigger must be focusable (a button or link) so keyboard users get the tip too. */
  children: ReactElement;
  content: ReactNode;
  side?: "top" | "right" | "bottom" | "left";
  delayDuration?: number;
  className?: string;
}

/**
 * Supplementary hint on hover and focus. Never put essential information or
 * interactive content in a tooltip; touch users may never see it.
 */
export function Tooltip({
  children,
  content,
  side = "top",
  delayDuration = 300,
  className,
}: TooltipProps) {
  return (
    <RadixTooltip.Provider delayDuration={delayDuration}>
      <RadixTooltip.Root>
        <RadixTooltip.Trigger asChild>{children}</RadixTooltip.Trigger>
        <RadixTooltip.Portal>
          <RadixTooltip.Content
            side={side}
            sideOffset={8}
            collisionPadding={12}
            className={cn(
              "bg-surface-inverse text-fg-inverse z-(--z-tooltip) max-w-64 rounded-md px-3 py-2 text-caption font-medium shadow-md",
              "data-[state=delayed-open]:animate-[ay-fade-in_var(--duration-fast)_var(--ease-standard)]",
              className,
            )}
          >
            {content}
            <RadixTooltip.Arrow className="fill-surface-inverse" />
          </RadixTooltip.Content>
        </RadixTooltip.Portal>
      </RadixTooltip.Root>
    </RadixTooltip.Provider>
  );
}
