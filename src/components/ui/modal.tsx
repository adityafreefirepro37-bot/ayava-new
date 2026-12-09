"use client";

import { X } from "lucide-react";
import { Dialog } from "radix-ui";
import type { ComponentPropsWithoutRef, ReactNode } from "react";
import { cn } from "@/lib/cn";

/*
 * Modal dialog (Radix Dialog): focus is trapped, Escape and the close button
 * dismiss it, focus returns to the trigger, and the page behind is inert.
 */

export const Modal = Dialog.Root;
export const ModalTrigger = Dialog.Trigger;
export const ModalClose = Dialog.Close;

export function ModalOverlay({
  className,
  ...props
}: ComponentPropsWithoutRef<typeof Dialog.Overlay>) {
  return (
    <Dialog.Overlay
      className={cn(
        "bg-overlay fixed inset-0 z-(--z-overlay) backdrop-blur-[2px]",
        "data-[state=open]:animate-[ay-fade-in_var(--duration-base)_var(--ease-standard)]",
        className,
      )}
      {...props}
    />
  );
}

const widths = {
  sm: "max-w-md",
  md: "max-w-lg",
  lg: "max-w-2xl",
} as const;

export interface ModalContentProps extends Omit<
  ComponentPropsWithoutRef<typeof Dialog.Content>,
  "title"
> {
  title: ReactNode;
  /** Visible description; also wired to aria-describedby. */
  description?: ReactNode;
  size?: keyof typeof widths;
  /** Hide the visible title (it remains the accessible name). */
  hideTitle?: boolean;
  footer?: ReactNode;
}

export function ModalContent({
  title,
  description,
  size = "md",
  hideTitle,
  footer,
  className,
  children,
  ...props
}: ModalContentProps) {
  return (
    <Dialog.Portal>
      <ModalOverlay />
      <Dialog.Content
        {...(description ? {} : { "aria-describedby": undefined })}
        className={cn(
          "bg-surface-elevated text-fg border-border fixed top-1/2 left-1/2 z-(--z-modal) flex max-h-[calc(100dvh-2rem)] w-[calc(100vw-2rem)] -translate-x-1/2 -translate-y-1/2 flex-col rounded-panel border shadow-lg",
          "data-[state=open]:animate-[ay-scale-in_var(--duration-base)_var(--ease-emphasized)]",
          widths[size],
          className,
        )}
        {...props}
      >
        <div className="flex items-start justify-between gap-4 p-5 pb-0 md:p-6 md:pb-0">
          <div className="min-w-0 space-y-1.5">
            <Dialog.Title
              className={cn("font-display text-heading-sm font-semibold", hideTitle && "sr-only")}
            >
              {title}
            </Dialog.Title>
            {description ? (
              <Dialog.Description className="text-fg-secondary text-body-sm">
                {description}
              </Dialog.Description>
            ) : null}
          </div>
          <Dialog.Close
            className="text-fg-secondary hover:bg-hover hover:text-fg -mt-1 -mr-2 inline-flex size-11 shrink-0 items-center justify-center rounded-md transition-ui"
            aria-label="Close dialog"
          >
            <X aria-hidden="true" className="size-5" />
          </Dialog.Close>
        </div>
        <div className="min-h-0 flex-1 overflow-y-auto p-5 md:p-6">{children}</div>
        {footer ? (
          <div className="border-divider flex flex-col-reverse gap-3 border-t p-5 sm:flex-row sm:justify-end md:px-6">
            {footer}
          </div>
        ) : null}
      </Dialog.Content>
    </Dialog.Portal>
  );
}
