import hostingerBadge from "@brand/partners/hostinger-partner-badge-dark.svg";
import type { Verification, VerifiedTestimonial } from "@/types/content";
import type { PublishedArticle, VerifiedCaseStudy, VerifiedClient, VerifiedPartner } from "./types";

/*
 * Proof content. Only verified records belong here (CLAUDE.md rule 4). Case
 * studies, testimonials and articles are still EMPTY: none is verified or
 * published yet, so the homepage shows an honest state for each.
 *
 * The clients and partners below were confirmed as real by the founder on
 * 2026-12-05 (FD-17), with the trust-strip reference. Names and sub-lines are
 * exactly as confirmed. The ® marks in the reference are not shown: no
 * registration has been checked. No logo files have been supplied yet, so
 * names are set as wordmarks rather than redrawn logos.
 */

/* Hostinger: the founder supplied the official partner badge on 2026-12-06 (FD-17). */
const founderSuppliedBadge: Verification = {
  source: "Official partner badge supplied by the founder (FD-17)",
  verifiedOn: "2026-12-06",
};

const founderConfirmed: Verification = {
  source: "Confirmed as real by the founder, with the trust-strip reference (FD-17)",
  verifiedOn: "2026-12-05",
};

export const verifiedClients: readonly VerifiedClient[] = [
  {
    name: "WoodenCarvora",
    wordmark: { primary: "WoodenCarvora", secondary: "Solid wood furniture" },
    verification: founderConfirmed,
  },
  {
    name: "Aar Craft",
    wordmark: { primary: "Aar Craft", secondary: "Since 2001" },
    verification: founderConfirmed,
  },
  {
    name: "FineTax Consultancy",
    wordmark: { primary: "FineTax", secondary: "Consultancy" },
    verification: founderConfirmed,
  },
  {
    name: "GSTLogic.com",
    wordmark: { primary: "GSTLogic.com" },
    verification: founderConfirmed,
  },
  {
    name: "Dreamland Athletics",
    wordmark: { primary: "Dreamland", secondary: "Athletics" },
    verification: founderConfirmed,
  },
  {
    name: "Nextep Ventures",
    wordmark: { primary: "Nextep", secondary: "Ventures" },
    verification: founderConfirmed,
  },
];

export const verifiedPartners: readonly VerifiedPartner[] = [
  { name: "Meta", label: "Marketing Partner", verification: founderConfirmed },
  { name: "Google", label: "Partner", verification: founderConfirmed },
  { name: "Shopify", label: "Partner", verification: founderConfirmed },
  { name: "AWS", label: "Partner", verification: founderConfirmed },
  { name: "Adobe", label: "Partner", verification: founderConfirmed },
  {
    name: "Hostinger",
    label: "Partner",
    /* the programme's dark badge, used unmodified */
    badge: {
      src: hostingerBadge.src,
      alt: "Hostinger Partner",
      width: hostingerBadge.width,
      height: hostingerBadge.height,
    },
    verification: founderSuppliedBadge,
  },
];

export const caseStudies: readonly VerifiedCaseStudy[] = [];

export const testimonials: readonly VerifiedTestimonial[] = [];

export const articles: readonly PublishedArticle[] = [];
