import Image from "next/image";
import type { ImageRef } from "@/types/content";
import { Badge } from "@/components/ui/badge";
import { BaseCard, CardLink, CardMedia } from "./base-card";

export interface InsightCardProps {
  title: string;
  href: string;
  category?: string;
  excerpt?: string;
  /** ISO date; rendered as a <time> element. */
  publishedOn?: string;
  readingMinutes?: number;
  image?: ImageRef;
  headingLevel?: "h2" | "h3" | "h4";
  className?: string;
}

const dateFormat = new Intl.DateTimeFormat("en-IN", {
  day: "numeric",
  month: "short",
  year: "numeric",
});

/** Article, guide or resource teaser (reference 11). Always links somewhere real. */
export function InsightCard({
  title,
  href,
  category,
  excerpt,
  publishedOn,
  readingMinutes,
  image,
  headingLevel = "h3",
  className,
}: InsightCardProps) {
  const Heading = headingLevel;
  return (
    <BaseCard interactive className={className}>
      <CardMedia ratio="video">
        {image ? (
          <Image
            src={image.src}
            alt={image.alt}
            width={image.width}
            height={image.height}
            sizes="(min-width: 1024px) 33vw, (min-width: 768px) 50vw, 100vw"
            className="size-full object-cover"
          />
        ) : undefined}
      </CardMedia>
      <div className="flex flex-1 flex-col gap-3 p-6">
        {category ? (
          <Badge tone="brand" className="self-start">
            {category}
          </Badge>
        ) : null}
        <Heading className="font-display text-fg text-heading-sm font-semibold">
          <CardLink href={href}>{title}</CardLink>
        </Heading>
        {excerpt ? <p className="text-fg-secondary line-clamp-3 text-body-sm">{excerpt}</p> : null}
        {publishedOn || readingMinutes ? (
          <p className="text-fg-muted mt-auto flex flex-wrap gap-x-3 pt-2 text-caption">
            {publishedOn ? (
              <time dateTime={publishedOn}>{dateFormat.format(new Date(publishedOn))}</time>
            ) : null}
            {readingMinutes ? <span>{readingMinutes} min read</span> : null}
          </p>
        ) : null}
      </div>
    </BaseCard>
  );
}
