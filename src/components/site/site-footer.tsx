import {
  ArrowRight,
  CalendarCheck,
  ChevronRight,
  Download,
  Globe,
  Mail,
  MapPin,
  Phone,
  Rocket,
  type LucideIcon,
} from "lucide-react";
import Link from "next/link";
import type { ReactNode } from "react";
import { Logo } from "@/components/brand/logo";
import { Container } from "@/components/layout/container";
import { FlowWave } from "@/components/visual/flow-wave";
import { brand } from "@/content/site/company";
import {
  contactDetails,
  footerActions,
  footerColumns,
  footerCopy,
  footerLegalLinks,
  socialProfiles,
  type FooterActionIcon,
  type FooterColumnData,
} from "@/content/site/footer";
import { cn } from "@/lib/cn";
import { NewsletterForm } from "./newsletter-form";
import { SocialIcon } from "./social-icon";

const linkStyle =
  "text-fg-secondary hover:text-fg inline-flex min-h-8 items-center rounded-xs py-1 text-body-sm transition-ui underline-offset-4 hover:underline";

const actionIcons: Record<FooterActionIcon, LucideIcon> = {
  calendar: CalendarCheck,
  rocket: Rocket,
  download: Download,
};

function FooterColumn({ column }: { column: FooterColumnData }) {
  return (
    <nav aria-labelledby={column.id} className="grid content-start gap-3">
      <h2 id={column.id} className="font-display text-fg text-heading-sm font-semibold">
        {column.title}
      </h2>
      <ul className="grid">
        {column.links.map((link) => (
          <li key={link.label} className="flex flex-wrap items-center gap-x-2">
            <Link href={link.href} className={linkStyle}>
              {link.label}
            </Link>
            {link.badge ? (
              <span className="border-border-brand text-accent-text bg-selected rounded-full border px-2 py-0.5 text-micro font-semibold whitespace-nowrap">
                {link.badge}
              </span>
            ) : null}
          </li>
        ))}
        {column.more ? (
          <li className="mt-1">
            <Link
              href={column.more.href}
              className="text-accent-text inline-flex min-h-8 items-center gap-1.5 rounded-xs py-1 text-body-sm font-medium underline-offset-4 hover:underline"
            >
              {column.more.label}
              <ArrowRight aria-hidden="true" className="size-4" />
            </Link>
          </li>
        ) : null}
      </ul>
    </nav>
  );
}

function Brand() {
  return (
    <div className="grid content-start justify-items-start gap-5">
      <Link href="/" aria-label={`${brand.name} home`} className="-m-1 rounded-md p-1">
        <Logo variant="lockup" height={52} alt="" />
      </Link>
      <p className="text-fg 2xl:text-caption flex flex-wrap items-center gap-x-2 gap-y-1 text-body-sm font-semibold">
        {footerCopy.pillars.map((pillar, i) => (
          <span key={pillar} className="inline-flex items-center gap-2 whitespace-nowrap">
            {i > 0 ? (
              <span aria-hidden="true" className="text-fg-muted">
                ×
              </span>
            ) : null}
            {pillar}
          </span>
        ))}
      </p>
      <p className="text-fg-secondary text-body-sm measure-narrow">{footerCopy.summary}</p>
      <ul aria-label="Social media" className="flex flex-wrap gap-2">
        {socialProfiles.map((profile) => {
          const tile =
            "border-border-brand inline-flex size-11 items-center justify-center rounded-xl border bg-surface/40";
          return (
            <li key={profile.network}>
              {profile.href ? (
                <a
                  href={profile.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`${profile.label} (opens in a new tab)`}
                  className={cn(tile, "text-fg transition-ui hover:glow-sm hover:bg-selected")}
                >
                  <SocialIcon network={profile.network} className="size-6" />
                </a>
              ) : (
                /* no profile URL supplied yet: shown, but not a link */
                <span
                  role="img"
                  aria-label={`${profile.label}: profile link coming soon`}
                  title={`${profile.label}: link coming soon`}
                  className={cn(tile, "text-fg-muted cursor-default")}
                >
                  <SocialIcon network={profile.network} className="size-6" />
                </span>
              )}
            </li>
          );
        })}
      </ul>
    </div>
  );
}

function ActionText({ lead, title, note }: { lead: string; title: string; note?: ReactNode }) {
  return (
    <span className="grid gap-0.5 text-left">
      <span className="text-fg text-body font-semibold leading-tight">{lead}</span>
      <span className="font-display text-fg text-heading-sm leading-tight font-semibold">
        {title}
      </span>
      {note}
    </span>
  );
}

function ActionBar() {
  const cell = "flex min-h-24 items-center gap-4 px-6 py-5 xl:justify-center xl:px-4 2xl:px-6";
  return (
    <div className="border-border-brand bg-surface/40 glow-sm relative overflow-hidden rounded-[2rem] border">
      {/* bright line along the top edge, as in the reference */}
      <span
        aria-hidden="true"
        className="via-brand absolute inset-x-[10%] top-0 h-px bg-linear-to-r from-transparent to-transparent"
      />
      <ul aria-label="Get started" className="grid sm:grid-cols-2 xl:grid-cols-4">
        {footerActions.map((action, i) => {
          const Icon = actionIcons[action.icon];
          const icon = (
            <Icon
              aria-hidden="true"
              className="text-accent-text size-10 shrink-0"
              strokeWidth={1.5}
            />
          );
          return (
            <li
              key={action.title}
              className={cn(
                "border-divider",
                i > 0 && "max-sm:border-t",
                i % 2 === 1 && "sm:border-l",
                i >= 2 && "sm:max-xl:border-t",
                i === 2 && "xl:border-l",
              )}
            >
              {action.href ? (
                <Link
                  href={action.href}
                  className={cn(
                    cell,
                    "group hover:bg-selected transition-ui h-full rounded-[inherit]",
                  )}
                >
                  {icon}
                  <ActionText lead={action.lead} title={action.title} />
                  {i === 0 ? (
                    <ChevronRight
                      aria-hidden="true"
                      className="text-accent-text size-6 transition-transform group-hover:translate-x-1"
                    />
                  ) : null}
                </Link>
              ) : (
                <div className={cell}>
                  {icon}
                  <ActionText
                    lead={action.lead}
                    title={action.title}
                    note={
                      <span className="text-accent-text text-micro font-semibold tracking-eyebrow uppercase">
                        {action.unavailable}
                      </span>
                    }
                  />
                </div>
              )}
            </li>
          );
        })}
        <li
          data-provisional
          className="border-divider max-sm:border-t sm:max-xl:border-t sm:border-l"
        >
          <a
            href={contactDetails.phone.href}
            className={cn(cell, "hover:bg-selected transition-ui h-full")}
          >
            <Phone
              aria-hidden="true"
              className="text-accent-text size-10 shrink-0"
              strokeWidth={1.5}
            />
            <span className="grid gap-0.5">
              <span className="font-display text-fg text-heading-sm leading-tight font-semibold whitespace-nowrap">
                <span className="sr-only">Call </span>
                {contactDetails.phone.display}
              </span>
              <span className="text-fg-secondary text-caption whitespace-nowrap">
                {contactDetails.hours}
              </span>
            </span>
          </a>
        </li>
      </ul>
    </div>
  );
}

function ContactCell({
  icon: Icon,
  title,
  children,
  provisional,
}: {
  icon: LucideIcon;
  title: string;
  children: ReactNode;
  provisional?: boolean;
}) {
  return (
    <div data-provisional={provisional || undefined} className="flex gap-4">
      <Icon aria-hidden="true" className="text-accent-text size-9 shrink-0" strokeWidth={1.5} />
      <div className="grid content-start gap-1">
        <h3 className="font-display text-fg text-body font-semibold">{title}</h3>
        {children}
      </div>
    </div>
  );
}

function ContactRow() {
  return (
    <address className="grid gap-8 not-italic sm:grid-cols-2 xl:grid-cols-4 xl:gap-0">
      <ContactCell icon={MapPin} title="Our Office" provisional>
        <p className="text-fg-secondary text-body-sm">
          {contactDetails.office.map((line) => (
            <span key={line} className="block">
              {line}
            </span>
          ))}
        </p>
      </ContactCell>
      <div className="xl:border-divider xl:border-l xl:px-6 2xl:px-10">
        <ContactCell icon={Mail} title="Email Us" provisional>
          <a
            href={`mailto:${contactDetails.email}`}
            className={cn(linkStyle, "py-0 [overflow-wrap:anywhere]")}
          >
            {contactDetails.email}
          </a>
          <p className="text-fg-muted text-caption">For business, partnerships &amp; support</p>
        </ContactCell>
      </div>
      <div className="xl:border-divider xl:border-l xl:px-6 2xl:px-10">
        <ContactCell icon={Phone} title="Call Us" provisional>
          <a href={contactDetails.phone.href} className={cn(linkStyle, "py-0")}>
            {contactDetails.phone.display}
          </a>
          <p className="text-fg-muted text-caption">Talk to our growth team</p>
        </ContactCell>
      </div>
      <div className="xl:border-divider flex items-center gap-5 xl:gap-4 xl:border-l xl:pl-6 2xl:gap-5 2xl:pl-10">
        <Mountains className="h-20 w-32 shrink-0 xl:w-24 2xl:w-32" />
        <div className="grid gap-1">
          <p className="text-fg text-body-sm font-medium">{footerCopy.base.title}</p>
          <p className="text-fg-secondary text-body-sm">{footerCopy.base.line}</p>
          <span aria-hidden="true" className="bg-brand mt-2 h-0.5 w-10 rounded-full" />
        </div>
      </div>
    </address>
  );
}

/** Mountain silhouette beside "Based in Dehradun". Decorative. */
function Mountains({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 160 100" aria-hidden="true" className={className}>
      <defs>
        <linearGradient id="footer-mountain" x1="0" x2="0" y1="0" y2="1">
          <stop offset="0%" style={{ stopColor: "var(--brand-secondary)" }} stopOpacity="0.55" />
          <stop offset="100%" style={{ stopColor: "var(--brand)" }} stopOpacity="0" />
        </linearGradient>
      </defs>
      <path
        d="M0 96 L38 58 L52 68 L84 22 L104 46 L116 38 L160 90 L160 100 L0 100 Z"
        fill="url(#footer-mountain)"
      />
      <path
        d="M0 96 L38 58 L52 68 L84 22 L104 46 L116 38 L160 90"
        fill="none"
        style={{ stroke: "var(--brand-secondary)" }}
        strokeOpacity="0.7"
        strokeWidth="1.2"
        strokeLinejoin="round"
      />
      <path
        d="M84 22 L76 33 L82 31 L86 36 L90 30 L94 32 Z"
        className="fill-fg"
        fillOpacity="0.85"
      />
    </svg>
  );
}

/** Light ribbons in the top-left and bottom-right corners (reference). Decorative. */
function FooterGlow() {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 1600 900"
      preserveAspectRatio="none"
      className="pointer-events-none absolute inset-0 -z-10 size-full"
    >
      <defs>
        <linearGradient id="footer-glow" x1="0" x2="1" y1="0" y2="1">
          <stop offset="0%" style={{ stopColor: "var(--brand-secondary)" }} stopOpacity="0.6" />
          <stop offset="100%" style={{ stopColor: "var(--brand)" }} stopOpacity="0" />
        </linearGradient>
        <filter id="footer-glow-blur" x="-20%" y="-20%" width="140%" height="140%">
          <feGaussianBlur stdDeviation="18" />
        </filter>
      </defs>
      <path
        d="M0 170 C 90 120 170 40 230 0 L 0 0 Z"
        fill="url(#footer-glow)"
        filter="url(#footer-glow-blur)"
      />
      <path
        d="M0 120 C 80 80 150 30 190 0"
        fill="none"
        style={{ stroke: "var(--brand-secondary)" }}
        strokeOpacity="0.5"
        strokeWidth="2"
      />
      <path
        d="M1600 720 C 1520 780 1460 850 1430 900 L 1600 900 Z"
        fill="url(#footer-glow)"
        filter="url(#footer-glow-blur)"
      />
    </svg>
  );
}

/**
 * 16 Mega footer (founder's footer reference, FD-18). Contact details are
 * provisional placeholders the founder asked for until the real ones are
 * supplied; they carry data-provisional. Social icons without a profile URL
 * are not links. The company profile card is not a link until the PDF exists.
 */
export function SiteFooter() {
  const year = new Date().getFullYear();
  return (
    <footer className="border-divider bg-bg-secondary relative isolate overflow-hidden border-t">
      <FooterGlow />
      <div
        aria-hidden="true"
        className="absolute inset-x-0 bottom-0 -z-10 h-48 opacity-30 [mask-image:linear-gradient(to_bottom,transparent,black_60%)]"
      >
        <FlowWave strands={18} animated={false} />
      </div>
      <Container size="site" className="grid gap-12 py-(--section-y-sm)">
        <div className="grid gap-12 lg:grid-cols-[1.2fr_1fr] lg:gap-16 2xl:grid-cols-[1.3fr_3.3fr_1.4fr] 2xl:gap-10">
          <div className="2xl:col-start-1 2xl:row-start-1">
            <Brand />
          </div>
          <div className="grid grid-cols-2 gap-x-6 gap-y-10 md:grid-cols-4 lg:col-span-2 lg:row-start-2 2xl:col-span-1 2xl:col-start-2 2xl:row-start-1">
            {footerColumns.map((column) => (
              <FooterColumn key={column.id} column={column} />
            ))}
          </div>
          <div className="lg:col-start-2 lg:row-start-1 2xl:border-divider 2xl:col-start-3 2xl:border-l 2xl:pl-8">
            <NewsletterForm />
          </div>
        </div>

        <ActionBar />
        <ContactRow />

        <div className="border-divider flex flex-col gap-5 border-t pt-6 xl:flex-row xl:items-center xl:justify-between">
          <p className="text-fg-secondary text-body-sm">
            © {year} {brand.name}. All rights reserved.
          </p>
          <nav aria-label="Legal">
            <ul className="grid grid-cols-2 gap-x-4 sm:flex sm:flex-wrap sm:gap-x-0 sm:gap-y-1">
              {footerLegalLinks.map((link, i) => (
                <li
                  key={link.href}
                  className={cn("sm:px-4 sm:first:pl-0", i > 0 && "sm:border-divider sm:border-l")}
                >
                  <Link href={link.href} className={linkStyle}>
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
          <p className="border-border-brand text-fg inline-flex min-h-11 items-center gap-2 self-start rounded-full border px-5 text-body-sm whitespace-nowrap xl:self-auto">
            <Globe aria-hidden="true" className="text-fg-secondary size-5" />
            <span className="sr-only">Region: </span>
            {footerCopy.region}
          </p>
        </div>
      </Container>
    </footer>
  );
}
