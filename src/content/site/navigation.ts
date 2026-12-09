import { industries, industryHref } from "./industries";
import { serviceCategories, serviceHref, servicesIn } from "./services";
import type { Link, LinkGroup } from "./types";

/*
 * Site navigation. Every href is a route that exists (built or a planned page),
 * or an anchor on the homepage. Never "#" alone.
 */

export const primaryAction: Link = { label: "Start a Project", href: "/contact" };
export const secondaryAction: Link = {
  label: "Book a Consultation",
  href: "/contact#consultation",
};
/* The header's CTA (reference 01a). Booking is NOT_CONFIGURED, which the contact page says. */
export const headerAction: Link = { label: "Book a Strategy Call", href: "/contact#consultation" };

export const serviceMenuGroups: readonly LinkGroup[] = serviceCategories.map((category) => ({
  title: category.label,
  links: servicesIn(category.id).map((service) => ({
    label: service.name,
    href: serviceHref(service.slug),
  })),
}));

const half = Math.ceil(industries.length / 2);
export const industryMenuGroups: readonly LinkGroup[] = [
  {
    title: "Industries",
    links: industries
      .slice(0, half)
      .map((industry) => ({ label: industry.name, href: industryHref(industry.slug) })),
  },
  {
    title: "More industries",
    links: industries
      .slice(half)
      .map((industry) => ({ label: industry.name, href: industryHref(industry.slug) })),
  },
];

export const homeLink: Link = { label: "Home", href: "/" };

export const primaryLinks: readonly Link[] = [
  { label: "Work", href: "/work" },
  { label: "About", href: "/about" },
];

/* Resources menu: real homepage sections plus the resources page (a planned page). */
export const resourceMenuGroups: readonly LinkGroup[] = [
  {
    title: "Resources",
    links: [
      {
        label: "Insights",
        href: "/#insights",
        description: "Topics we write about: marketing, technology, business and AI.",
      },
      {
        label: "Our process",
        href: "/#process",
        description: "Audit, architect, build, measure, scale.",
      },
      {
        label: "AI and technology",
        href: "/#ai",
        description: "Where AI and automation help, and how people stay in charge.",
      },
      {
        label: "What we measure",
        href: "/#performance",
        description: "The measurement areas we plan, track and report on.",
      },
      {
        label: "All resources",
        href: "/resources",
        description: "Guides and articles, as they are published.",
      },
    ],
  },
];

/* Footer links live in footer.ts. */

/* In-page sections of the homepage, used by anchors in menus and CTAs. */
export const homeAnchors = {
  services: "/#services",
  work: "/#work",
  industries: "/#industries",
  process: "/#process",
} as const;
