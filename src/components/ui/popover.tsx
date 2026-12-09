"use client";

import { Popover as RadixPopover } from "radix-ui";
import type { ComponentPropsWithoutRef } from "react";
import { cn } from "@/lib/cn";
import { floatingPanel } from "./dropdown";

/** Non-modal floating panel for rich, interactive content anchored to a trigger. */
export const Popover = RadixPopover.Root;
export const PopoverTrigger = RadixPopover.Trigger;
export const PopoverClose = RadixPopover.Close;

export function PopoverContent({
  className,
  sideOffset = 8,
  align = "center",
  ...props
}: ComponentPropsWithoutRef<typeof RadixPopover.Content>) {
  return (
    <RadixPopover.Portal>
      <RadixPopover.Content
        sideOffset={sideOffset}
        align={align}
        collisionPadding={12}
        className={cn(floatingPanel, "w-72 max-w-[calc(100vw-1.5rem)] p-4", className)}
        {...props}
      />
    </RadixPopover.Portal>
  );
}
