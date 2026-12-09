"use client";

import { Label as RadixLabel } from "radix-ui";
import {
  createContext,
  useContext,
  useId,
  type ComponentPropsWithoutRef,
  type ReactNode,
} from "react";
import { cn } from "@/lib/cn";
import { FormError } from "./form-error";

interface FormFieldContextValue {
  controlId: string;
  hintId: string;
  errorId: string;
  invalid: boolean;
  required: boolean;
  describedBy: string | undefined;
}

const FormFieldContext = createContext<FormFieldContextValue | null>(null);

/**
 * Controls call this to pick up id, aria-describedby, aria-invalid and
 * required from the surrounding <FormField>. Returns null outside a field.
 */
export function useFormField() {
  return useContext(FormFieldContext);
}

interface ControlAriaProps {
  id?: string;
  "aria-describedby"?: string;
  "aria-invalid"?: boolean | "true" | "false" | "grammar" | "spelling";
  required?: boolean;
}

/** Returns the control's props with FormField wiring merged in (explicit props win). */
export function useFieldControlProps<P extends ControlAriaProps>(props: P): P {
  const field = useFormField();
  if (!field) return props;
  const describedBy = [props["aria-describedby"], field.describedBy].filter(Boolean).join(" ");
  return {
    ...props,
    id: props.id ?? field.controlId,
    "aria-describedby": describedBy || undefined,
    "aria-invalid": props["aria-invalid"] ?? (field.invalid || undefined),
    required: props.required ?? (field.required || undefined),
  };
}

export function Label({
  className,
  required,
  children,
  ...props
}: ComponentPropsWithoutRef<typeof RadixLabel.Root> & { required?: boolean }) {
  return (
    <RadixLabel.Root className={cn("text-fg text-body-sm font-medium", className)} {...props}>
      {children}
      {required ? (
        <span className="text-fg-muted font-normal">
          {" "}
          <span aria-hidden="true">*</span>
          <span className="sr-only">(required)</span>
        </span>
      ) : null}
    </RadixLabel.Root>
  );
}

export interface FormFieldProps {
  label: ReactNode;
  children: ReactNode;
  hint?: ReactNode;
  /** Error message. When set, the control is marked aria-invalid and the message is announced. */
  error?: ReactNode;
  required?: boolean;
  /** Override the generated control id. */
  id?: string;
  className?: string;
}

/**
 * Wires label, hint and error to the control inside it: the label's htmlFor,
 * the control's id, aria-describedby (hint + error) and aria-invalid.
 */
export function FormField({
  label,
  children,
  hint,
  error,
  required = false,
  id,
  className,
}: FormFieldProps) {
  const generated = useId();
  const controlId = id ?? `${generated}-control`;
  const hintId = `${controlId}-hint`;
  const errorId = `${controlId}-error`;
  const invalid = Boolean(error);
  const describedBy =
    [hint ? hintId : null, invalid ? errorId : null].filter(Boolean).join(" ") || undefined;

  return (
    <FormFieldContext.Provider
      value={{ controlId, hintId, errorId, invalid, required, describedBy }}
    >
      <div className={cn("flex flex-col gap-2", className)}>
        <Label htmlFor={controlId} required={required}>
          {label}
        </Label>
        {children}
        {hint ? (
          <p id={hintId} className="text-fg-muted text-caption">
            {hint}
          </p>
        ) : null}
        <FormError id={errorId}>{error}</FormError>
      </div>
    </FormFieldContext.Provider>
  );
}
