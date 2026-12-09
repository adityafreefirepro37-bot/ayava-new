"use client";

import { Label as RadixLabel, RadioGroup as RadixRadioGroup } from "radix-ui";
import { useId, type ComponentPropsWithoutRef, type ReactNode } from "react";
import { cn } from "@/lib/cn";
import { choiceBox } from "./checkbox";

export interface RadioOption {
  value: string;
  label: ReactNode;
  description?: ReactNode;
  disabled?: boolean;
}

export interface RadioGroupProps extends Omit<
  ComponentPropsWithoutRef<typeof RadixRadioGroup.Root>,
  "children"
> {
  /** Group legend. Rendered visibly; the group is labelled by it. */
  legend: ReactNode;
  options: readonly RadioOption[];
  error?: ReactNode;
}

/** Radio group (Radix): one tab stop, arrow keys move and select. */
export function RadioGroup({
  legend,
  options,
  error,
  className,
  orientation = "vertical",
  ...props
}: RadioGroupProps) {
  const id = useId();
  const legendId = `${id}-legend`;
  const errorId = `${id}-error`;
  return (
    <div className={cn("flex flex-col gap-2", className)}>
      <p id={legendId} className="text-fg text-body-sm font-medium">
        {legend}
      </p>
      <RadixRadioGroup.Root
        aria-labelledby={legendId}
        aria-describedby={error ? errorId : undefined}
        aria-invalid={error ? true : undefined}
        orientation={orientation}
        className={cn(
          "flex gap-x-6",
          orientation === "vertical" ? "flex-col" : "flex-row flex-wrap",
        )}
        {...props}
      >
        {options.map((option) => {
          const itemId = `${id}-${option.value}`;
          return (
            <div key={option.value} className="flex min-h-11 items-start gap-3 py-2.5">
              <RadixRadioGroup.Item
                id={itemId}
                value={option.value}
                disabled={option.disabled}
                className={cn(choiceBox, "-mt-px rounded-pill data-[state=checked]:border-brand")}
              >
                <RadixRadioGroup.Indicator className="bg-brand block size-3 rounded-pill" />
              </RadixRadioGroup.Item>
              <div className="grid gap-0.5">
                <RadixLabel.Root
                  htmlFor={itemId}
                  className="text-fg text-body-sm leading-snug font-medium peer-disabled:opacity-50"
                >
                  {option.label}
                </RadixLabel.Root>
                {option.description ? (
                  <p className="text-fg-muted text-caption">{option.description}</p>
                ) : null}
              </div>
            </div>
          );
        })}
      </RadixRadioGroup.Root>
      {error ? (
        <p id={errorId} className="text-error text-caption font-medium">
          {error}
        </p>
      ) : null}
    </div>
  );
}
