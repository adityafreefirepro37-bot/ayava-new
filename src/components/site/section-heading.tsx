import type { ReactNode } from "react";
import { cn } from "@/lib/cn";
import { Eyebrow, Heading, Paragraph } from "@/components/ui/typography";
import { GradientText } from "@/components/visual/gradient-text";

export interface SectionHeadingProps {
  /** id of the heading, so the section can be labelled by it (aria-labelledby). */
  id: string;
  eyebrow: string;
  /** Plain part of the heading. */
  title: string;
  /** Final phrase in the brand gradient, as in every reference. */
  accent?: string;
  description?: ReactNode;
  align?: "start" | "center";
  /** `pill` (references 05, 09, 12) or `rule` (references 10, 11, 13). */
  eyebrowStyle?: "pill" | "rule";
  level?: "h2" | "h3";
  className?: string;
}

/** Eyebrow, gradient-accented heading and lead text, shared by every homepage section. */
export function SectionHeading({
  id,
  eyebrow,
  title,
  accent,
  description,
  align = "start",
  eyebrowStyle = "rule",
  level = "h2",
  className,
}: SectionHeadingProps) {
  const centered = align === "center";
  return (
    <div
      className={cn(
        "grid gap-4",
        centered ? "justify-items-center text-center" : "justify-items-start",
        className,
      )}
    >
      <Eyebrow
        withRule={eyebrowStyle === "rule"}
        className={cn(
          eyebrowStyle === "pill" &&
            "border-border-brand bg-surface rounded-pill border px-4 py-1.5",
        )}
      >
        {eyebrow}
      </Eyebrow>
      <Heading as={level} id={id} size="xl" className={cn("text-balance", centered && "mx-auto")}>
        {title}
        {accent ? (
          <>
            {" "}
            <GradientText>{accent}</GradientText>
          </>
        ) : null}
      </Heading>
      {description ? (
        <Paragraph size="lg" className={cn(centered && "mx-auto")}>
          {description}
        </Paragraph>
      ) : null}
    </div>
  );
}
