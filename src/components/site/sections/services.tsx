import { Container } from "@/components/layout/container";
import { Section } from "@/components/layout/section";
import { GeometricMotif } from "@/components/visual/geometric-motif";
import { serviceCategories, services } from "@/content/site/services";
import { SectionHeading } from "../section-heading";
import { SectionStrip } from "../section-strip";
import { ServiceExplorer } from "./service-explorer";

/** 06 Growth systems / services (reference 05). */
export function Services() {
  return (
    <Section id="services" aria-labelledby="services-heading" className="overflow-hidden">
      <GeometricMotif variant="dots" className="opacity-60" />
      <Container size="site" className="grid gap-12">
        <SectionHeading
          id="services-heading"
          eyebrow="Our growth systems"
          eyebrowStyle="pill"
          title="A Complete"
          accent="Growth Ecosystem."
          description="Fifteen connected services across marketing, creative, technology and AI, planned together around your goals."
          align="center"
        />
        <ServiceExplorer services={services} categories={serviceCategories} />
        <SectionStrip
          label="How our services work together"
          items={[
            {
              title: "Strategy first",
              description: "Services chosen for your goals",
              icon: "strategy",
            },
            { title: "One team", description: "Creative and technical together", icon: "layers" },
            {
              title: "Clear reporting",
              description: "Agreed metrics, plain language",
              icon: "report",
            },
          ]}
          action={{ label: "Discuss your goals", href: "/contact" }}
        />
      </Container>
    </Section>
  );
}
