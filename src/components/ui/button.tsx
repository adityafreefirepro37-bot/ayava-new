import { cva, type VariantProps } from "class-variance-authority";
import { Slot } from "radix-ui";
import type { ComponentPropsWithoutRef, ReactNode } from "react";
import { cn } from "@/lib/cn";
import { Spinner } from "./spinner";

export const buttonVariants = cva(
  [
    "relative inline-flex shrink-0 items-center justify-center gap-2 whitespace-nowrap",
    "font-sans font-semibold select-none transition-ui",
    "disabled:pointer-events-none disabled:opacity-50",
    "aria-disabled:pointer-events-none aria-disabled:opacity-50",
    "[&_svg]:pointer-events-none [&_svg]:size-[1.15em] [&_svg]:shrink-0",
  ],
  {
    variants: {
      variant: {
        /* Gradient CTA, one per view. Midnight text on the bright gradient (≥5.4:1). */
        primary:
          "bg-gradient-cta text-fg-on-gradient shadow-sm hover:brightness-110 hover:glow-sm active:brightness-95",
        /* Solid secondary action */
        secondary:
          "bg-surface-elevated text-fg border border-border-strong hover:border-border-brand hover:bg-hover active:bg-pressed",
        /* Bordered, transparent: pairs with primary (e.g. "View our work") */
        outline:
          "text-fg border border-border-brand bg-transparent hover:bg-selected active:bg-pressed",
        /* Low emphasis: toolbars, dismiss, inline actions */
        ghost: "text-fg-secondary bg-transparent hover:bg-hover hover:text-fg active:bg-pressed",
        /* Looks like a link; keeps button semantics when it acts, link semantics with asChild */
        link: "text-accent-text h-auto! px-0! underline-offset-4 hover:underline",
      },
      size: {
        sm: "min-h-9 rounded-md px-3.5 text-body-sm",
        md: "min-h-11 rounded-md px-5 text-body-sm",
        lg: "min-h-12 rounded-lg px-6 text-body",
      },
      fullWidth: { true: "w-full" },
    },
    compoundVariants: [
      /* small buttons still get a 44px hit area on touch devices */
      { size: "sm", className: "pointer-coarse:min-h-11" },
    ],
    defaultVariants: { variant: "primary", size: "md" },
  },
);

export type ButtonVariantProps = VariantProps<typeof buttonVariants>;

export interface ButtonProps extends ComponentPropsWithoutRef<"button">, ButtonVariantProps {
  /** Render the child element (e.g. next/link <Link>) with button styles. */
  asChild?: boolean;
  /** Shows a spinner, sets aria-busy and blocks clicks. */
  loading?: boolean;
  leadingIcon?: ReactNode;
  trailingIcon?: ReactNode;
}

/**
 * Buttons perform actions; links navigate. For navigation use
 * `<Button asChild><Link href="…">…</Link></Button>` so the element stays an <a>.
 * Never render a button without a real action behind it.
 */
export function Button({
  variant,
  size,
  fullWidth,
  asChild = false,
  loading = false,
  leadingIcon,
  trailingIcon,
  disabled,
  className,
  children,
  type,
  ...props
}: ButtonProps) {
  const classes = cn(buttonVariants({ variant, size, fullWidth }), className);
  if (asChild) {
    return (
      <Slot.Root className={classes} {...props}>
        {children}
      </Slot.Root>
    );
  }
  return (
    <button
      type={type ?? "button"}
      className={classes}
      disabled={disabled || loading}
      aria-busy={loading || undefined}
      {...props}
    >
      {loading ? <Spinner aria-hidden="true" /> : leadingIcon}
      {children}
      {trailingIcon}
    </button>
  );
}

const iconSizes = {
  sm: "size-9 pointer-coarse:size-11 rounded-md",
  md: "size-11 rounded-md",
  lg: "size-12 rounded-lg",
} as const;

export interface IconButtonProps extends Omit<
  ComponentPropsWithoutRef<"button">,
  "aria-label" | "children"
> {
  /** Required: icon-only controls need an accessible name. */
  label: string;
  icon: ReactNode;
  variant?: "secondary" | "outline" | "ghost" | "primary";
  size?: keyof typeof iconSizes;
}

export function IconButton({
  label,
  icon,
  variant = "ghost",
  size = "md",
  className,
  type,
  ...props
}: IconButtonProps) {
  return (
    <button
      type={type ?? "button"}
      aria-label={label}
      title={label}
      className={cn(buttonVariants({ variant }), "px-0", iconSizes[size], className)}
      {...props}
    >
      <span aria-hidden="true" className="contents">
        {icon}
      </span>
    </button>
  );
}

export interface TextLinkProps extends ComponentPropsWithoutRef<"a"> {
  asChild?: boolean;
  /** Visually marks links that leave the site; adds a screen-reader hint. */
  external?: boolean;
}

/** Inline text link. Use with next/link via asChild for internal routes. */
export function TextLink({ asChild, external, className, children, ...props }: TextLinkProps) {
  const Component = asChild ? Slot.Root : "a";
  return (
    <Component
      className={cn(
        "text-accent-text decoration-border-brand rounded-xs font-medium underline underline-offset-4 transition-ui hover:decoration-current",
        className,
      )}
      {...(external && !asChild ? { target: "_blank", rel: "noopener noreferrer" } : {})}
      {...props}
    >
      {asChild ? (
        children
      ) : (
        <>
          {children}
          {external ? (
            <>
              {" "}
              <span className="sr-only">(opens in a new tab)</span>
            </>
          ) : null}
        </>
      )}
    </Component>
  );
}
