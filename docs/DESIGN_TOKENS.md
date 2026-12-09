# Design Tokens

Final token values for Phase 01. These files are the only source; this document mirrors them:

| File                                     | Holds                                                                                                                                              |
| ---------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------- |
| `src/design-system/tokens/tokens.css`    | Colour primitives, semantic colours (dark + light), gradients, glow, layout, durations, z-index, focus                                             |
| `src/design-system/tokens/theme.css`     | Tailwind `@theme`: breakpoints, containers, type scale, leading, tracking, radius, shadows, easing, animations; maps semantic colours to utilities |
| `src/styles/globals.css`                 | Base styles, `theme-light:` variant, brand utilities, reduced-motion rules                                                                         |
| `src/design-system/animations/tokens.ts` | Durations, easings, distances and stagger for `motion` (JS)                                                                                        |
| `src/design-system/tokens/palette.ts`    | Swatch list for the showcase                                                                                                                       |

`tokens.test.ts` fails if `palette.ts` or `animations/tokens.ts` drift from the CSS, if the two themes stop defining the same semantic names, or if any contrast pair in §3 drops below WCAG AA.

**Rules**

- Components use semantic tokens only (`bg-surface`, `text-fg-secondary`, `border-border-strong`). Never `--ay-*`, never a hex literal. **One documented exception:** `FlowWave` draws the logo gradient with the four gradient primitives (`--ay-emerald`, `--ay-turquoise`, `--ay-cyan`, `--ay-blue`), because, like the gradient tokens, it must stay luminous in both themes.
- Tailwind's default palette and scales are reset. `bg-blue-500` or `text-5xl` do not exist, so off-system values cannot creep in.
- Arbitrary values reference tokens: `z-(--z-modal)`, `px-(--layout-gutter)`.

## 1. Colour primitives (`--ay-*`)

### Brand (sampled from the logo, see [BRAND_ASSET_INVENTORY](BRAND_ASSET_INVENTORY.md) §2)

| Token              | Hex       | Role                                         |
| ------------------ | --------- | -------------------------------------------- |
| `--ay-midnight`    | `#06131d` | Canvas                                       |
| `--ay-deep`        | `#0a1c2a` | Secondary background                         |
| `--ay-surface`     | `#0f2536` | Cards, inputs                                |
| `--ay-elevated`    | `#14304a` | Menus, popovers                              |
| `--ay-emerald`     | `#10d480` | Logo gradient start                          |
| `--ay-turquoise`   | `#03c4b5` | Logo gradient                                |
| `--ay-cyan`        | `#07b4dc` | Primary brand colour                         |
| `--ay-blue`        | `#0a8ee7` | Logo gradient end                            |
| `--ay-white`       | `#ffffff` | Primary text on dark                         |
| `--ay-mist`        | `#b8c9d3` | Secondary text on dark                       |
| `--ay-muted`       | `#8299a8` | Muted text on dark                           |
| `--ay-line`        | `#1e3a4f` | Decorative hairlines (not for controls)      |
| `--ay-line-strong` | `#6a8799` | Control borders (≥3:1 on every dark surface) |

### Light editorial

| Token                    | Hex       | Role                           |
| ------------------------ | --------- | ------------------------------ |
| `--ay-paper`             | `#f4f8fa` | Light canvas                   |
| `--ay-paper-2`           | `#eaf1f5` | Light secondary background     |
| `--ay-paper-raised`      | `#ffffff` | Light cards                    |
| `--ay-ink`               | `#06131d` | Primary text on light          |
| `--ay-ink-2`             | `#3e5566` | Secondary text on light        |
| `--ay-ink-3`             | `#4a6070` | Muted text on light            |
| `--ay-paper-line`        | `#d5e1e8` | Decorative hairlines on light  |
| `--ay-paper-line-strong` | `#6f8697` | Control borders on light       |
| `--ay-teal-ink`          | `#067084` | Brand and accent text on light |
| `--ay-blue-ink`          | `#0a6fb8` | Hover and focus on light       |
| `--ay-emerald-ink`       | `#067f6b` | Secondary brand on light       |

The bright logo colours fail 4.5:1 on paper, so light sections use these darker "ink" versions of the same hues.

### Status

| Status  | On dark   | On light (ink) |
| ------- | --------- | -------------- |
| Success | `#3ddc97` | `#057447`      |
| Warning | `#f5a524` | `#8a5a00`      |
| Error   | `#ff6b5e` | `#b83226`      |
| Info    | `#4fa8ff` | `#1b65b8`      |

Status is never shown by colour alone: `StatusIndicator` and `Badge` always carry a text label.

## 2. Semantic colours

Selected by `data-theme` on any element. `dark` is the default on `<html>`; a section switches with `data-theme="light"`.

| Token                  | Dark                 | Light               | Utility examples           |
| ---------------------- | -------------------- | ------------------- | -------------------------- |
| `--bg`                 | midnight             | paper               | `bg-bg`                    |
| `--bg-secondary`       | deep                 | paper-2             | `bg-bg-secondary`          |
| `--surface`            | surface              | paper-raised        | `bg-surface`               |
| `--surface-elevated`   | elevated             | paper-raised        | `bg-surface-elevated`      |
| `--surface-inverse`    | paper                | midnight            | `bg-surface-inverse`       |
| `--overlay`            | `rgb(3 10 16 / .72)` | `rgb(6 19 29 / .5)` | `bg-overlay`               |
| `--fg`                 | white                | ink                 | `text-fg`                  |
| `--fg-secondary`       | mist                 | ink-2               | `text-fg-secondary`        |
| `--fg-muted`           | muted                | ink-3               | `text-fg-muted`            |
| `--fg-inverse`         | ink                  | white               | `text-fg-inverse`          |
| `--fg-on-brand`        | midnight             | white               | text on solid `bg-brand`   |
| `--fg-on-gradient`     | midnight             | midnight            | text on `bg-gradient-cta`  |
| `--brand`              | cyan                 | teal-ink            | `bg-brand`, `text-brand`   |
| `--brand-hover`        | turquoise            | blue-ink            | `hover:bg-brand-hover`     |
| `--brand-secondary`    | emerald              | emerald-ink         |                            |
| `--brand-tertiary`     | blue                 | blue-ink            |                            |
| `--accent-text`        | turquoise            | teal-ink            | links, eyebrows            |
| `--border`             | line                 | paper-line          | decorative borders         |
| `--border-strong`      | line-strong          | paper-line-strong   | inputs, outline buttons    |
| `--border-brand`       | cyan 42 %            | teal-ink 45 %       | highlighted cards          |
| `--divider`            | mist 14 %            | paper-line          | `Divider`                  |
| `--hover`              | white 6 %            | ink 5 %             | hover fill                 |
| `--pressed`            | white 10 %           | ink 9 %             | active fill                |
| `--selected`           | cyan 16 %            | teal-ink 12 %       | selected rows, brand badge |
| `--focus-ring`         | cyan                 | blue-ink            | `focus-ring` utility       |
| `--success` … `--info` | status (dark)        | status ink          | `text-success`             |
| `--*-subtle`           | status 14 %          | status ink 10 %     | badge fills                |
| `--skeleton`           | mist 10 %            | ink 7 %             | `Skeleton`                 |

Percentages are `color-mix(in oklab, <colour> N%, transparent)`.

## 3. Verified contrast (from `tokens.test.ts`)

| Pair                                                                                   | Requirement | Theme |
| -------------------------------------------------------------------------------------- | ----------- | ----- |
| fg, fg-secondary, fg-muted, accent-text on bg, bg-secondary, surface, surface-elevated | ≥ 4.5:1     | dark  |
| fg, fg-secondary, fg-muted, accent-text, brand on bg, bg-secondary, surface            | ≥ 4.5:1     | light |
| border-strong and focus-ring on every surface                                          | ≥ 3:1       | both  |
| fg-on-brand on brand                                                                   | ≥ 4.5:1     | both  |
| accent-text on the brand badge fill                                                    | ≥ 4.5:1     | both  |
| fg-on-gradient on each gradient stop (emerald, turquoise, cyan, blue)                  | ≥ 4.5:1     | both  |
| Gradient-text stops on the canvas                                                      | ≥ 4.5:1     | both  |
| Status text on surfaces and on its own subtle badge fill                               | ≥ 4.5:1     | both  |

The badge-fill checks approximate `color-mix` with an sRGB mix over the surface. That is close but not identical to the browser's oklab mix; axe in the E2E suite checks the rendered result.

## 4. Gradients, glow and shadow

| Token                        | Value                                                                                                                                         | Utility                    |
| ---------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------- | -------------------------- |
| `--gradient-brand`           | 90°: emerald 0 %, turquoise 35 %, cyan 65 %, blue 100 %                                                                                       | `bg-gradient-brand`        |
| `--gradient-cta`             | 90°: turquoise 0 %, cyan 55 %, blue 100 %                                                                                                     | `bg-gradient-cta`          |
| `--gradient-text`            | Dark: emerald → turquoise → cyan. Light: emerald-ink → teal-ink → blue-ink                                                                    | `text-gradient`            |
| `--gradient-panel`           | Dark: surface tinted with cyan → deep. Light: paper-raised → paper-2                                                                          | `bg-gradient-panel`        |
| `--gradient-announcement`    | 90°: emerald 52 % into deep, turquoise 20 % into deep, deep, cyan 16 % into deep (Prompt 02 header revision; white text ≥4.5:1 on every stop) | `bg-gradient-announcement` |
| `--gradient-ambient-cyan`    | Radial, cyan 34 % → transparent                                                                                                               | `AmbientLight`             |
| `--gradient-ambient-emerald` | Radial, emerald 26 % → transparent                                                                                                            | `AmbientLight`             |
| `--glow-sm`                  | 1 px cyan ring + 18 px soft glow                                                                                                              | `glow-sm`                  |
| `--glow-md`                  | 1 px cyan ring + 40 px soft glow                                                                                                              | `glow-md`                  |
| `--glow-hero`                | 120 px ambient glow                                                                                                                           | `glow-hero`                |
| `--shadow-sm` / `md` / `lg`  | Black elevation shadows                                                                                                                       | `shadow-sm` …              |

Glow comes in three levels and is never stacked. Use `glow-hero` once per page at most.

## 5. Typography

Fonts load through `next/font/google` in `src/app/layout.tsx`, self-hosted at build time with `display: swap`. `--font-display` is Sora; `--font-sans` is Inter and is the body default.

Fluid sizes run from 320 px to 1440 px. Each `text-*` utility sets size, line height and letter spacing together.

| Utility            | Min → max  | Line height | Tracking | Use                          |
| ------------------ | ---------- | ----------- | -------- | ---------------------------- |
| `text-display-2xl` | 40 → 88 px | 1.04        | −0.03em  | Hero headline (one per page) |
| `text-display-xl`  | 36 → 72 px | 1.06        | −0.025em | Section hero                 |
| `text-display-lg`  | 32 → 56 px | 1.08        | −0.022em | Large section titles         |
| `text-heading-xl`  | 28 → 44 px | 1.14        | −0.018em | h2                           |
| `text-heading-lg`  | 24 → 34 px | 1.2         | −0.014em | h3                           |
| `text-heading-md`  | 20 → 26 px | 1.25        | −0.01em  | h4, card titles              |
| `text-heading-sm`  | 18 → 21 px | 1.3         | 0        | h5, small titles             |
| `text-body-lg`     | 17 → 20 px | 1.6         | 0        | Lead paragraphs              |
| `text-body`        | 16 px      | 1.6         | 0        | Body                         |
| `text-body-sm`     | 14 px      | 1.5         | 0        | Secondary text               |
| `text-caption`     | 13 px      | 1.45        | 0        | Captions, meta               |
| `text-micro`       | 12 px      | 1.35        | 0        | Eyebrows, badges             |

Other type tokens:

- Leading: `tight` 1.1, `snug` 1.3, `normal` 1.5, `relaxed` 1.65.
- Tracking: `tighter` −0.03em, `tight` −0.015em, `normal` 0, `wide` 0.04em, `eyebrow` 0.18em.
- Measure: `measure-narrow` 42ch, `measure` 62ch, `measure-wide` 76ch.

Uppercase is reserved for `Eyebrow` and `Badge`. Headings use sentence case.

## 6. Layout

| Token             | Value                                                                                       |
| ----------------- | ------------------------------------------------------------------------------------------- |
| Breakpoints       | base 320 · `xs` 375 · `sm` 430 · `md` 768 · `lg` 1024 · `xl` 1280 · `2xl` 1440 · `3xl` 1920 |
| Containers        | `prose` 672 · `sm` 640 · `md` 768 · `lg` 1024 · `xl` 1280 · `2xl` 1440 px                   |
| `--layout-gutter` | 16 → 40 px (fluid)                                                                          |
| `--section-y-sm`  | 48 → 80 px                                                                                  |
| `--section-y`     | 64 → 128 px                                                                                 |
| `--section-y-lg`  | 80 → 160 px                                                                                 |
| `--header-height` | 72 px                                                                                       |
| `--sidebar-width` | 256 px (collapsed 72 px), reserved for HQ                                                   |
| `--touch-target`  | 44 px                                                                                       |
| Spacing           | Tailwind's 4 px base (`--spacing: 0.25rem`), left in place                                  |

## 7. Radius

| Utility         | Value  | Use                    |
| --------------- | ------ | ---------------------- |
| `rounded-xs`    | 4 px   | Checkboxes, tags       |
| `rounded-sm`    | 6 px   | Small controls         |
| `rounded-md`    | 10 px  | Inputs, buttons        |
| `rounded-lg`    | 16 px  | Cards                  |
| `rounded-xl`    | 20 px  | Large cards, modals    |
| `rounded-panel` | 24 px  | Layered panels         |
| `rounded-pill`  | 9999px | Pills, badges, avatars |

## 8. Motion

| Token                | CSS                             | JS (`animations/tokens.ts`) |
| -------------------- | ------------------------------- | --------------------------- |
| `--duration-instant` | 120 ms                          | `duration.instant` 0.12     |
| `--duration-fast`    | 200 ms                          | `duration.fast` 0.2         |
| `--duration-base`    | 320 ms                          | `duration.base` 0.32        |
| `--duration-slow`    | 560 ms                          | `duration.slow` 0.56        |
| `--duration-slower`  | 900 ms                          | `duration.slower` 0.9       |
| `--ease-standard`    | `cubic-bezier(0.2, 0, 0, 1)`    | `ease.standard`             |
| `--ease-emphasized`  | `cubic-bezier(0.16, 1, 0.3, 1)` | `ease.emphasized`           |
| `--ease-exit`        | `cubic-bezier(0.4, 0, 1, 1)`    | `ease.exit`                 |

- Distances: 8, 16 and 28 px. Stagger gaps: 0.04, 0.07 and 0.12 s.
- CSS animations: `animate-shimmer`, `animate-gradient-shift`, `animate-spin`, `animate-wave-drift` and `animate-ping`.
- Keyframes for Radix open/close: fade, scale, pop, slide, expand and collapse.

Presets are described in [DESIGN_SYSTEM](DESIGN_SYSTEM.md) §6.

## 9. Z-index and focus

| Token          | Value |
| -------------- | ----- |
| `--z-base`     | 0     |
| `--z-raised`   | 10    |
| `--z-sticky`   | 100   |
| `--z-dropdown` | 200   |
| `--z-overlay`  | 300   |
| `--z-modal`    | 400   |
| `--z-toast`    | 500   |
| `--z-tooltip`  | 600   |

The focus ring is a 2 px outline in `--focus-ring` with a 2 px offset. A global `:focus-visible` rule in `globals.css` applies it to every focusable element, for keyboard focus only. The `focus-ring` utility applies the same outline where a component needs it on another state, for example `group-focus-visible:`.
