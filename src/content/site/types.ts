/**
 * Content types for the public site.
 *
 * These mirror what the CMS (roadmap Phase 03) will store, so the CMS can
 * replace the static modules in this folder without changing any section
 * component. Everything here is plain, serialisable data: icons are named by
 * key (see components/site/icon.tsx), never passed as React elements.
 */

import type { ImageRef, Verification, VerifiedMetric } from "@/types/content";

/** Icon keys. The registry in components/site/icon.tsx maps each to a lucide icon. */
export type IconName =
  | "share"
  | "meta"
  | "search-ads"
  | "seo"
  | "code"
  | "palette"
  | "content"
  | "influencer"
  | "mail"
  | "app"
  | "video"
  | "reputation"
  | "commerce"
  | "analytics"
  | "automation"
  | "cart"
  | "health"
  | "education"
  | "real-estate"
  | "hospitality"
  | "retail"
  | "industry"
  | "professional"
  | "fitness"
  | "startup"
  | "strategy"
  | "creative"
  | "technology"
  | "growth"
  | "ai"
  | "layers"
  | "transparency"
  | "audit"
  | "architect"
  | "build"
  | "measure"
  | "scale"
  | "research"
  | "workflow"
  | "operations"
  | "data"
  | "efficiency"
  | "network"
  | "reach"
  | "engagement"
  | "leads"
  | "conversion"
  | "cost"
  | "return"
  | "visibility"
  | "capture"
  | "action"
  | "projects"
  | "repeat"
  | "shield"
  | "human"
  | "integrated"
  | "report"
  | "insight"
  | "check";

export interface ServiceCategory {
  id: string;
  label: string;
}

export interface Service {
  slug: string;
  name: string;
  /** One sentence on what the service covers. A description, never a claim of results. */
  summary: string;
  categoryId: ServiceCategory["id"];
  icon: IconName;
}

export interface Industry {
  slug: string;
  name: string;
  summary: string;
  icon: IconName;
}

export interface Feature {
  title: string;
  description: string;
  icon: IconName;
}

export interface ProcessStage {
  step: number;
  name: string;
  description: string;
  icon: IconName;
}

export interface Link {
  label: string;
  href: string;
  /** One line shown under the label in menus. */
  description?: string;
}

export interface LinkGroup {
  title: string;
  links: readonly Link[];
}

/**
 * A client shown in the trust strip, only from a verified record. Without an
 * official logo file it is set as a typographic wordmark: the name in the
 * site's type, never a redrawn logo.
 */
export interface VerifiedClient {
  /** Full name, used as the accessible name. */
  name: string;
  /** How the name is set when there is no logo file: main word and an optional sub-line. */
  wordmark: { primary: string; secondary?: string };
  /** The client's official logo file, once supplied. */
  logo?: ImageRef;
  verification: Verification;
}

/** A technology or platform partnership, only from a verified record. */
export interface VerifiedPartner {
  name: string;
  /** The programme label shown under the name, e.g. "Partner". */
  label: string;
  /** The programme's official badge, unmodified, once supplied. Replaces name and label. */
  badge?: ImageRef;
  verification: Verification;
}

/** A published case study. Results are VerifiedMetric records, never reference numbers. */
export interface VerifiedCaseStudy {
  slug: string;
  title: string;
  client: string;
  category: string;
  summary: string;
  image?: ImageRef;
  results: readonly VerifiedMetric[];
  verification: Verification;
}

/** A published article. Only real, published articles appear on the site. */
export interface PublishedArticle {
  slug: string;
  title: string;
  category: string;
  excerpt: string;
  /** ISO date of publication. */
  publishedOn: string;
  readingMinutes: number;
  image?: ImageRef;
}

export interface Announcement {
  /** Pill label before the message (reference 01a). */
  badge?: string;
  /**
   * A factual, approved message, split so the middle part can be highlighted.
   * An offer appears here only once the founder confirms it is real (FD-08 confirmed the launch offer).
   */
  message: { before?: string; highlight?: string; after?: string };
  link?: Link;
}
