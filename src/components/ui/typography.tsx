import { Slot } from "radix-ui";
import type { ComponentPropsWithoutRef, ElementType, ReactNode } from "react";
import { cn } from "@/lib/cn";

/*
 * Typography components separate the visual size from the semantic level, so
 * the heading outline stays correct (one h1 per page, no skipped levels) while
 * the design can pick any size. Sora for display and headings, Inter for text.
 * Sentence case everywhere; only <Eyebrow> is uppercase, and it stays short.
 */

type HeadingLevel = "h1" | "h2" | "h3" | "h4" | "h5" | "h6";
/** Heading styles on non-heading elements, for display text that is not part of the outline. */
type HeadingTag = HeadingLevel | "p" | "span" | "div";

const displaySizes = {
  "2xl": "text-display-2xl",
  xl: "text-display-xl",
  lg: "text-display-lg",
} as const;

export interface DisplayProps extends ComponentPropsWithoutRef<"h1"> {
  as?: HeadingTag;
  size?: keyof typeof displaySizes;
}

/** Hero-scale headline. Usually the page's single h1. */
export function Display({ as: Tag = "h1", size = "xl", className, ...props }: DisplayProps) {
  return (
    <Tag
      className={cn("font-display text-fg font-semibold", displaySizes[size], className)}
      {...props}
    />
  );
}

const headingSizes = {
  xl: "text-heading-xl font-semibold",
  lg: "text-heading-lg font-semibold",
  md: "text-heading-md font-semibold",
  sm: "text-heading-sm font-semibold",
} as const;

const defaultSizeFor: Record<HeadingTag, keyof typeof headingSizes> = {
  h1: "xl",
  h2: "xl",
  h3: "md",
  h4: "sm",
  h5: "sm",
  h6: "sm",
  p: "md",
  span: "md",
  div: "md",
};

export interface HeadingProps extends ComponentPropsWithoutRef<"h2"> {
  /** Semantic level. Required so the outline is always a deliberate choice (use "p" for styling only). */
  as: HeadingTag;
  size?: keyof typeof headingSizes;
}

export function Heading({ as: Tag, size, className, ...props }: HeadingProps) {
  return (
    <Tag
      className={cn("font-display text-fg", headingSizes[size ?? defaultSizeFor[Tag]], className)}
      {...props}
    />
  );
}

const paragraphSizes = {
  lg: "text-body-lg",
  md: "text-body",
  sm: "text-body-sm",
} as const;

const paragraphTones = {
  default: "text-fg",
  secondary: "text-fg-secondary",
  muted: "text-fg-muted",
} as const;

export interface ParagraphProps extends ComponentPropsWithoutRef<"p"> {
  size?: keyof typeof paragraphSizes;
  tone?: keyof typeof paragraphTones;
  /** Limit line length for readability. Default: `measure` (62ch). */
  measure?: "narrow" | "default" | "wide" | "none";
  asChild?: boolean;
}

export function Paragraph({
  size = "md",
  tone = "secondary",
  measure = "default",
  asChild,
  className,
  ...props
}: ParagraphProps) {
  const Component = asChild ? Slot.Root : "p";
  return (
    <Component
      className={cn(
        "font-sans",
        paragraphSizes[size],
        paragraphTones[tone],
        measure === "narrow" && "measure-narrow",
        measure === "default" && "measure",
        measure === "wide" && "measure-wide",
        className,
      )}
      {...props}
    />
  );
}

export interface EyebrowProps extends ComponentPropsWithoutRef<"p"> {
  /** Decorative leading rule, as in the section references. */
  withRule?: boolean;
}

/**
 * Short uppercase label above a heading (2–4 words). The only uppercase text
 * style in the system. Rendered as <p>: it is not part of the heading outline.
 */
export function Eyebrow({ withRule = false, className, children, ...props }: EyebrowProps) {
  return (
    <p
      className={cn(
        "text-accent-text tracking-eyebrow inline-flex items-center gap-3 text-micro font-semibold uppercase",
        className,
      )}
      {...props}
    >
      {withRule ? <span aria-hidden="true" className="bg-gradient-brand h-px w-8" /> : null}
      {children}
    </p>
  );
}

export interface CaptionProps extends ComponentPropsWithoutRef<"p"> {
  as?: ElementType;
}

export function Caption({ as: Tag = "p", className, ...props }: CaptionProps) {
  return <Tag className={cn("text-fg-muted text-caption", className)} {...props} />;
}

export interface TextLabelProps extends ComponentPropsWithoutRef<"span"> {
  children: ReactNode;
}

/**
 * Small UI label text (metadata, table headers, chips). For form fields use
 * <Label> from components/forms, which is wired to its control.
 */
export function TextLabel({ className, ...props }: TextLabelProps) {
  return (
    <span className={cn("text-fg-secondary text-body-sm font-medium", className)} {...props} />
  );
}
