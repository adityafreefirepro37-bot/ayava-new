"use client";

import type { ComponentPropsWithoutRef } from "react";
import { cn } from "@/lib/cn";
import { useFieldControlProps } from "./form-field";
import { controlBase } from "./input";

export type TextareaProps = ComponentPropsWithoutRef<"textarea">;

export function Textarea({ className, rows = 4, ...props }: TextareaProps) {
  const wired = useFieldControlProps(props);
  return (
    <textarea
      rows={rows}
      className={cn(controlBase, "min-h-28 resize-y py-3 leading-relaxed", className)}
      {...wired}
    />
  );
}
