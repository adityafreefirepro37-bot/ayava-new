import type { ReactNode } from "react";
import { Container } from "@/components/layout/container";
import { Section } from "@/components/layout/section";
import { Eyebrow, Heading, Paragraph } from "@/components/ui/typography";
import { cn } from "@/lib/cn";

export function ShowcaseSection({
  id,
  eyebrow,
  title,
  description,
  tone = "default",
  children,
}: {
  id: string;
  eyebrow: string;
  title: string;
  description?: ReactNode;
  tone?: "default" | "secondary" | "light";
  children: ReactNode;
}) {
  return (
    <Section
      id={id}
      spacing="sm"
      tone={tone}
      aria-labelledby={`${id}-title`}
      className="scroll-mt-16"
    >
      <Container className="grid gap-10">
        <header className="grid gap-3">
          <Eyebrow withRule>{eyebrow}</Eyebrow>
          <Heading as="h2" size="xl" id={`${id}-title`}>
            {title}
          </Heading>
          {description ? <Paragraph size="lg">{description}</Paragraph> : null}
        </header>
        {children}
      </Container>
    </Section>
  );
}

export function DemoBlock({
  title,
  children,
  className,
  note,
}: {
  title: string;
  children: ReactNode;
  className?: string;
  note?: ReactNode;
}) {
  return (
    <div className="grid min-w-0 gap-4">
      <div className="grid gap-1">
        <Heading as="h3" size="sm">
          {title}
        </Heading>
        {note ? <p className="text-fg-muted text-caption">{note}</p> : null}
      </div>
      <div className={cn("border-border min-w-0 rounded-panel border p-5 md:p-6", className)}>
        {children}
      </div>
    </div>
  );
}

/** Marks illustrative content so nobody mistakes it for real business data. */
export function SampleTag() {
  return (
    <span className="border-warning text-warning inline-flex items-center rounded-pill border border-dashed px-2 py-0.5 text-micro font-semibold">
      Sample content
    </span>
  );
}
