import Link from "next/link";
import { Logo } from "@/components/brand/logo";
import { Badge } from "@/components/ui/badge";
import { Heading, Paragraph } from "@/components/ui/typography";
import { Container } from "./container";

export interface ReservedRouteProps {
  route: string;
  module: string;
  /** Roadmap phase that builds this module (docs/DEVELOPMENT_ROADMAP.md). */
  phase: string;
}

/**
 * Development-only notice for a route that is reserved but not built yet.
 * Production builds return 404 for these routes (see assertDevelopment).
 */
export function ReservedRoute({ route, module, phase }: ReservedRouteProps) {
  return (
    <main id="main" className="flex min-h-dvh items-center py-16">
      <Container size="md" className="grid justify-items-start gap-6">
        <Logo variant="wordmark" height={32} />
        <Badge tone="warning">Development only · returns 404 in production</Badge>
        <Heading as="h1" size="lg">
          <code className="font-mono">{route}</code> is reserved
        </Heading>
        <Paragraph>
          This route is reserved for the {module}. It is built in {phase}; nothing here is
          functional yet.
        </Paragraph>
        <Link
          href="/design-system"
          className="text-accent-text rounded-xs font-medium underline underline-offset-4"
        >
          Open the design-system showcase
        </Link>
      </Container>
    </main>
  );
}
