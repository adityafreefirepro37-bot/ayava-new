import Link from "next/link";
import type { ComponentPropsWithoutRef, ReactNode } from "react";
import { cn } from "@/lib/cn";

/*
 * BaseCard: the shared shell for every card. When `href` is set the whole
 * card is one link (a stretched ::after on the title link), so there is one
 * tab stop and one accessible name; nested controls stay above it with
 * `relative z-10`.
 */

export const cardShell = [
  "group/card relative isolate flex h-full flex-col overflow-hidden rounded-panel border border-border bg-surface",
  "transition-ui motion-safe:duration-(--duration-base)",
].join(" ");

export const cardInteractive = [
  "hover:border-border-brand hover:glow-sm motion-safe:hover:-translate-y-1",
  "has-[a:focus-visible]:border-border-brand has-[a:focus-visible]:glow-sm",
].join(" ");

export interface BaseCardProps extends ComponentPropsWithoutRef<"article"> {
  /** Makes the whole card a link to this URL. */
  interactive?: boolean;
}

export function BaseCard({ interactive = false, className, ...props }: BaseCardProps) {
  return (
    <article className={cn(cardShell, interactive && cardInteractive, className)} {...props} />
  );
}

export interface CardLinkProps {
  href: string;
  children: ReactNode;
  className?: string;
}

/**
 * Title link that stretches over the whole card. Internal routes use
 * next/link; absolute URLs open as normal external links.
 */
export function CardLink({ href, children, className }: CardLinkProps) {
  const stretched =
    "outline-none after:absolute after:inset-0 after:z-0 after:rounded-panel after:content-[''] focus-visible:after:outline-2 focus-visible:after:outline-offset-2 focus-visible:after:outline-focus-ring";
  const isExternal = /^https?:\/\//.test(href);
  if (isExternal) {
    return (
      <a href={href} rel="noopener noreferrer" target="_blank" className={cn(stretched, className)}>
        {children} <span className="sr-only">(opens in a new tab)</span>
      </a>
    );
  }
  return (
    <Link href={href} className={cn(stretched, className)}>
      {children}
    </Link>
  );
}

/** Neutral media frame. Shows a labelled placeholder until a real image is supplied. */
export function CardMedia({
  children,
  ratio = "video",
  placeholderLabel = "Image pending",
  className,
}: {
  children?: ReactNode;
  ratio?: "video" | "square" | "portrait" | "wide";
  placeholderLabel?: string;
  className?: string;
}) {
  const ratios = {
    video: "aspect-video",
    square: "aspect-square",
    portrait: "aspect-[4/5]",
    wide: "aspect-[21/9]",
  } as const;
  return (
    <div className={cn("bg-bg-secondary relative overflow-hidden", ratios[ratio], className)}>
      {children ?? (
        <div className="border-border text-fg-muted absolute inset-3 flex items-center justify-center rounded-lg border border-dashed text-caption">
          {placeholderLabel}
        </div>
      )}
    </div>
  );
}
