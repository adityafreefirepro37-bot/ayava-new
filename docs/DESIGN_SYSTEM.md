# Ayava Design System

The brand design system for Ayava Creatives V2, implemented in Phase 01. It serves the public site, the client portal (`/portal`), the team workspace (`/workspace`), HQ (`/hq`) and HQ AI (`/hq/ai`).

| Document                                                | Contents                                          |
| ------------------------------------------------------- | ------------------------------------------------- |
| [DESIGN_TOKENS](DESIGN_TOKENS.md)                       | Every token and its final value                   |
| [COMPONENT_CATALOG](COMPONENT_CATALOG.md)               | Every component: props and accessibility contract |
| [RESPONSIVE_GUIDELINES](RESPONSIVE_GUIDELINES.md)       | Breakpoints and layout rules                      |
| [ACCESSIBILITY_GUIDELINES](ACCESSIBILITY_GUIDELINES.md) | WCAG 2.2 AA guarantees and page rules             |
| [BRAND_ASSET_INVENTORY](BRAND_ASSET_INVENTORY.md)       | Supplied files, colour sampling, missing assets   |
| [DESIGN_SYSTEM_PLAN](DESIGN_SYSTEM_PLAN.md)             | The Phase 00 plan this implements                 |

**Live showcase:** `pnpm dev`, then open `http://localhost:3000/design-system`. It is dev-only and returns 404 in production builds.

## 1. Principles

1. **The logo is the source of truth.** Brand colours were sampled from the supplied logo files. The logo is never redrawn, recoloured or recreated.
2. **Dark, precise, luminous.** A deep midnight canvas, with light coming from the logo gradient: emerald → turquoise → cyan → blue. Light editorial sections give rhythm (reference 04).
3. **Restraint.** Glow is for emphasis, not decoration: three levels, never stacked, at most one hero glow per page. No glassmorphism stacks. One gradient CTA per view.
4. **Honest by construction.** Proof components (testimonials, portfolio results) only accept data with a verification record. Unconfigured integrations show `not-configured`. Media frames say "Image pending" rather than showing stock imagery.
5. **Accessible by default.** Contrast is tested in code, focus is always visible, everything works by keyboard, and reduced motion is respected.
6. **Tokens only.** Tailwind's default palette and scales are removed. Off-system colours and sizes do not compile into utilities.

## 2. Architecture

```
src/
  design-system/
    tokens/       tokens.css (colour, gradient, glow, layout, motion, z-index)
                  theme.css  (Tailwind @theme: type, radius, shadow, breakpoints, easing)
                  palette.ts, tokens.test.ts
    animations/   tokens.ts, presets.ts, reveal.tsx, motion-provider.tsx
  styles/globals.css     base styles, brand utilities, theme-light variant, reduced motion
  components/
    brand/        Logo
    layout/       Container, Section, Stack, Grid, Divider, Spacer, Surface, SkipLink, ReservedRoute
    ui/           typography, buttons, overlays, tabs, carousel, toast, data display
    forms/        FormField and controls
    navigation/   Navbar and its parts
    cards/        BaseCard and six card types
    visual/       waves, ambient light, motifs, gradient backgrounds, glow frame
  lib/            cn(), dev-only gate
  types/content.ts  verified-content types
```

Two token layers:

1. **Primitives** (`--ay-*`): raw brand values. Components never use them directly.
2. **Semantic tokens** (`--bg`, `--fg`, `--brand`, …): the only colours components use. `[data-theme="dark"]` (the default) and `[data-theme="light"]` re-map this layer. Any element can switch a subtree, so a light section inside a dark page needs no special components.

`theme.css` exposes the semantic layer as Tailwind utilities (`bg-surface`, `text-fg-muted`) through `@theme inline`, so the utilities resolve per theme at runtime.

## 3. Colour

The final palette is in [DESIGN_TOKENS](DESIGN_TOKENS.md) §1–2. In short:

- **Canvas:** Midnight `#06131d`, Deep Navy `#0a1c2a`, Surface `#0f2536`, Elevated `#14304a`
- **Brand gradient:** Emerald `#10d480` → Turquoise `#03c4b5` → Cyan `#07b4dc` → Blue `#0a8ee7`
- **Text:** White, Mist `#b8c9d3`, Muted `#8299a8`
- **Light sections:** Paper `#f4f8fa`, Ink `#06131d`, plus darker "ink" versions of the brand hues (teal-ink `#067084`), because the bright logo colours cannot pass 4.5:1 on white
- **Status:** separate dark and light values, each tested on its own badge fill

Usage:

- Cyan (`brand`) is the primary accent.
- Turquoise (`accent-text`) is used for links and eyebrows on dark.
- The full gradient is kept for the logo, CTAs, key rules and one or two highlighted headline words.
- Text on any gradient is midnight (`fg-on-gradient`), never white: white fails on the bright stops.

## 4. Typography

**Sora** for display and headings; **Inter** for body and UI. These are founder decisions (FD-04). Both are loaded with `next/font/google`, which downloads the files at build time and serves them from the site itself, so no request goes to Google at runtime. `display: swap` is set, with system fallbacks.

The scale is fluid between 320 and 1440 px (`clamp()`), so it needs no breakpoint overrides. It has 3 display sizes, 4 heading sizes, 3 body sizes, a caption and a micro size. Line height and letter spacing are bundled with each size.

- Headings use sentence case with slight negative tracking, and `text-wrap: balance`.
- Uppercase appears only in eyebrows and badges (0.18em tracking).
- Body text is 16 px minimum, limited to 62ch by default.

## 5. Brand visuals

Taken from the approved references and kept deliberately sparse:

| Visual                                            | Component                                       | Rule                                 |
| ------------------------------------------------- | ----------------------------------------------- | ------------------------------------ |
| Flowing wave strands (the swoosh of the logo "A") | `FlowWave`, `GradientBackground variant="wave"` | Hero and CTA band only               |
| Ambient light                                     | `AmbientLight`                                  | Behind one focal element per section |
| Radial gradients                                  | `--gradient-ambient-*`                          | Soft, low-opacity                    |
| Layered panels                                    | `LayeredPanel`, `Surface level="panel"`         | Feature blocks, dashboards           |
| Geometric motifs                                  | `GeometricMotif` (grid, dots, rings)            | Very low contrast; background only   |
| Glow                                              | `glow-sm`, `glow-md`, `glow-hero`, `GlowFrame`  | Featured items only; never stacked   |

All of these are `aria-hidden`, cannot be clicked, and stay inside their section without causing horizontal scroll.

## 6. Motion

Built with `motion` (`motion/react`), loaded through `LazyMotion` so only the DOM animation features ship.

| Preset                         | Effect                                                       |
| ------------------------------ | ------------------------------------------------------------ |
| `fadeIn`                       | Opacity, 320 ms                                              |
| `fadeUp`                       | Opacity + 16 px rise, 560 ms, emphasized easing              |
| `slideInLeft` / `slideInRight` | Opacity + 28 px slide                                        |
| `scaleReveal`                  | Opacity + scale 0.96 → 1                                     |
| `Stagger`                      | Children reveal 40 / 70 / 120 ms apart                       |
| `hoverLift`                    | 4 px lift on hover (cards)                                   |
| Gradient movement              | `animate-gradient-shift` (12 s), `animate-wave-drift` (18 s) |
| Scroll reveal                  | `Reveal`: plays once, when 20 % of the element is in view    |

- Only `opacity` and `transform` animate, so animations cause no layout shift.
- No scroll-jacking, parallax that fights the scroll, or autoplay.
- **Reduced motion:** a CSS rule shows every reveal at rest at once, CSS animations and transitions drop to 0.01 ms, and `MotionConfig reducedMotion="user"` turns off transform animations.

## 7. Using the system

```tsx
import { Container, Section, Stack } from "@/components/layout";
import { Button, Eyebrow, Heading, Paragraph } from "@/components/ui";
import { Reveal } from "@/design-system/animations";

<Section tone="light" aria-labelledby="about-title">
  <Container>
    <Reveal>
      <Stack gap="4">
        <Eyebrow>About</Eyebrow>
        <Heading as="h2" id="about-title">
          Sentence-case heading
        </Heading>
        <Paragraph tone="secondary">Real, approved copy only.</Paragraph>
        <Button asChild>
          <a href="/contact">Start a project</a>
        </Button>
      </Stack>
    </Reveal>
  </Container>
</Section>;
```

Before adding anything new:

1. Check the [catalog](COMPONENT_CATALOG.md); extend a variant rather than adding a near-duplicate component.
2. A new token goes into `tokens.css` or `theme.css` first, with a contrast test when it is a colour.
3. Add the component to the showcase and run `pnpm check`.

## 8. Routes reserved in Phase 01

| Route            | Module                                        | Built in            |
| ---------------- | --------------------------------------------- | ------------------- |
| `/`              | Holding page (logo + "in development" notice) | Phase 04 (homepage) |
| `/portal`        | Client portal                                 | Phase 07            |
| `/workspace`     | Team workspace                                | Phase 08            |
| `/hq`            | Admin HQ                                      | Phase 05            |
| `/hq/ai`         | HQ AI                                         | Phase 10            |
| `/design-system` | Showcase (dev only)                           | Phase 01            |

Every route except `/` calls `assertDevelopment()` and returns 404 in production builds. All routes are `noindex`.
