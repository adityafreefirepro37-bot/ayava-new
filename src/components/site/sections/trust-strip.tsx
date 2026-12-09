import Image from "next/image";
import { Container } from "@/components/layout/container";
import { Heading, Paragraph } from "@/components/ui/typography";
import { GradientText } from "@/components/visual/gradient-text";
import { commitments, trust } from "@/content/site/company";
import { verifiedClients, verifiedPartners } from "@/content/site/proof";
import type { VerifiedClient, VerifiedPartner } from "@/content/site/types";
import { cn } from "@/lib/cn";
import { SiteIcon } from "../icon";

/**
 * 04 Trust strip (reference 03). Clients and partners come only from verified
 * records (`proof.ts`). Clients without an official logo file are set as
 * wordmarks in the site's type, never as redrawn logos. With no verified
 * clients the strip states Ayava's working commitments instead.
 */
export function TrustStrip({
  clients = verifiedClients,
  partners = verifiedPartners,
}: {
  clients?: readonly VerifiedClient[];
  partners?: readonly VerifiedPartner[];
}) {
  if (clients.length === 0) return <Commitments />;

  return (
    <section
      aria-labelledby="trust-heading"
      className="border-divider relative isolate overflow-hidden border-y py-14 md:py-20"
    >
      <CornerGlow />
      <Container size="site" className="grid gap-10 md:gap-14">
        <div className="grid justify-items-center gap-4 text-center">
          <p className="text-fg flex w-full max-w-md items-center gap-5 text-body-sm font-semibold tracking-[0.4em] uppercase md:text-body">
            <span
              aria-hidden="true"
              className="to-divider h-px flex-1 bg-linear-to-r from-transparent"
            />
            {trust.eyebrow}
            <span
              aria-hidden="true"
              className="to-divider h-px flex-1 bg-linear-to-l from-transparent"
            />
          </p>
          <Heading as="h2" id="trust-heading" size="xl" className="text-balance">
            {trust.headingStart} <GradientText>{trust.headingAccent}</GradientText>
          </Heading>
          <Paragraph size="lg" className="mx-auto">
            {trust.supporting}
          </Paragraph>
        </div>

        <ul
          aria-label="Clients"
          className="grid grid-cols-2 gap-y-8 md:grid-cols-3 md:gap-y-10 xl:grid-cols-6"
        >
          {clients.map((client, i) => (
            <li
              key={client.name}
              className={cn(
                "flex min-h-20 items-center justify-center px-3 text-center",
                /* dividers between items on the same row */
                i % 2 === 1 && "max-md:border-divider max-md:border-l",
                i % 3 !== 0 && "md:max-xl:border-divider md:max-xl:border-l",
                i > 0 && "xl:border-divider xl:border-l",
              )}
            >
              <ClientMark client={client} />
            </li>
          ))}
        </ul>

        {partners.length > 0 ? (
          <div className="border-border-brand bg-surface/40 glow-sm relative grid items-center gap-6 rounded-[2rem] border px-6 py-7 lg:px-10 2xl:grid-cols-[auto_1fr] 2xl:gap-0">
            <h3 className="text-fg font-display text-heading-sm font-semibold max-2xl:text-center 2xl:border-divider 2xl:max-w-[16rem] 2xl:border-r 2xl:pr-8">
              {trust.partnersLabel}
            </h3>
            <ul
              aria-label="Partners"
              className="grid grid-cols-2 gap-y-6 sm:grid-cols-3 lg:grid-cols-6"
            >
              {partners.map((partner, i) => (
                <li
                  key={partner.name}
                  className={cn(
                    "grid min-h-16 content-center justify-items-center gap-2 px-3 text-center",
                    i > 0 && "lg:border-divider lg:border-l",
                  )}
                >
                  <PartnerMark partner={partner} />
                </li>
              ))}
            </ul>
          </div>
        ) : null}
      </Container>
    </section>
  );
}

/** A partner's official badge when supplied, otherwise its name and programme label. */
function PartnerMark({ partner }: { partner: VerifiedPartner }) {
  if (partner.badge) {
    return (
      <Image
        src={partner.badge.src}
        alt={partner.badge.alt}
        width={partner.badge.width}
        height={partner.badge.height}
        className="h-12 w-auto"
      />
    );
  }
  return (
    <>
      <span className="font-display text-fg text-heading-sm font-semibold tracking-tight 2xl:text-heading-md">
        {partner.name}
      </span>
      <span className="bg-fg text-bg rounded-md px-3 py-0.5 text-caption font-medium whitespace-nowrap">
        {partner.label}
      </span>
    </>
  );
}

/** A client's official logo when supplied, otherwise its name set as a wordmark. */
function ClientMark({ client }: { client: VerifiedClient }) {
  if (client.logo) {
    return (
      <Image
        src={client.logo.src}
        alt={client.logo.alt || client.name}
        width={client.logo.width}
        height={client.logo.height}
        className="h-12 w-auto object-contain"
      />
    );
  }
  const { primary, secondary } = client.wordmark;
  return (
    <span className="grid justify-items-center gap-1.5" aria-label={client.name} role="img">
      <span className="font-display text-fg text-heading-sm leading-none font-semibold tracking-tight">
        {primary}
      </span>
      {secondary ? (
        <span className="text-fg-secondary text-micro font-semibold tracking-[0.28em] uppercase xl:tracking-[0.18em] xl:whitespace-nowrap">
          {secondary}
        </span>
      ) : null}
    </span>
  );
}

/** Soft light in the top-left and bottom-right corners (reference 03). Decorative. */
function CornerGlow() {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 1600 600"
      preserveAspectRatio="none"
      className="pointer-events-none absolute inset-0 -z-10 size-full"
    >
      <defs>
        <linearGradient id="trust-glow" x1="0" x2="1" y1="0" y2="1">
          <stop offset="0%" style={{ stopColor: "var(--brand-secondary)" }} stopOpacity="0.55" />
          <stop offset="100%" style={{ stopColor: "var(--brand)" }} stopOpacity="0" />
        </linearGradient>
        <filter id="trust-glow-blur" x="-20%" y="-20%" width="140%" height="140%">
          <feGaussianBlur stdDeviation="22" />
        </filter>
      </defs>
      <path
        d="M0 150 C 120 120 230 60 280 0 L 0 0 Z"
        fill="url(#trust-glow)"
        filter="url(#trust-glow-blur)"
      />
      <path
        d="M1600 470 C 1500 500 1400 560 1350 600 L 1600 600 Z"
        fill="url(#trust-glow)"
        filter="url(#trust-glow-blur)"
      />
    </svg>
  );
}

/** Fallback with no verified clients: how Ayava works, not invented proof. */
function Commitments() {
  return (
    <section
      aria-labelledby="trust-heading"
      className="border-divider bg-bg-secondary/70 relative border-y py-8 md:py-10"
    >
      <Container size="site" className="grid items-center gap-6 lg:grid-cols-[14rem_1fr] lg:gap-10">
        <h2
          id="trust-heading"
          className="text-fg-muted tracking-eyebrow text-micro font-semibold uppercase"
        >
          How we <span className="text-accent-text">work</span>
        </h2>
        <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {commitments.map((item) => (
            <li key={item.title} className="flex items-center gap-3">
              <span className="border-border-brand bg-selected text-accent-text inline-flex size-10 shrink-0 items-center justify-center rounded-md border">
                <SiteIcon name={item.icon} className="size-5" />
              </span>
              <span className="text-fg text-body-sm font-semibold">{item.title}</span>
            </li>
          ))}
        </ul>
      </Container>
    </section>
  );
}
