import type { ReactNode } from "react";

export interface NavLink {
  label: string;
  href: string;
  /** One-line description shown in mega menus. */
  description?: string;
  icon?: ReactNode;
}

export interface NavGroup {
  title: string;
  links: readonly NavLink[];
}

export type NavItem =
  | { type: "link"; label: string; href: string }
  | {
      type: "menu";
      label: string;
      groups: readonly NavGroup[];
      /** Optional promotional panel in the mega menu (real content only). */
      feature?: ReactNode;
      /** Panel width: `wide` (default) for mega menus, `narrow` for a short list. */
      width?: "wide" | "narrow";
    };

export interface NavAction {
  label: string;
  href: string;
}
