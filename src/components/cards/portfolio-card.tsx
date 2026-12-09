import Image from "next/image";
import type { ImageRef, VerifiedMetric } from "@/types/content";
import { cn } from "@/lib/cn";
import { Badge } from "@/components/ui/badge";
import { BaseCard, CardLink, CardMedia } from "./base-card";

export interface PortfolioCardProps {
  title: string;
  /** Client or project name exactly as approved for publication. */
  client?: string;
  category?: string;
  summary?: string;
  image?: ImageRef;
  /** Results render only from verified metrics. */
  results?: readonly VerifiedMetric[];
  href?: string;
  headingLevel?: "h2" | "h3" | "h4";
  className?: string;
}

/** Case-study card (reference 06). Image crops to 16:9 at every width. */
export function PortfolioCard({
  title,
  client,
  category,
  summary,
  image,
  results,
  href,
  headingLevel = "h3",
  className,
}: PortfolioCardProps) {
  const Heading = headingLevel;
  return (
    <BaseCard interactive={Boolean(href)} className={className}>
      <CardMedia ratio="video">
        {image ? (
          <Image
            src={image.src}
            alt={image.alt}
            width={image.width}
            height={image.height}
            sizes="(min-width: 1024px) 33vw, (min-width: 768px) 50vw, 100vw"
            className="size-full object-cover transition-transform duration-(--duration-slow) motion-safe:group-hover/card:scale-[1.03]"
          />
        ) : undefined}
      </CardMedia>
      <div className="flex flex-1 flex-col gap-3 p-6">
        <div className="flex flex-wrap items-center gap-2">
          {category ? <Badge tone="brand">{category}</Badge> : null}
          {client ? <span className="text-fg-muted text-caption">{client}</span> : null}
        </div>
        <Heading className="font-display text-fg text-heading-sm font-semibold">
          {href ? <CardLink href={href}>{title}</CardLink> : title}
        </Heading>
        {summary ? <p className="text-fg-secondary text-body-sm">{summary}</p> : null}
        {results?.length ? (
          <dl className={cn("border-divider mt-auto grid grid-cols-2 gap-4 border-t pt-4")}>
            {results.map((metric) => (
              <div key={metric.label} className="grid gap-0.5">
                <dt className="text-fg-muted order-2 text-caption">{metric.label}</dt>
                <dd className="text-gradient font-display order-1 text-heading-md font-semibold">
                  {metric.value}
                </dd>
              </div>
            ))}
          </dl>
        ) : null}
      </div>
    </BaseCard>
  );
}
