"use client";

import { Check } from "lucide-react";
import { DropdownMenu } from "radix-ui";
import type { ComponentPropsWithoutRef } from "react";
import { cn } from "@/lib/cn";

/*
 * Action menu (Radix DropdownMenu): arrow keys move, typeahead jumps, Escape
 * closes and returns focus. For choosing a form value use <Select> instead.
 */

export const Dropdown = DropdownMenu.Root;
export const DropdownTrigger = DropdownMenu.Trigger;
export const DropdownGroup = DropdownMenu.Group;

export const floatingPanel =
  "bg-surface-elevated text-fg border-border z-(--z-dropdown) rounded-lg border p-1.5 shadow-lg data-[state=open]:animate-[ay-pop-in_var(--duration-fast)_var(--ease-emphasized)]";

export function DropdownContent({
  className,
  sideOffset = 8,
  align = "start",
  ...props
}: ComponentPropsWithoutRef<typeof DropdownMenu.Content>) {
  return (
    <DropdownMenu.Portal>
      <DropdownMenu.Content
        sideOffset={sideOffset}
        align={align}
        collisionPadding={12}
        className={cn(floatingPanel, "min-w-52", className)}
        {...props}
      />
    </DropdownMenu.Portal>
  );
}

const itemBase =
  "text-fg-secondary relative flex min-h-10 cursor-default items-center gap-2.5 rounded-md px-3 text-body-sm outline-none select-none data-highlighted:bg-hover data-highlighted:text-fg data-disabled:pointer-events-none data-disabled:opacity-50 [&_svg]:size-4 [&_svg]:shrink-0";

export function DropdownItem({
  className,
  destructive,
  ...props
}: ComponentPropsWithoutRef<typeof DropdownMenu.Item> & { destructive?: boolean }) {
  return (
    <DropdownMenu.Item
      className={cn(itemBase, destructive && "text-error data-highlighted:text-error", className)}
      {...props}
    />
  );
}

export function DropdownCheckboxItem({
  className,
  children,
  ...props
}: ComponentPropsWithoutRef<typeof DropdownMenu.CheckboxItem>) {
  return (
    <DropdownMenu.CheckboxItem className={cn(itemBase, "pl-9", className)} {...props}>
      <span className="absolute left-3 inline-flex size-4 items-center justify-center">
        <DropdownMenu.ItemIndicator>
          <Check aria-hidden="true" />
        </DropdownMenu.ItemIndicator>
      </span>
      {children}
    </DropdownMenu.CheckboxItem>
  );
}

export function DropdownLabel({
  className,
  ...props
}: ComponentPropsWithoutRef<typeof DropdownMenu.Label>) {
  return (
    <DropdownMenu.Label
      className={cn("text-fg-muted px-3 pt-2 pb-1 text-micro font-semibold", className)}
      {...props}
    />
  );
}

export function DropdownSeparator({
  className,
  ...props
}: ComponentPropsWithoutRef<typeof DropdownMenu.Separator>) {
  return <DropdownMenu.Separator className={cn("bg-divider my-1.5 h-px", className)} {...props} />;
}
