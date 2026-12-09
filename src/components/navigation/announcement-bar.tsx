"use client";

import { ArrowUpRight, Megaphone, X } from "lucide-react";
import Link from "next/link";
import { useState, type ReactNode } from "react";
import { cn } from "@/lib/cn";

export interface AnnouncementBarProps {
  /** The message. Only real, approved announcements and offers (no invented promotions). */
  children: ReactNode;
  /** Short label in a pill before the message, e.g. "What's New". */
  badge?: string;
  /** Rendered as a light pill button after the message. Only a route that exists. */
  link?: { label: string; href: string };
  dismissible?: boolean;
  className?: string;
}

/**
 * Bar above the navbar (reference 01a): emerald-to-navy gradient, an optional
 * badge, the message (wrap words in <Highlight> for gradient text), a light
 * pill action and a close button. Dismissal lasts for the page view.
 */
export function AnnouncementBar({
  children,
  badge,
  link,
  dismissible = true,
  className,
}: AnnouncementBarProps) {
  const [open, setOpen] = useState(true);
  if (!open) return null;
  return (
    <div
      role="region"
      aria-label="Announcement"
      className={cn(
        "bg-gradient-announcement border-divider relative overflow-hidden border-b text-caption",
        className,
      )}
    >
      <div
        aria-hidden="true"
        className="bg-gradient-brand absolute inset-x-0 top-0 h-px opacity-70"
      />
      <div className="mx-auto flex min-h-12 max-w-2xl flex-wrap items-center justify-center gap-x-5 gap-y-2 px-(--layout-gutter) py-2 pr-14 text-center md:min-h-14 md:flex-nowrap md:pr-16">
        {badge ? (
          <span className="text-fg inline-flex shrink-0 items-center gap-1.5 rounded-pill border border-current/40 px-3 py-1 font-semibold max-md:hidden">
            <Megaphone aria-hidden="true" className="size-4" />
            {badge}
          </span>
        ) : null}
        {badge ? <span aria-hidden="true" className="bg-fg/25 h-6 w-px max-md:hidden" /> : null}
        <p className="text-fg text-body-sm max-xl:text-caption">{children}</p>
        {link ? (
          <Link
            href={link.href}
            className="bg-fg text-bg hover:bg-fg/90 inline-flex min-h-8 shrink-0 items-center gap-1.5 rounded-[0.875rem] px-4 py-1.5 font-semibold transition-ui md:min-h-10 md:px-5 md:text-body-sm"
          >
            {link.label}
            <ArrowUpRight aria-hidden="true" className="size-4" />
          </Link>
        ) : null}
      </div>
      {dismissible ? (
        <button
          type="button"
          onClick={() => setOpen(false)}
          aria-label="Dismiss announcement"
          className="text-fg hover:bg-hover absolute top-1/2 right-2 inline-flex size-10 -translate-y-1/2 items-center justify-center rounded-md transition-ui md:right-4 pointer-coarse:size-11"
        >
          <X aria-hidden="true" className="size-5" />
        </button>
      ) : null}
    </div>
  );
}

/** Gradient emphasis for words inside an announcement (reference 01a). */
export function Highlight({ children }: { children: ReactNode }) {
  return <strong className="text-gradient font-semibold">{children}</strong>;
}
