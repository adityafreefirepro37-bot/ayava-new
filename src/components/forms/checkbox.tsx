"use client";

import { Check, Minus } from "lucide-react";
import { Checkbox as RadixCheckbox, Label as RadixLabel } from "radix-ui";
import { useId, type ComponentPropsWithoutRef, type ReactNode } from "react";
import { cn } from "@/lib/cn";

export const choiceBox =
  "border-border-strong bg-surface peer inline-flex size-6 shrink-0 items-center justify-center border transition-ui hover:border-fg-muted disabled:cursor-not-allowed disabled:opacity-50 aria-invalid:border-error";

export interface CheckboxProps extends ComponentPropsWithoutRef<typeof RadixCheckbox.Root> {
  /** Visible label. The whole row (≥44px tall) is clickable. */
  label: ReactNode;
  description?: ReactNode;
}

export function Checkbox({ label, description, id, className, ...props }: CheckboxProps) {
  const generated = useId();
  const controlId = id ?? generated;
  const descriptionId = description ? `${controlId}-description` : undefined;
  return (
    <div className={cn("flex min-h-11 items-start gap-3 py-2.5", className)}>
      <RadixCheckbox.Root
        id={controlId}
        aria-describedby={descriptionId}
        className={cn(
          choiceBox,
          "-mt-px rounded-xs data-[state=checked]:border-brand data-[state=checked]:bg-brand data-[state=indeterminate]:border-brand data-[state=indeterminate]:bg-brand text-fg-on-brand",
        )}
        {...props}
      >
        <RadixCheckbox.Indicator className="group">
          <Check
            aria-hidden="true"
            className="size-3.5 group-data-[state=indeterminate]:hidden"
            strokeWidth={3}
          />
          <Minus
            aria-hidden="true"
            className="hidden size-3.5 group-data-[state=indeterminate]:block"
            strokeWidth={3}
          />
        </RadixCheckbox.Indicator>
      </RadixCheckbox.Root>
      <div className="grid gap-0.5">
        <RadixLabel.Root
          htmlFor={controlId}
          className="text-fg text-body-sm leading-snug font-medium peer-disabled:opacity-50"
        >
          {label}
        </RadixLabel.Root>
        {description ? (
          <p id={descriptionId} className="text-fg-muted text-caption">
            {description}
          </p>
        ) : null}
      </div>
    </div>
  );
}
