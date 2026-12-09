"use client";

import { ArrowUpRight } from "lucide-react";
import Link from "next/link";
import type { ReactNode } from "react";
import { cn } from "@/lib/cn";
import { useScrolled } from "@/hooks/use-scrolled";
import { Logo } from "@/components/brand/logo";
import { Button } from "@/components/ui/button";
import { DesktopNavigation } from "./desktop-navigation";
import { MobileNavigation } from "./mobile-navigation";
import type { NavAction, NavItem } from "./types";

export interface NavbarProps {
  items: readonly NavItem[];
  /** The single primary action. Only pass a route that exists. */
  action?: NavAction;
  homeHref?: string;
  /** Rendered above the bar (e.g. <AnnouncementBar>). */
  announcement?: ReactNode;
  /**
   * Working controls between the navigation and the action (e.g. site search).
   * Each one sets its own responsive visibility.
   */
  utilities?: ReactNode;
  /** `sticky` (default) stays at the top; `static` scrolls away (used in the showcase). */
  position?: "sticky" | "static";
  className?: string;
}

const divider = "bg-divider h-9 w-px shrink-0 max-xl:hidden";

/**
 * Site header (reference 01a): a floating, rounded bar with a glowing edge,
 * holding the logo lockup, the primary navigation, utilities and one CTA. The
 * bar is transparent at the top of the page and turns solid once it scrolls.
 * Desktop navigation from 1024px; a drawer below that.
 */
export function Navbar({
  items,
  action,
  homeHref = "/",
  announcement,
  utilities,
  position = "sticky",
  className,
}: NavbarProps) {
  const scrolled = useScrolled();
  const solid = scrolled || position === "static";
  return (
    <header
      className={cn(position === "sticky" && "sticky top-0", "z-(--z-sticky) w-full", className)}
    >
      {announcement}
      <div className="px-(--layout-gutter) pt-2 lg:pt-3">
        <div
          data-header-bar
          data-solid={solid ? "true" : "false"}
          className={cn(
            "border-border-brand relative mx-auto max-w-2xl rounded-[1.75rem] border transition-ui",
            solid
              ? "bg-bg/90 shadow-lg backdrop-blur-md"
              : "bg-transparent shadow-[inset_0_0_32px_-12px_var(--brand-secondary)]",
          )}
        >
          {/* the bright seam along the bottom edge (reference 01a) */}
          <span
            aria-hidden="true"
            className="bg-gradient-brand pointer-events-none absolute inset-x-[18%] -bottom-px h-px opacity-90 blur-[0.5px]"
          />
          <span
            aria-hidden="true"
            className="bg-gradient-brand pointer-events-none absolute inset-x-[30%] -bottom-1 h-2 opacity-40 blur-md"
          />
          <div className="flex h-(--header-height) items-center justify-between gap-2 px-4 xl:gap-4 xl:px-6 2xl:px-7">
            <Link
              href={homeHref}
              aria-label="Ayava Creatives home"
              className="-m-1 shrink-0 rounded-md p-1"
            >
              {/* one size per range: 44px from xl, 36px from xs, the wordmark alone below 375px */}
              <Logo variant="lockup" height={44} alt="" className="max-xl:hidden" />
              <Logo variant="lockup" height={36} alt="" className="max-xs:hidden xl:hidden" />
              <Logo variant="wordmark" height={30} alt="" className="xs:hidden" />
            </Link>
            <span aria-hidden="true" className={divider} />
            <DesktopNavigation items={items} className="lg:mx-auto" />
            <span aria-hidden="true" className={divider} />
            <div className="flex items-center gap-1.5 xl:gap-3">
              {utilities}
              {action ? (
                <Button
                  asChild
                  size="md"
                  className="rounded-[1rem] max-md:hidden xl:min-h-12 2xl:px-6 2xl:text-body"
                >
                  <Link href={action.href}>
                    {action.label}
                    <ArrowUpRight aria-hidden="true" />
                  </Link>
                </Button>
              ) : null}
              <MobileNavigation
                items={items}
                action={action}
                brand={<Logo variant="wordmark" height={28} alt="Ayava Creatives" />}
              />
            </div>
          </div>
        </div>
      </div>
    </header>
  );
}
