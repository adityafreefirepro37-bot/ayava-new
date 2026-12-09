/**
 * Content shapes used by cards and proof sections.
 *
 * Proof content (testimonials, results, client names) must come from a
 * verified record (CLAUDE.md rule 4). The `verification` field is required by
 * the type so that nothing can be rendered as proof without saying where it
 * was verified. Design-reference numbers and logos are illustrative only.
 */

export interface Verification {
  /** Where the claim was verified, e.g. "Signed client approval, 2027-01-12". */
  source: string;
  /** ISO date of verification. */
  verifiedOn: string;
}

export interface VerifiedTestimonial {
  quote: string;
  author: string;
  role?: string;
  organisation?: string;
  /** Only a real, consented photo. */
  photoSrc?: string;
  verification: Verification;
}

export interface VerifiedMetric {
  value: string;
  label: string;
  verification: Verification;
}

export interface ImageRef {
  src: string;
  alt: string;
  width: number;
  height: number;
}
