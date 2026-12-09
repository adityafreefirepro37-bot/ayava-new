import { ArrowRight } from "lucide-react";
import Link from "next/link";
import { AnnouncementBar, Highlight } from "@/components/navigation/announcement-bar";
import { Navbar } from "@/components/navigation/navbar";
import type { NavItem } from "@/components/navigation/types";
import { announcement } from "@/content/site/company";
import {
  headerAction,
  homeAnchors,
  homeLink,
  industryMenuGroups,
  primaryAction,
  primaryLinks,
  resourceMenuGroups,
  serviceMenuGroups,
} from "@/content/site/navigation";
import { ClientPortalButton } from "./client-portal-button";
import { SiteSearch } from "./site-search";

function MenuFeature({
  title,
  text,
  href,
  label,
}: {
  title: string;
  text: string;
  href: string;
  label: string;
}) {
  return (
    <div className="bg-gradient-panel border-border-brand grid h-full content-start gap-3 rounded-lg border p-5">
      <p className="font-display text-fg text-heading-sm font-semibold">{title}</p>
      <p className="text-fg-secondary text-body-sm">{text}</p>
      <Link
        href={href}
        className="text-accent-text inline-flex min-h-11 items-center gap-1.5 self-start rounded-xs text-body-sm font-semibold underline-offset-4 hover:underline"
      >
        {label}
        <ArrowRight aria-hidden="true" className="size-4" />
      </Link>
    </div>
  );
}

const items: readonly NavItem[] = [
  { type: "link", ...homeLink },
  {
    type: "menu",
    label: "Services",
    groups: serviceMenuGroups,
    feature: (
      <MenuFeature
        title="Fifteen connected services"
        text="Every engagement starts with an audit, so the right services are chosen for your goals."
        href={homeAnchors.process}
        label="See how we work"
      />
    ),
  },
  {
    type: "menu",
    label: "Industries",
    groups: industryMenuGroups,
    feature: (
      <MenuFeature
        title="Not on the list?"
        text="The same process adapts to most businesses. Tell us about yours."
        href={primaryAction.href}
        label={primaryAction.label}
      />
    ),
  },
  ...primaryLinks.map((link) => ({ type: "link" as const, ...link })),
  { type: "menu", label: "Resources", groups: resourceMenuGroups, width: "narrow" },
];

/**
 * Public site header (reference 01a): the announcement scrolls away with the
 * page; the floating navigation bar below it stays sticky, so on phones the
 * fixed chrome is one bar high.
 */
export function SiteHeader() {
  const { before, highlight, after } = announcement.message;
  return (
    <>
      <AnnouncementBar badge={announcement.badge} link={announcement.link}>
        {before}
        {highlight ? <Highlight>{highlight}</Highlight> : null}
        {/* the rest of the sentence from 1024px; phones and tablets get the short form */}
        {after ? <span className="max-lg:hidden">{after}</span> : null}
      </AnnouncementBar>
      <Navbar
        items={items}
        action={headerAction}
        utilities={
          <>
            <SiteSearch />
            <ClientPortalButton />
          </>
        }
      />
    </>
  );
}
