"use client";

import { AlertTriangle, CheckCircle2, Info, X, XCircle } from "lucide-react";
import { Toast as RadixToast } from "radix-ui";
import { createContext, useCallback, useContext, useMemo, useState, type ReactNode } from "react";
import { cn } from "@/lib/cn";

export type ToastTone = "info" | "success" | "warning" | "error";

export interface ToastOptions {
  title: string;
  description?: string;
  tone?: ToastTone;
  /** ms before auto-dismiss. Errors default to 10s so they can be read. */
  duration?: number;
}

interface ToastRecord extends ToastOptions {
  id: number;
}

const ToastContext = createContext<((options: ToastOptions) => void) | null>(null);

/** Show a toast from any client component inside <ToastProvider>. */
export function useToast() {
  const push = useContext(ToastContext);
  if (!push) throw new Error("useToast must be used inside <ToastProvider>");
  return push;
}

const tones: Record<ToastTone, { icon: ReactNode; className: string }> = {
  info: { icon: <Info aria-hidden="true" />, className: "text-info" },
  success: { icon: <CheckCircle2 aria-hidden="true" />, className: "text-success" },
  warning: { icon: <AlertTriangle aria-hidden="true" />, className: "text-warning" },
  error: { icon: <XCircle aria-hidden="true" />, className: "text-error" },
};

let nextId = 1;

/**
 * Toast notifications (Radix Toast): announced politely to screen readers
 * (errors assertively), paused on hover and focus, swipe or Escape to dismiss,
 * F8 jumps to the toast region.
 */
export function ToastProvider({ children }: { children: ReactNode }) {
  const [toasts, setToasts] = useState<ToastRecord[]>([]);

  const push = useCallback((options: ToastOptions) => {
    setToasts((current) => [...current.slice(-2), { ...options, id: nextId++ }]);
  }, []);

  const remove = useCallback((id: number) => {
    setToasts((current) => current.filter((t) => t.id !== id));
  }, []);

  const value = useMemo(() => push, [push]);

  return (
    <ToastContext.Provider value={value}>
      <RadixToast.Provider swipeDirection="right" label="Notification">
        {children}
        {toasts.map(({ id, title, description, tone = "info", duration }) => (
          <RadixToast.Root
            key={id}
            type={tone === "error" ? "foreground" : "background"}
            duration={duration ?? (tone === "error" ? 10000 : 5000)}
            onOpenChange={(open) => {
              if (!open) remove(id);
            }}
            className={cn(
              "bg-surface-elevated text-fg border-border flex items-start gap-3 rounded-lg border p-4 pr-2 shadow-lg",
              "data-[state=open]:animate-[ay-slide-in-right_var(--duration-base)_var(--ease-emphasized)]",
              "data-[swipe=move]:translate-x-(--radix-toast-swipe-move-x) data-[swipe=end]:animate-[ay-fade-out_var(--duration-fast)_var(--ease-exit)]",
            )}
          >
            <span className={cn("mt-0.5 [&_svg]:size-5", tones[tone].className)}>
              {tones[tone].icon}
            </span>
            <div className="min-w-0 flex-1 space-y-1">
              <RadixToast.Title className="text-body-sm font-semibold">{title}</RadixToast.Title>
              {description ? (
                <RadixToast.Description className="text-fg-secondary text-body-sm">
                  {description}
                </RadixToast.Description>
              ) : null}
            </div>
            <RadixToast.Close
              aria-label="Dismiss notification"
              className="text-fg-muted hover:bg-hover hover:text-fg -my-1 inline-flex size-9 shrink-0 items-center justify-center rounded-md transition-ui pointer-coarse:size-11"
            >
              <X aria-hidden="true" className="size-4" />
            </RadixToast.Close>
          </RadixToast.Root>
        ))}
        <RadixToast.Viewport className="fixed right-0 bottom-0 z-(--z-toast) flex w-full max-w-sm flex-col gap-3 p-(--layout-gutter) outline-none" />
      </RadixToast.Provider>
    </ToastContext.Provider>
  );
}
