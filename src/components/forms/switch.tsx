"use client";

import { Label as RadixLabel, Switch as RadixSwitch } from "radix-ui";
import { useId, type ComponentPropsWithoutRef, type ReactNode } from "react";
import { cn } from "@/lib/cn";

export interface SwitchProps extends ComponentPropsWithoutRef<typeof RadixSwitch.Root> {
  label: ReactNode;
  description?: ReactNode;
}

/** On/off setting that applies immediately (role="switch"). For form consent use Checkbox. */
export function Switch({ label, description, id, className, ...props }: SwitchProps) {
  const generated = useId();
  const controlId = id ?? generated;
  const descriptionId = description ? `${controlId}-description` : undefined;
  return (
    <div className={cn("flex min-h-11 items-center justify-between gap-4 py-2", className)}>
      <div className="grid gap-0.5">
        <RadixLabel.Root htmlFor={controlId} className="text-fg text-body-sm font-medium">
          {label}
        </RadixLabel.Root>
        {description ? (
          <p id={descriptionId} className="text-fg-muted text-caption">
            {description}
          </p>
        ) : null}
      </div>
      <RadixSwitch.Root
        id={controlId}
        aria-describedby={descriptionId}
        className="border-border-strong bg-surface data-[state=checked]:border-brand data-[state=checked]:bg-brand hover:border-fg-muted relative inline-flex h-7 w-12 shrink-0 items-center rounded-pill border transition-ui disabled:cursor-not-allowed disabled:opacity-50"
        {...props}
      >
        <RadixSwitch.Thumb className="bg-fg-secondary data-[state=checked]:bg-fg-on-brand block size-5 translate-x-0.5 rounded-pill shadow-sm transition-transform duration-(--duration-fast) data-[state=checked]:translate-x-[1.4rem]" />
      </RadixSwitch.Root>
    </div>
  );
}
