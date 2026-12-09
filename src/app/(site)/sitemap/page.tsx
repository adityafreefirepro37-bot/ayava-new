import type { Metadata } from "next";
import Link from "next/link";
import { Container } from "@/components/layout/container";
import { Section } from "@/components/layout/section";
import { Breadcrumbs } from "@/components/navigation/breadcrumbs";
import { Display, Heading } from "@/components/ui/typography";
import { industries, industryHref } from "@/content/site/industries";
import { serviceHref, services } from "@/content/site/services";
import type { Link as LinkData } from "@/content/site/types";

export const metadata: Metadata = {
  title: "Sitemap",
  description: "Every page on the Ayava Creatives website.",
};

/* Built from the same records as the navigation, so it lists only routes that exist. */
const groups: readonly { title: string; links: readonly LinkData[] }[] = [
  {
    title: "Company",
    links: [
      { label: "Home", href: "/" },
      { label: "About", href: "/about" },
      { label: "Work", href: "/work" },
      { label: "Resources", href: "/resources" },
      { label: "Careers", href: "/careers" },
      { label: "Contact", href: "/contact" },
    ],
  },
  { title: "Services", links: services.map((s) => ({ label: s.name, href: serviceHref(s.slug) })) },
  {
    title: "Industries",
    links: industries.map((i) => ({ label: i.name, href: industryHref(i.slug) })),
  },
  {
    title: "Legal",
    links: [
      { label: "Privacy policy", href: "/privacy" },
      { label: "Terms of service", href: "/terms" },
      { label: "Cookies policy", href: "/cookies" },
      { label: "Refund policy", href: "/refund-policy" },
    ],
  },
];

export default function SitemapPage() {
  return (
    <Section spacing="lg">
      <Container size="lg" className="grid gap-10">
        <div className="grid justify-items-start gap-6">
          <Breadcrumbs items={[{ label: "Home", href: "/" }, { label: "Sitemap" }]} />
          <Display as="h1" size="lg">
            Sitemap
          </Display>
        </div>
        <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-4">
          {groups.map((group) => (
            <nav key={group.title} aria-label={group.title} className="grid content-start gap-3">
              <Heading as="h2" size="sm">
                {group.title}
              </Heading>
              <ul className="grid gap-1">
                {group.links.map((link) => (
                  <li key={link.href}>
                    <Link
                      href={link.href}
                      className="text-fg-secondary hover:text-fg inline-flex min-h-8 items-center rounded-xs text-body-sm underline-offset-4 hover:underline"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>
          ))}
        </div>
      </Container>
    </Section>
  );
}
