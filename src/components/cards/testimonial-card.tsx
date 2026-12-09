import { Quote } from "lucide-react";
import type { VerifiedTestimonial } from "@/types/content";
import { cn } from "@/lib/cn";
import { Avatar } from "@/components/ui/avatar";
import { BaseCard } from "./base-card";

export interface TestimonialCardProps {
  /** Must be a verified record; the type requires its verification source. */
  testimonial: VerifiedTestimonial;
  className?: string;
}

/**
 * Client quote (reference 12). No star ratings: a rating is a claim that
 * needs its own verified source and is out of scope for the card.
 */
export function TestimonialCard({ testimonial, className }: TestimonialCardProps) {
  const { quote, author, role, organisation, photoSrc } = testimonial;
  const byline = [role, organisation].filter(Boolean).join(", ");
  return (
    <BaseCard className={cn("gap-6 p-6 md:p-7", className)}>
      <Quote aria-hidden="true" className="text-accent-text size-8" />
      <figure className="flex flex-1 flex-col gap-6">
        <blockquote className="text-fg text-body-lg flex-1">
          <p>{quote}</p>
        </blockquote>
        <figcaption className="flex items-center gap-3">
          <Avatar name={author} src={photoSrc} decorative />
          <span className="grid">
            <span className="text-fg text-body-sm font-semibold">{author}</span>
            {byline ? <span className="text-fg-muted text-caption">{byline}</span> : null}
          </span>
        </figcaption>
      </figure>
    </BaseCard>
  );
}
