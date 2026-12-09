"use client";

import { X } from "lucide-react";
import { Dialog } from "radix-ui";
import type { ComponentPropsWithoutRef, ReactNode } from "react";
import { cn } from "@/lib/cn";
import { ModalOverlay } from "./modal";

/*
 * Side sheet built on Radix Dialog (same focus and dismiss behaviour as Modal).
 * Used for mobile navigation, filters and detail panels.
 */

export const Drawer = Dialog.Root;
export const DrawerTrigger = Dialog.Trigger;
export const DrawerClose = Dialog.Close;

const sides = {
  right:
    "inset-y-0 right-0 h-dvh w-[min(24rem,100vw)] border-l data-[state=open]:animate-[ay-slide-in-right_var(--duration-base)_var(--ease-emphasized)]",
  left: "inset-y-0 left-0 h-dvh w-[min(24rem,100vw)] border-r data-[state=open]:animate-[ay-slide-in-left_var(--duration-base)_var(--ease-emphasized)]",
  bottom:
    "inset-x-0 bottom-0 max-h-[85dvh] rounded-t-panel border-t data-[state=open]:animate-[ay-slide-in-up_var(--duration-base)_var(--ease-emphasized)]",
} as const;

export interface DrawerContentProps extends Omit<
  ComponentPropsWithoutRef<typeof Dialog.Content>,
  "title"
> {
  title: ReactNode;
  description?: ReactNode;
  side?: keyof typeof sides;
  hideTitle?: boolean;
  /** Content placed left of the close button in the header (e.g. a logo). */
  headerStart?: ReactNode;
  footer?: ReactNode;
}

export function DrawerContent({
  title,
  description,
  side = "right",
  hideTitle,
  headerStart,
  footer,
  className,
  children,
  ...props
}: DrawerContentProps) {
  return (
    <Dialog.Portal>
      <ModalOverlay />
      <Dialog.Content
        aria-describedby={undefined}
        className={cn(
          "bg-bg-secondary text-fg border-border fixed z-(--z-modal) flex flex-col shadow-lg",
          sides[side],
          className,
        )}
        {...props}
      >
        <div className="border-divider flex min-h-(--header-height) items-center justify-between gap-4 border-b px-(--layout-gutter)">
          <div className="flex min-w-0 items-center gap-3">
            {headerStart}
            <Dialog.Title
              className={cn(
                "font-display text-heading-sm font-semibold",
                (hideTitle || headerStart) && "sr-only",
              )}
            >
              {title}
            </Dialog.Title>
          </div>
          <Dialog.Close
            className="text-fg-secondary hover:bg-hover hover:text-fg -mr-2 inline-flex size-11 shrink-0 items-center justify-center rounded-md transition-ui"
            aria-label="Close"
          >
            <X aria-hidden="true" className="size-5" />
          </Dialog.Close>
        </div>
        {description ? (
          <Dialog.Description className="text-fg-secondary px-(--layout-gutter) pt-4 text-body-sm">
            {description}
          </Dialog.Description>
        ) : null}
        <div className="min-h-0 flex-1 overflow-y-auto overscroll-contain px-(--layout-gutter) py-5">
          {children}
        </div>
        {footer ? (
          <div className="border-divider border-t px-(--layout-gutter) py-4">{footer}</div>
        ) : null}
      </Dialog.Content>
    </Dialog.Portal>
  );
}
