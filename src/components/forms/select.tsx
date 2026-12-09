"use client";

import { Check, ChevronDown } from "lucide-react";
import { Select as RadixSelect } from "radix-ui";
import type { ComponentPropsWithoutRef } from "react";
import { cn } from "@/lib/cn";
import { floatingPanel } from "@/components/ui/dropdown";
import { useFormField } from "./form-field";
import { controlBase } from "./input";

export interface SelectOption {
  value: string;
  label: string;
  disabled?: boolean;
}

export interface SelectProps extends Omit<
  ComponentPropsWithoutRef<typeof RadixSelect.Root>,
  "children"
> {
  options: readonly SelectOption[];
  placeholder?: string;
  id?: string;
  className?: string;
  "aria-label"?: string;
}

/**
 * Single-value select (Radix Select): labelled by its FormField, keyboard and
 * typeahead navigation, and a hidden native <select> for form submission.
 */
export function Select({
  options,
  placeholder = "Select an option",
  id,
  className,
  required,
  "aria-label": ariaLabel,
  ...props
}: SelectProps) {
  const field = useFormField();
  return (
    <RadixSelect.Root required={required ?? field?.required} {...props}>
      <RadixSelect.Trigger
        id={id ?? field?.controlId}
        aria-label={ariaLabel}
        aria-describedby={field?.describedBy}
        aria-invalid={field?.invalid || undefined}
        className={cn(
          controlBase,
          "data-placeholder:text-fg-muted flex min-h-11 items-center justify-between gap-2 py-2 text-left",
          className,
        )}
      >
        <RadixSelect.Value placeholder={placeholder} />
        <RadixSelect.Icon>
          <ChevronDown aria-hidden="true" className="text-fg-muted size-4" />
        </RadixSelect.Icon>
      </RadixSelect.Trigger>
      <RadixSelect.Portal>
        <RadixSelect.Content
          position="popper"
          sideOffset={6}
          collisionPadding={12}
          className={cn(
            floatingPanel,
            "max-h-(--radix-select-content-available-height) min-w-(--radix-select-trigger-width)",
          )}
        >
          <RadixSelect.Viewport>
            {options.map((option) => (
              <RadixSelect.Item
                key={option.value}
                value={option.value}
                disabled={option.disabled}
                className="text-fg-secondary data-highlighted:bg-hover data-highlighted:text-fg relative flex min-h-10 cursor-default items-center rounded-md py-2 pr-3 pl-9 text-body-sm outline-none select-none data-disabled:opacity-50"
              >
                <span className="absolute left-3 inline-flex size-4 items-center justify-center">
                  <RadixSelect.ItemIndicator>
                    <Check aria-hidden="true" className="text-accent-text size-4" />
                  </RadixSelect.ItemIndicator>
                </span>
                <RadixSelect.ItemText>{option.label}</RadixSelect.ItemText>
              </RadixSelect.Item>
            ))}
          </RadixSelect.Viewport>
        </RadixSelect.Content>
      </RadixSelect.Portal>
    </RadixSelect.Root>
  );
}
