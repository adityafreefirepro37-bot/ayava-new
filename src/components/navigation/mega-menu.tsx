"use client";

import { NavigationMenu } from "radix-ui";
import Link from "next/link";
import type { ReactNode } from "react";
import { cn } from "@/lib/cn";
import type { NavGroup } from "./types";

export interface MegaMenuProps {
  groups: readonly NavGroup[];
  feature?: ReactNode;
  className?: string;
}

/**
 * Mega menu panel content: grouped links with descriptions and an optional
 * featured panel. Rendered inside DesktopNavigation's NavigationMenu.Content,
 * so arrow keys, Escape and focus return are handled by Radix.
 */
export function MegaMenu({ groups, feature, className }: MegaMenuProps) {
  return (
    <div
      className={cn(
        /* never taller than the space under the header; scrolls inside if it would be */
        "grid max-h-[calc(100dvh-var(--header-height)-6rem)] gap-8 overflow-y-auto p-6 lg:p-8",
        feature ? "xl:grid-cols-[1fr_16rem]" : "",
        className,
      )}
    >
      <div
        className={cn(
          "grid gap-x-8 gap-y-6",
          groups.length > 1 ? "md:grid-cols-2" : "",
          groups.length > 2 ? "lg:grid-cols-3" : "",
        )}
      >
        {groups.map((group) => (
          <div key={group.title} className="grid content-start gap-3">
            <p className="text-fg-muted text-micro font-semibold">{group.title}</p>
            <ul className="grid gap-1">
              {group.links.map((link) => (
                <li key={link.href}>
                  <NavigationMenu.Link asChild>
                    <Link
                      href={link.href}
                      className="hover:bg-hover focus-visible:bg-hover group/link -mx-3 flex gap-3 rounded-md px-3 py-2.5 transition-ui"
                    >
                      {link.icon ? (
                        <span aria-hidden="true" className="text-accent-text mt-0.5 [&_svg]:size-5">
                          {link.icon}
                        </span>
                      ) : null}
                      <span className="grid gap-0.5">
                        <span className="text-fg text-body-sm font-semibold">{link.label}</span>
                        {link.description ? (
                          <span className="text-fg-muted text-caption">{link.description}</span>
                        ) : null}
                      </span>
                    </Link>
                  </NavigationMenu.Link>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
      {feature ? <div className="max-xl:hidden">{feature}</div> : null}
    </div>
  );
}
