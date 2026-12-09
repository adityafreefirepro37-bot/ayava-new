import { brand } from "./company";
import { industries, industryHref } from "./industries";
import { serviceHref, services } from "./services";

/*
 * Site search index (header search, reference 01a). Built from the same typed
 * content the pages render, so it never lists anything that does not exist.
 * Every href is a built route, a planned page or a homepage anchor.
 */

export type SearchGroup = "Services" | "Industries" | "On this site";

export interface SearchEntry {
  title: string;
  description: string;
  href: string;
  group: SearchGroup;
}

const sitePages: readonly SearchEntry[] = [
  { title: "Home", description: brand.summary, href: "/" },
  {
    title: "Growth systems",
    description: "All fifteen services, filtered by category.",
    href: "/#services",
  },
  { title: "Featured work", description: "Case studies, published with approval.", href: "/#work" },
  { title: "Industries", description: "The industries we work with.", href: "/#industries" },
  {
    title: "Why Ayava",
    description: "Strategy, creative, technology and AI under one roof.",
    href: "/#why-ayava",
  },
  {
    title: "Our process",
    description: "Audit, architect, build, measure, scale.",
    href: "/#process",
  },
  {
    title: "AI and technology",
    description: "Where AI and automation help, with people in charge.",
    href: "/#ai",
  },
  {
    title: "What we measure",
    description:
      "Reach, engagement, qualified leads, conversion rate, CAC, ROAS, organic visibility.",
    href: "/#performance",
  },
  {
    title: "Insights",
    description: "Marketing, technology, business and AI.",
    href: "/#insights",
  },
  { title: "About", description: "Who we are and how we work.", href: "/about" },
  { title: "Work", description: "Our published projects.", href: "/work" },
  { title: "Resources", description: "Guides and articles.", href: "/resources" },
  { title: "Contact", description: "Start a project with us.", href: "/contact" },
  {
    title: "Book a strategy call",
    description: "Booking a consultation.",
    href: "/contact#consultation",
  },
  { title: "Privacy", description: "How this site handles data.", href: "/privacy" },
  { title: "Terms", description: "Terms of use.", href: "/terms" },
].map((page) => ({ ...page, group: "On this site" as const }));

export const searchIndex: readonly SearchEntry[] = [
  ...services.map((service) => ({
    title: service.name,
    description: service.summary,
    href: serviceHref(service.slug),
    group: "Services" as const,
  })),
  ...industries.map((industry) => ({
    title: industry.name,
    description: industry.summary,
    href: industryHref(industry.slug),
    group: "Industries" as const,
  })),
  ...sitePages,
];

const normalise = (text: string) =>
  text
    .toLowerCase()
    .normalize("NFKD")
    .replace(/[^\p{L}\p{N}\s]/gu, " ");

/**
 * Every word of the query must appear in the title or description. Title
 * matches rank first, then entries whose title starts with the first word.
 */
export function searchSite(query: string, index: readonly SearchEntry[] = searchIndex) {
  const words = normalise(query).split(/\s+/).filter(Boolean);
  if (words.length === 0) return [];
  const scored = index.flatMap((entry) => {
    const title = normalise(entry.title);
    const haystack = `${title} ${normalise(entry.description)}`;
    if (!words.every((word) => haystack.includes(word))) return [];
    const score =
      (words.every((word) => title.includes(word)) ? 2 : 0) +
      (title.startsWith(words[0] ?? "") ? 1 : 0);
    return [{ entry, score }];
  });
  return scored.sort((a, b) => b.score - a.score).map(({ entry }) => entry);
}
