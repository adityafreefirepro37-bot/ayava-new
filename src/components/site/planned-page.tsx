import { ArrowLeft } from "lucide-react";
import Link from "next/link";
import type { ReactNode } from "react";
import { Container } from "@/components/layout/container";
import { Section } from "@/components/layout/section";
import { Breadcrumbs, type Crumb } from "@/components/navigation/breadcrumbs";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Display, Paragraph } from "@/components/ui/typography";
import { AmbientLight } from "@/components/visual/ambient-light";
import { primaryAction } from "@/content/site/navigation";

export interface PlannedPageProps {
  title: string;
  /** What this page will hold, in one or two sentences. */
  summary: ReactNode;
  crumbs: readonly Crumb[];
  /** Extra honest detail (what is missing and why). */
  children?: ReactNode;
  /** Hide the "Start a Project" button (on the contact page itself). */
  hideAction?: boolean;
}

/**
 * A route the homepage links to whose full page is not built yet. It says so
 * plainly instead of showing invented content, so no link on the site is dead.
 * Planned pages are noindex (the whole site is, until launch).
 */
export function PlannedPage({ title, summary, crumbs, children, hideAction }: PlannedPageProps) {
  return (
    <Section spacing="lg" className="overflow-hidden">
      <AmbientLight tone="cyan" position="top-right" size="md" />
      <Container size="lg" className="grid justify-items-start gap-6">
        <Breadcrumbs items={crumbs} />
        <Badge tone="brand">Page in preparation</Badge>
        <Display as="h1" size="lg" className="text-balance">
          {title}
        </Display>
        <Paragraph size="lg">{summary}</Paragraph>
        {children}
        <div className="flex flex-wrap gap-3 pt-2">
          {hideAction ? null : (
            <Button asChild size="lg">
              <Link href={primaryAction.href}>{primaryAction.label}</Link>
            </Button>
          )}
          <Button asChild size="lg" variant="outline">
            <Link href="/">
              <ArrowLeft aria-hidden="true" />
              Back to the homepage
            </Link>
          </Button>
        </div>
      </Container>
    </Section>
  );
}
