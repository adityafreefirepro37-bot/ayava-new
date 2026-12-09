"use client";

import { Menu } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState, type ReactNode } from "react";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { Button } from "@/components/ui/button";
import { Drawer, DrawerContent, DrawerTrigger } from "@/components/ui/drawer";
import type { NavAction, NavItem } from "./types";

export interface MobileNavigationProps {
  items: readonly NavItem[];
  action?: NavAction;
  /** Shown in the drawer header (usually the Logo). */
  brand?: ReactNode;
  label?: string;
}

const linkStyle =
  "text-fg hover:bg-hover aria-[current=page]:text-accent-text -mx-3 flex min-h-12 items-center rounded-md px-3 text-body font-semibold transition-ui";

/**
 * Navigation below 1024px: a menu button opens a full-height drawer (focus
 * trapped, Escape closes, focus returns to the button). Menus become
 * accordions. The drawer closes on route change.
 */
export function MobileNavigation({ items, action, brand, label = "Main" }: MobileNavigationProps) {
  const [open, setOpen] = useState(false);
  const pathname = usePathname();
  const [lastPath, setLastPath] = useState(pathname);
  if (lastPath !== pathname) {
    setLastPath(pathname);
    setOpen(false);
  }

  useEffect(() => {
    if (!open) return;
    const mq = window.matchMedia("(min-width: 64rem)");
    const close = () => mq.matches && setOpen(false);
    mq.addEventListener("change", close);
    return () => mq.removeEventListener("change", close);
  }, [open]);

  return (
    <Drawer open={open} onOpenChange={setOpen}>
      <DrawerTrigger asChild>
        <button
          type="button"
          aria-label="Open menu"
          className="text-fg hover:bg-hover inline-flex size-11 items-center justify-center rounded-md transition-ui lg:hidden"
        >
          <Menu aria-hidden="true" className="size-6" />
        </button>
      </DrawerTrigger>
      <DrawerContent
        title="Menu"
        side="right"
        headerStart={brand}
        footer={
          action ? (
            <Button asChild fullWidth size="lg">
              <Link href={action.href}>{action.label}</Link>
            </Button>
          ) : undefined
        }
      >
        <nav aria-label={label}>
          <ul className="grid gap-1">
            {items.map((item) =>
              item.type === "link" ? (
                <li key={item.label}>
                  <Link
                    href={item.href}
                    aria-current={pathname === item.href ? "page" : undefined}
                    className={linkStyle}
                  >
                    {item.label}
                  </Link>
                </li>
              ) : (
                <li key={item.label}>
                  <Accordion type="single" collapsible>
                    <AccordionItem value={item.label} className="border-0">
                      <AccordionTrigger headingLevel="h2" className="min-h-12 py-0 text-body">
                        {item.label}
                      </AccordionTrigger>
                      <AccordionContent className="pb-3">
                        {item.groups.map((group) => (
                          <div key={group.title} className="mb-3 grid gap-1">
                            <p className="text-fg-muted text-micro font-semibold">{group.title}</p>
                            <ul>
                              {group.links.map((link) => (
                                <li key={link.href}>
                                  <Link
                                    href={link.href}
                                    aria-current={pathname === link.href ? "page" : undefined}
                                    className="text-fg-secondary hover:text-fg aria-[current=page]:text-accent-text flex min-h-11 items-center text-body-sm"
                                  >
                                    {link.label}
                                  </Link>
                                </li>
                              ))}
                            </ul>
                          </div>
                        ))}
                      </AccordionContent>
                    </AccordionItem>
                  </Accordion>
                </li>
              ),
            )}
          </ul>
        </nav>
      </DrawerContent>
    </Drawer>
  );
}
