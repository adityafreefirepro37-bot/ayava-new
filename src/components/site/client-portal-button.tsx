"use client";

import { ArrowRight, UserRound } from "lucide-react";
import Link from "next/link";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";
import { StatusIndicator } from "@/components/ui/status-indicator";

/**
 * "Client Portal" (reference 01a). The portal is a later phase and its route is
 * reserved, so the button opens an honest notice instead of linking to a page
 * that does not exist.
 */
export function ClientPortalButton() {
  return (
    <Popover>
      <PopoverTrigger asChild>
        <button
          type="button"
          className="border-border-brand text-fg hover:bg-selected data-[state=open]:bg-selected inline-flex min-h-11 shrink-0 items-center gap-2 rounded-[1rem] whitespace-nowrap border px-3 text-body-sm font-semibold transition-ui max-xl:hidden 2xl:px-5 2xl:text-body"
        >
          <UserRound aria-hidden="true" className="size-5 shrink-0" />
          <span className="max-2xl:sr-only">Client Portal</span>
        </button>
      </PopoverTrigger>
      <PopoverContent align="end" className="grid w-80 gap-3">
        <StatusIndicator status="not-configured" label="Not available yet" />
        <p className="font-display text-fg text-heading-sm font-semibold">Client portal</p>
        <p className="text-fg-secondary text-body-sm">
          A secure portal for clients is planned for a later phase. Until it opens, please contact
          the team directly.
        </p>
        <Link
          href="/contact"
          className="text-accent-text inline-flex min-h-11 items-center gap-1.5 self-start rounded-xs text-body-sm font-semibold underline-offset-4 hover:underline"
        >
          Contact us
          <ArrowRight aria-hidden="true" className="size-4" />
        </Link>
      </PopoverContent>
    </Popover>
  );
}
