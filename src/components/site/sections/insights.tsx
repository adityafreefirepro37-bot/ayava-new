import { ArrowRight } from "lucide-react";
import Link from "next/link";
import { InsightCard } from "@/components/cards/insight-card";
import { Container } from "@/components/layout/container";
import { Section } from "@/components/layout/section";
import { Button } from "@/components/ui/button";
import { StatusIndicator } from "@/components/ui/status-indicator";
import { insightTopics } from "@/content/site/company";
import { articles } from "@/content/site/proof";
import type { PublishedArticle } from "@/content/site/types";
import { SiteIcon } from "../icon";
import { SectionHeading } from "../section-heading";

/**
 * 14 Insights (reference 11). Article cards render only from published
 * articles. With none published, the four topic areas are shown with an
 * honest status. Article pages are out of scope, so cards link to Resources.
 */
export function Insights({ items = articles }: { items?: readonly PublishedArticle[] }) {
  return (
    <Section id="insights" aria-labelledby="insights-heading">
      <Container size="site" className="grid gap-10">
        <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <SectionHeading
            id="insights-heading"
            eyebrow="Insights and resources"
            title="Ideas, Insights and"
            accent="Growth Resources."
            description="Practical writing on marketing, technology, business, and AI and automation."
          />
          <Button asChild variant="outline" size="md" className="self-start md:self-auto">
            <Link href="/resources">
              View all insights
              <ArrowRight aria-hidden="true" />
            </Link>
          </Button>
        </div>

        {items.length > 0 ? (
          <ul className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {items.slice(0, 3).map((article) => (
              <li key={article.slug}>
                <InsightCard
                  title={article.title}
                  href="/resources"
                  category={article.category}
                  excerpt={article.excerpt}
                  publishedOn={article.publishedOn}
                  readingMinutes={article.readingMinutes}
                  image={article.image}
                  className="h-full"
                />
              </li>
            ))}
          </ul>
        ) : (
          <div className="grid gap-4">
            <StatusIndicator status="offline" label="No articles published yet" />
            <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {insightTopics.map((topic) => (
                <li
                  key={topic.title}
                  className="border-border bg-surface grid content-start gap-3 rounded-panel border p-5"
                >
                  <SiteIcon name={topic.icon} className="text-accent-text size-7" />
                  <h3 className="font-display text-fg text-body font-semibold">{topic.title}</h3>
                  <p className="text-fg-secondary text-body-sm">{topic.description}</p>
                </li>
              ))}
            </ul>
          </div>
        )}
      </Container>
    </Section>
  );
}
