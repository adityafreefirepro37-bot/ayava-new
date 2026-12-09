import type { Metadata } from "next";
import { Container } from "@/components/layout/container";
import { Badge } from "@/components/ui/badge";
import { ToastProvider } from "@/components/ui/toast";
import { Display, Paragraph } from "@/components/ui/typography";
import { GradientBackground } from "@/components/visual/gradient-background";
import { GradientText } from "@/components/visual/gradient-text";
import { assertDevelopment } from "@/lib/dev-only";
import {
  ButtonsSection,
  CardsSection,
  DataSection,
  FormsSection,
  InteractionSection,
  LightSection,
  MotionSection,
  NavigationSection,
  ShowcaseHeader,
  VisualSection,
} from "./_showcase/components";
import { ColourSection, TokensSection, TypographySection } from "./_showcase/foundations";

export const metadata: Metadata = {
  title: "Design system",
  robots: { index: false, follow: false },
};

/**
 * Development-only design-system showcase (Phase 01). Production builds
 * render 404 here, so it is never publicly reachable.
 */
export default function DesignSystemPage() {
  assertDevelopment();
  return (
    <ToastProvider>
      <ShowcaseHeader />
      <main id="main">
        <GradientBackground variant="wave">
          <Container className="grid justify-items-start gap-6 pt-16 pb-24 md:pt-24 md:pb-32">
            <Badge tone="warning">Development only · 404 in production</Badge>
            <Display size="xl">
              Ayava <GradientText>design system</GradientText>
            </Display>
            <Paragraph size="lg">
              Tokens, typography, components and brand elements for the Ayava Creatives platform.
              Content on this page is sample content for layout review, not business information.
            </Paragraph>
          </Container>
        </GradientBackground>
        <ColourSection />
        <TypographySection />
        <TokensSection />
        <ButtonsSection />
        <NavigationSection />
        <CardsSection />
        <InteractionSection />
        <FormsSection />
        <DataSection />
        <VisualSection />
        <MotionSection />
        <LightSection />
      </main>
    </ToastProvider>
  );
}
