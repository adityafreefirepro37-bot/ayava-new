import { IndustryCard } from "@/components/cards/industry-card";
import { Container } from "@/components/layout/container";
import { Section } from "@/components/layout/section";
import { Stagger, StaggerItem } from "@/design-system/animations";
import { industries, industryHref } from "@/content/site/industries";
import { primaryAction } from "@/content/site/navigation";
import { SiteIcon } from "../icon";
import { SectionHeading } from "../section-heading";
import { SectionStrip } from "../section-strip";

/** 08 Industries (reference 07): 5×2 grid, each card links to its industry page. */
export function Industries() {
  return (
    <Section id="industries" aria-labelledby="industries-heading">
      <Container size="site" className="grid gap-12">
        <SectionHeading
          id="industries-heading"
          eyebrow="Industries"
          title="Industries We"
          accent="Work With."
          description="The same structured process, adapted to the audiences, buying cycles and channels of each industry."
        />
        <Stagger
          as="ul"
          gap="tight"
          className="grid grid-cols-1 gap-4 xs:grid-cols-2 lg:grid-cols-5"
        >
          {industries.map((industry) => (
            <StaggerItem as="li" key={industry.slug}>
              <IndustryCard
                name={industry.name}
                summary={industry.summary}
                icon={<SiteIcon name={industry.icon} />}
                href={industryHref(industry.slug)}
                className="bg-gradient-panel min-h-44"
              />
            </StaggerItem>
          ))}
        </Stagger>
        <SectionStrip
          label="How we approach each industry"
          items={[
            {
              title: "Industry context",
              description: "Market and audience first",
              icon: "research",
            },
            {
              title: "Tailored strategy",
              description: "No copy-paste playbooks",
              icon: "architect",
            },
            {
              title: "Agreed success metrics",
              description: "Defined before we start",
              icon: "measure",
            },
          ]}
          action={{ label: "Talk about your industry", href: primaryAction.href }}
        />
      </Container>
    </Section>
  );
}
