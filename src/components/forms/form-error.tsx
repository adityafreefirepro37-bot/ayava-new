import { AlertCircle } from "lucide-react";
import type { ReactNode } from "react";
import { cn } from "@/lib/cn";

/**
 * Field- or form-level error text. The wrapper is always rendered (empty when
 * there is no error) so its live region exists before an error appears and
 * screen readers announce it.
 * Colour is never the only signal: an icon and text carry the meaning.
 */
export function FormError({
  id,
  children,
  className,
}: {
  id?: string;
  children?: ReactNode;
  className?: string;
}) {
  return (
    <div id={id} aria-live="polite" className={cn(className)}>
      {children ? (
        <p className="text-error flex items-start gap-1.5 text-caption font-medium">
          <AlertCircle aria-hidden="true" className="mt-px size-4 shrink-0" />
          <span>{children}</span>
        </p>
      ) : null}
    </div>
  );
}
