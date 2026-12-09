import { Logo } from "@/components/brand/logo";
import { Grid } from "@/components/layout/grid";
import { Caption, Display, Eyebrow, Heading, Paragraph } from "@/components/ui/typography";
import {
  brandSwatches,
  lightSwatches,
  statusSwatches,
  type Swatch,
} from "@/design-system/tokens/palette";
import { DemoBlock, ShowcaseSection } from "./showcase-section";

function SwatchCard({ swatch }: { swatch: Swatch }) {
  return (
    <figure className="border-border bg-surface m-0 overflow-hidden rounded-lg border">
      <div
        aria-hidden="true"
        className="h-16"
        style={{ backgroundColor: `var(${swatch.token})` }}
      />
      <figcaption className="grid gap-0.5 p-3">
        <span className="text-fg text-body-sm font-semibold">{swatch.name}</span>
        <code className="text-fg-secondary font-mono text-caption">
          {swatch.hex} · {swatch.token}
        </code>
        <span className="text-fg-muted text-caption">{swatch.role}</span>
      </figcaption>
    </figure>
  );
}

const semanticTokens = [
  ["bg", "Page canvas"],
  ["bg-secondary", "Alternate band"],
  ["surface", "Cards, inputs"],
  ["surface-elevated", "Menus, dialogs"],
  ["brand", "Primary brand fill"],
  ["brand-secondary", "Secondary brand"],
  ["accent-text", "Accent text, links"],
  ["border", "Decorative border"],
  ["border-strong", "Control border (≥3:1)"],
  ["border-brand", "Brand outline"],
  ["focus-ring", "Focus indicator"],
  ["success", "Success"],
  ["warning", "Warning"],
  ["error", "Error"],
  ["info", "Info"],
] as const;

const gradients = [
  ["--gradient-brand", "Brand: emerald → turquoise → cyan → blue (logo order)"],
  ["--gradient-cta", "CTA: turquoise → cyan → blue, midnight text"],
  ["--gradient-text", "Text: large headline words only"],
  ["--gradient-panel", "Panel: soft surface for featured blocks"],
] as const;

export function ColourSection() {
  return (
    <ShowcaseSection
      id="colour"
      eyebrow="Foundations"
      title="Brand and colour"
      description="Colours are sampled from the original logo files in design/brand. Components only use the semantic tokens below; themes remap them."
    >
      <DemoBlock
        title="Original logo files"
        note="Supplied JPGs without transparency. An SVG colour filter turns the flat black (or white) background transparent and keeps the original colours. The supplied light variant of the full logo is unusable (dark mark on black) and is not shown."
      >
        <div className="grid items-center gap-6 md:grid-cols-3">
          <div className="bg-bg grid min-h-40 place-items-center rounded-lg p-4">
            <Logo variant="stacked" height={150} alt="Ayava Creatives full logo" />
          </div>
          <div className="bg-bg grid min-h-40 place-items-center rounded-lg p-4">
            <Logo variant="wordmark" height={56} alt="Ayava Creatives wordmark, dark surface" />
          </div>
          <div data-theme="light" className="grid min-h-40 place-items-center rounded-lg p-4">
            <Logo variant="wordmark" height={56} alt="Ayava Creatives wordmark, light surface" />
          </div>
        </div>
      </DemoBlock>

      <DemoBlock title="Brand primitives (dark)">
        <Grid columns="4" gap="4">
          {brandSwatches.map((s) => (
            <SwatchCard key={s.token} swatch={s} />
          ))}
        </Grid>
      </DemoBlock>

      <DemoBlock title="Light primitives">
        <Grid columns="4" gap="4">
          {lightSwatches.map((s) => (
            <SwatchCard key={s.token} swatch={s} />
          ))}
        </Grid>
      </DemoBlock>

      <DemoBlock title="Status primitives">
        <Grid columns="4" gap="4">
          {statusSwatches.map((s) => (
            <SwatchCard key={s.token} swatch={s} />
          ))}
        </Grid>
      </DemoBlock>

      <DemoBlock
        title="Semantic tokens"
        note="Shown in the current theme. Use these as Tailwind utilities, e.g. bg-surface, text-fg-secondary, border-border-strong."
      >
        <Grid columns="3" gap="4">
          {semanticTokens.map(([token, role]) => (
            <div
              key={token}
              className="border-border flex min-w-0 items-center gap-3 rounded-lg border p-3"
            >
              <span
                aria-hidden="true"
                className="border-border size-10 shrink-0 rounded-md border"
                style={{ backgroundColor: `var(--${token})` }}
              />
              <span className="grid min-w-0">
                <code className="text-fg truncate font-mono text-caption">--{token}</code>
                <span className="text-fg-muted text-caption">{role}</span>
              </span>
            </div>
          ))}
        </Grid>
      </DemoBlock>

      <DemoBlock title="Gradients">
        <div className="grid gap-4 md:grid-cols-2">
          {gradients.map(([token, role]) => (
            <figure key={token} className="m-0 grid gap-2">
              <div
                aria-hidden="true"
                className="border-border h-20 rounded-lg border"
                style={{ backgroundImage: `var(${token})` }}
              />
              <figcaption className="text-fg-secondary text-caption">
                <code className="text-fg font-mono">{token}</code> · {role}
              </figcaption>
            </figure>
          ))}
        </div>
      </DemoBlock>
    </ShowcaseSection>
  );
}

const typeScale = [
  ["text-display-2xl", "Display 2XL", "40 → 88px · Sora 600"],
  ["text-display-xl", "Display XL", "36 → 72px · Sora 600"],
  ["text-display-lg", "Display LG", "32 → 56px · Sora 600"],
  ["text-heading-xl", "Heading XL", "28 → 44px · Sora 600"],
  ["text-heading-lg", "Heading LG", "24 → 34px · Sora 600"],
  ["text-heading-md", "Heading MD", "20 → 26px · Sora 600"],
  ["text-heading-sm", "Heading SM", "18 → 21px · Sora 600"],
] as const;

export function TypographySection() {
  return (
    <ShowcaseSection
      id="typography"
      eyebrow="Foundations"
      title="Typography"
      description="Sora for display and headings, Inter for body and interface text. Sizes are fluid between 320px and 1440px. Sentence case; only eyebrows are uppercase."
      tone="secondary"
    >
      <DemoBlock title="Hierarchy in use">
        <div className="grid gap-4">
          <Eyebrow withRule>Eyebrow label</Eyebrow>
          <Display as="p" size="lg">
            Display headline for a hero
          </Display>
          <Heading as="p" size="lg">
            Section heading sits under it
          </Heading>
          <Paragraph size="lg">
            Lead paragraph in Inter at body-lg. Line length is capped at about 62 characters so long
            passages stay comfortable to read on wide screens.
          </Paragraph>
          <Paragraph>
            Body paragraph in Inter at 16px with a 1.6 line height. Secondary text uses Mist Grey on
            Midnight Navy at 11:1 contrast.
          </Paragraph>
          <Caption>Caption text: metadata, image credits and helper text.</Caption>
        </div>
      </DemoBlock>
      <DemoBlock title="Display and heading scale">
        <ul className="divide-divider grid divide-y">
          {typeScale.map(([token, name, spec]) => (
            <li key={token} className="grid gap-1 py-4 first:pt-0 last:pb-0">
              <span className={`font-display text-fg font-semibold break-words ${token}`}>
                {name}
              </span>
              <code className="text-fg-muted font-mono text-caption">
                {token} · {spec}
              </code>
            </li>
          ))}
        </ul>
      </DemoBlock>
      <DemoBlock title="Text scale">
        <ul className="grid gap-3">
          <li className="text-body-lg">Body LG · 17 → 20px · Inter</li>
          <li className="text-body">Body · 16px · Inter</li>
          <li className="text-body-sm">Body SM · 14px · Inter</li>
          <li className="text-caption">Caption · 13px · Inter</li>
          <li className="text-micro">Micro · 12px · Inter (labels only)</li>
        </ul>
      </DemoBlock>
    </ShowcaseSection>
  );
}

const radii = [
  ["xs", "rounded-xs"],
  ["sm", "rounded-sm"],
  ["md", "rounded-md"],
  ["lg", "rounded-lg"],
  ["xl", "rounded-xl"],
  ["panel", "rounded-panel"],
  ["pill", "rounded-pill"],
] as const;
const spacing = [1, 2, 3, 4, 6, 8, 12, 16, 24] as const;

export function TokensSection() {
  return (
    <ShowcaseSection
      id="tokens"
      eyebrow="Foundations"
      title="Spacing, shape and depth"
      description="A 4px spacing base, seven radii, three elevation shadows and three glow levels. Glow is reserved for emphasis and is never stacked."
    >
      <div className="grid gap-8 lg:grid-cols-2">
        <DemoBlock title="Spacing (4px base)">
          <ul className="grid gap-2">
            {spacing.map((n) => (
              <li key={n} className="flex items-center gap-3">
                <code className="text-fg-muted w-12 shrink-0 font-mono text-caption">
                  {n * 4}px
                </code>
                <span
                  aria-hidden="true"
                  className="bg-gradient-brand h-3 rounded-pill"
                  style={{ width: `${n * 4}px` }}
                />
              </li>
            ))}
          </ul>
        </DemoBlock>
        <DemoBlock title="Radius">
          <div className="grid grid-cols-3 gap-4 sm:grid-cols-4">
            {radii.map(([r, cls]) => (
              <div key={r} className="grid justify-items-center gap-2">
                <span
                  aria-hidden="true"
                  className={`border-border-brand bg-selected size-14 border ${cls}`}
                />
                <code className="text-fg-muted font-mono text-caption">{r}</code>
              </div>
            ))}
          </div>
        </DemoBlock>
        <DemoBlock title="Elevation">
          <div className="grid grid-cols-3 gap-4">
            {(["shadow-sm", "shadow-md", "shadow-lg"] as const).map((s) => (
              <div
                key={s}
                className={`bg-surface-elevated grid h-20 place-items-center rounded-lg ${s}`}
              >
                <code className="text-fg-secondary font-mono text-caption">{s}</code>
              </div>
            ))}
          </div>
        </DemoBlock>
        <DemoBlock title="Glow">
          <div className="grid grid-cols-3 gap-6 p-2">
            {(["glow-sm", "glow-md", "glow-hero"] as const).map((g) => (
              <div key={g} className={`bg-surface grid h-20 place-items-center rounded-lg ${g}`}>
                <code className="text-fg-secondary font-mono text-caption">{g}</code>
              </div>
            ))}
          </div>
        </DemoBlock>
      </div>
      <DemoBlock
        title="Breakpoints"
        note="Base styles target 320px; prefixes apply from the given width up."
      >
        <ul className="grid gap-2 text-body-sm sm:grid-cols-2 lg:grid-cols-4">
          {[
            ["base", "320px"],
            ["xs:", "375px"],
            ["sm:", "430px"],
            ["md:", "768px"],
            ["lg:", "1024px"],
            ["xl:", "1280px"],
            ["2xl:", "1440px"],
            ["3xl:", "1920px"],
          ].map(([prefix, width]) => (
            <li
              key={prefix}
              className="border-border flex justify-between gap-3 rounded-md border px-3 py-2"
            >
              <code className="text-fg font-mono">{prefix}</code>
              <span className="text-fg-muted">{width}</span>
            </li>
          ))}
        </ul>
        <p className="text-fg-secondary mt-4 text-body-sm">
          Current viewport:{" "}
          <strong className="text-accent-text">
            <span className="xs:hidden">base (320–374)</span>
            <span className="hidden xs:inline sm:hidden">xs (375–429)</span>
            <span className="hidden sm:inline md:hidden">sm (430–767)</span>
            <span className="hidden md:inline lg:hidden">md (768–1023)</span>
            <span className="hidden lg:inline xl:hidden">lg (1024–1279)</span>
            <span className="hidden xl:inline 2xl:hidden">xl (1280–1439)</span>
            <span className="hidden 2xl:inline 3xl:hidden">2xl (1440–1919)</span>
            <span className="hidden 3xl:inline">3xl (1920+)</span>
          </strong>
        </p>
      </DemoBlock>
    </ShowcaseSection>
  );
}
