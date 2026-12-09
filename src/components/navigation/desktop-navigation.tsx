"use client";

import { ChevronDown } from "lucide-react";
import { NavigationMenu } from "radix-ui";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { cn } from "@/lib/cn";
import { MegaMenu } from "./mega-menu";
import type { NavItem } from "./types";

const triggerStyle =
  "text-fg-secondary hover:text-fg data-[state=open]:text-fg aria-[current=page]:text-fg relative inline-flex min-h-11 items-center gap-1 rounded-md px-2.5 text-body-sm font-medium transition-ui xl:px-3 2xl:px-3.5 3xl:text-body";

/**
 * Primary navigation from lg (1024px) up (Radix NavigationMenu): a <nav>
 * landmark, menu triggers with aria-expanded, arrow-key movement, Escape to
 * close. The current page link gets aria-current="page".
 */
export function DesktopNavigation({
  items,
  label = "Main",
  className,
}: {
  items: readonly NavItem[];
  label?: string;
  className?: string;
}) {
  const pathname = usePathname();
  return (
    <NavigationMenu.Root
      aria-label={label}
      className={cn("relative z-(--z-dropdown) max-lg:hidden", className)}
    >
      <NavigationMenu.List className="flex items-center gap-0.5 xl:gap-1">
        {items.map((item) =>
          item.type === "link" ? (
            <NavigationMenu.Item key={item.label}>
              <NavigationMenu.Link asChild active={pathname === item.href}>
                <Link
                  href={item.href}
                  aria-current={pathname === item.href ? "page" : undefined}
                  className={triggerStyle}
                >
                  {item.label}
                  {pathname === item.href ? (
                    /* current page marker (reference 01a) */
                    <span
                      aria-hidden="true"
                      className="bg-gradient-cta glow-sm absolute inset-x-2.5 -bottom-1 h-[3px] rounded-pill xl:inset-x-3 2xl:inset-x-3.5"
                    />
                  ) : null}
                </Link>
              </NavigationMenu.Link>
            </NavigationMenu.Item>
          ) : (
            <NavigationMenu.Item key={item.label}>
              <NavigationMenu.Trigger className={cn(triggerStyle, "group")}>
                {item.label}
                <ChevronDown
                  aria-hidden="true"
                  className="size-4 transition-transform duration-(--duration-fast) group-data-[state=open]:rotate-180"
                />
              </NavigationMenu.Trigger>
              <NavigationMenu.Content
                className={cn(
                  item.width === "narrow"
                    ? "w-[min(24rem,calc(100vw-2*var(--layout-gutter)))]"
                    : "w-[min(56rem,calc(100vw-2*var(--layout-gutter)))]",
                  "data-[motion^=from-]:animate-[ay-fade-in_var(--duration-fast)_var(--ease-standard)]",
                )}
              >
                <MegaMenu groups={item.groups} feature={item.feature} />
              </NavigationMenu.Content>
            </NavigationMenu.Item>
          ),
        )}
      </NavigationMenu.List>
      <div className="absolute top-full left-1/2 flex -translate-x-1/2 justify-center pt-3">
        <NavigationMenu.Viewport className="bg-surface-elevated border-border relative h-(--radix-navigation-menu-viewport-height) w-(--radix-navigation-menu-viewport-width) origin-top overflow-hidden rounded-panel border shadow-lg transition-[width,height] duration-(--duration-base) data-[state=open]:animate-[ay-pop-in_var(--duration-fast)_var(--ease-emphasized)]" />
      </div>
    </NavigationMenu.Root>
  );
}
