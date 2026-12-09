"use client";

import type { ComponentPropsWithoutRef } from "react";
import { cn } from "@/lib/cn";
import { useFieldControlProps } from "./form-field";

/** Shared control chrome: 44px min height, ≥3:1 border, visible focus, error state. */
export const controlBase = [
  "bg-surface text-fg w-full rounded-md border border-border-strong px-3.5 text-body",
  "placeholder:text-fg-muted transition-ui",
  "hover:border-fg-muted",
  "focus-visible:border-brand focus-visible:outline-2 focus-visible:outline-offset-0 focus-visible:outline-focus-ring",
  "aria-invalid:border-error aria-invalid:focus-visible:outline-error",
  "disabled:cursor-not-allowed disabled:opacity-50",
].join(" ");

export type InputProps = ComponentPropsWithoutRef<"input">;

/** Text input. Inside <FormField> it is labelled and described automatically. */
export function Input({ className, type = "text", ...props }: InputProps) {
  const wired = useFieldControlProps(props);
  return <input type={type} className={cn(controlBase, "min-h-11 py-2", className)} {...wired} />;
}
