# Design System Plan

|        |                                                                                                                                                        |
| ------ | ------------------------------------------------------------------------------------------------------------------------------------------------------ |
| Phase  | 00 (planning). Built in Phase 01                                                                                                                       |
| Date   | 2026-12-04                                                                                                                                             |
| Status | **Implemented in Phase 01.** Where this plan and the Phase 01 docs differ, [DESIGN_SYSTEM](DESIGN_SYSTEM.md) and [DESIGN_TOKENS](DESIGN_TOKENS.md) win |

## Phase 01 outcome (2026-12-04)

This plan was written before the logo was supplied. Phase 01 changed it as follows:

| Plan                                                         | Implemented                                                                                                                               | Why                                                                                                  |
| ------------------------------------------------------------ | ----------------------------------------------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------- |
| Provisional palette sampled from the references (§2)         | Palette sampled from the supplied logo files ([BRAND_ASSET_INVENTORY](BRAND_ASSET_INVENTORY.md) §2, [DESIGN_TOKENS](DESIGN_TOKENS.md) §1) | The logo is the source of truth (FD-02)                                                              |
| shadcn variable names (`--background`, `--primary`, …)       | Ayava semantic names (`--bg`, `--fg`, `--brand`, …) with dark and light themes                                                            | No shadcn CLI was used; components are built directly on Radix, so the shadcn names bring no benefit |
| Typeface shortlist (§3)                                      | **Sora + Inter** (option A)                                                                                                               | Founder decision FD-04                                                                               |
| Breakpoints 360 / 640 / 768 / 1024 / 1280 / 1536 / 1920 (§4) | 320 / 375 / 430 / 768 / 1024 / 1280 / 1440 / 1920                                                                                         | The Phase 01 brief names these widths                                                                |
| Tokens in `src/styles/tokens.css` (§10)                      | `src/design-system/tokens/tokens.css` + `theme.css`                                                                                       | Matches the `src/design-system` structure in the brief                                               |
| Layer 1 "shadcn/ui, restyled" (§6)                           | Radix UI primitives with Ayava styling, written by hand                                                                                   | Same accessibility behaviour, fewer generated files                                                  |
| Sonner for toasts                                            | Radix Toast                                                                                                                               | Radix is already a dependency; no extra package                                                      |
| Warning and error colours proposed for approval              | Amber `#f5a524` and coral `#ff6b5e` on dark, darker inks on light                                                                         | Needed for status states; listed for founder review in the Phase 01 report                           |

Layers 3 and 4 of §6 (HQ app components, CMS site sections) are still planned for their own phases.

## 1. Visual direction

The approved direction is **premium, futuristic, cinematic, editorial, technology-led, enterprise quality**. Three references were reviewed in detail: the AI-Powered Growth Hero, the Neon Navigation Header and the Neon Mega Footer. Ten more are listed in `design/references/README.md`. What they establish:

| Element         | What the references show                                                                                      | How the system encodes it                                                                      |
| --------------- | ------------------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------- |
| Ground          | Near-black midnight navy, never pure black                                                                    | `--color-midnight` page background; `--color-deep` raised surfaces                             |
| Light           | Cyan and turquoise light sources: a sweeping glow wave and soft bloom behind key objects                      | A small set of named glow and gradient tokens; used sparingly (one hero light source per view) |
| Accent gradient | Emerald → turquoise → cyan → electric blue (logo swoosh, primary buttons, underline under "AI-Powered")       | `--gradient-brand` (and a short two-stop variant for small elements)                           |
| Containers      | Thin luminous borders (1 px cyan at low opacity), large radii on bars and pills, deep translucent fills       | `--border-glow`, `--radius-pill`, `--radius-panel`, surface tokens                             |
| Typography      | Bold geometric sans for display; clean sans for body; the wordmark is wide-tracked capitals                   | Display/body pair (§3); tracking tokens for eyebrow labels                                     |
| Composition     | Asymmetric hero (copy left, product visual right), floating labelled chips, a mega footer with an action band | Section templates vary: split, full-bleed, bento, editorial column, band (§7)                  |

**What we avoid:** generic agency templates; identical card grids section after section; random multicolour gradients; glassmorphism everywhere; glow on every element; stock 3D blobs; a visual identity that drifts from the logo.

## 2. Colour (provisional values, superseded: see DESIGN_TOKENS)

The founder named eight brand colours, and **the original logo is the source of truth**. No flat logo file was found (only a 3D model), so the values below were **sampled from pixels of the design references** on 2026-12-04. They are a starting point and are replaced by the logo's official values (FD-02).

| Token               | Brand name    | Provisional value                       | Sampled from                                 | Role                                   |
| ------------------- | ------------- | --------------------------------------- | -------------------------------------------- | -------------------------------------- |
| `--color-midnight`  | Midnight Navy | `#00111E`                               | Header and hero background                   | Page background                        |
| `--color-deep`      | Deep Navy     | `#031622` (also `#001626`, `#002634`)   | Hero cards, outline-button fill, footer band | Surfaces, cards, inputs                |
| `--color-cyan`      | Electric Cyan | `#00DCFC`                               | Centre of the primary button                 | Primary actions, focus ring, links     |
| `--color-turquoise` | Turquoise     | `#03E3DC` (`#00FAEF` at the bright end) | Announcement highlight text, button start    | Highlights, active states              |
| `--color-emerald`   | Emerald Green | `#02F49A` (deep variant `#007859`)      | Logo swoosh, announcement bar start          | Gradient start, success, growth        |
| `--color-blue`      | Electric Blue | `#00A1FD`                               | Primary button end                           | Gradient end, data visualisation       |
| `--color-white`     | White         | `#FFFFFF`                               | Headlines                                    | Primary text                           |
| `--color-mist`      | Mist Grey     | `#98A0A8`                               | Hero body copy                               | Secondary text, borders at low opacity |

Semantic tokens are mapped onto these, so components never use brand names directly: `--background`, `--foreground`, `--muted-foreground`, `--primary`, `--primary-foreground`, `--accent`, `--border`, `--ring`, `--success`, `--warning`, `--destructive`, `--chart-1…5`. These are shadcn's variable names, so restyled primitives pick them up automatically. Warning and destructive colours are not in the brand palette. They are proposed in Phase 01 (amber and coral, tuned to the navy ground) for approval.

**Contrast check (WCAG 2.2, computed from the provisional values):**

| Pair                                   | Ratio                  | Use                                                         |
| -------------------------------------- | ---------------------- | ----------------------------------------------------------- |
| White on midnight                      | 19.1 : 1               | Headlines, body: passes AAA                                 |
| Mist on midnight / on deep             | 7.2 / 6.9 : 1          | Secondary text: passes AA, near AAA                         |
| Cyan / turquoise / emerald on midnight | 11.5 / 11.9 / 13.1 : 1 | Accent text, links: pass                                    |
| Electric blue on midnight              | 6.8 : 1                | Passes AA for text                                          |
| **Midnight text on cyan button**       | 11.5 : 1               | Primary button label: passes (as in the references)         |
| **White text on cyan / on blue**       | 1.7 / 2.8 : 1          | **Fails.** White labels on bright gradients are not allowed |

Rule: bright fills (cyan, turquoise, emerald, gradients) always carry midnight-navy text.

## 3. Typography (decided: Sora + Inter, FD-04)

The references use a bold geometric sans for headlines (high x-height, round forms) and a neutral sans for body text. The exact fonts in the references are not identifiable with certainty, so this is a **shortlist for the founder**. All are open-licensed (OFL) and self-hosted with `next/font`, so there are no third-party font requests at runtime:

| Option          | Display           | Body        | Character                                                                                                                       |
| --------------- | ----------------- | ----------- | ------------------------------------------------------------------------------------------------------------------------------- |
| A (recommended) | **Sora**          | **Inter**   | Geometric and technical, closest to the references' headline shapes; Inter is highly legible at small sizes in dense HQ screens |
| B               | **Outfit**        | **Manrope** | Rounder and friendlier; slightly more editorial                                                                                 |
| C               | **Space Grotesk** | **Inter**   | More distinctive and "engineered"; quirkier letterforms                                                                         |

Scale (fluid, `clamp()`-based): display-2xl down to caption, nine steps, with line heights and tracking per step. Eyebrow labels use uppercase with wide tracking, echoing the wordmark. Body text is 16 px minimum on the site and 14 px minimum in dense HQ tables.

## 4. Other tokens

| Group            | Plan                                                                                                                                                                                  |
| ---------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Spacing          | 4 px base: 4, 8, 12, 16, 24, 32, 48, 64, 96, 128, 160. Section rhythm from the large steps                                                                                            |
| Radius           | `sm` 6, `md` 10, `lg` 16, `panel` 24, `pill` 9999. The references use pill buttons and large rounded bars                                                                             |
| Borders          | 1 px hairline at low-opacity mist; `--border-glow` 1 px cyan at about 35 % opacity for featured containers                                                                            |
| Glow / elevation | Three levels only: `glow-sm` (focus and hover), `glow-md` (featured card), `glow-hero` (one per view). Implemented with box-shadow and blurred pseudo-elements, never stacked filters |
| Gradients        | `--gradient-brand` (emerald → turquoise → cyan → blue), `--gradient-cta` (turquoise → cyan → blue), `--gradient-text` for one highlighted phrase per headline                         |
| Motion           | Durations 120 / 200 / 320 / 560 / 900 ms; easings `standard`, `emphasised` and `exit`; distance tokens for reveal offsets                                                             |
| Breakpoints      | Superseded: 320 (base), 375, 430, 768, 1024, 1280, 1440, 1920. See RESPONSIVE_GUIDELINES                                                                                              |
| Z-index          | Named layers: base, sticky, dropdown, overlay, modal, toast                                                                                                                           |

## 5. Motion principles

1. Motion explains (reveal hierarchy, show cause and effect). It never decorates for its own sake.
2. One signature moment per page, such as the hero light wave. Everything else is quiet: short fades and small translations.
3. `prefers-reduced-motion` is respected everywhere through `MotionConfig reducedMotion="user"` and CSS media queries. Reduced motion keeps opacity changes and removes movement.
4. Only `transform` and `opacity` are animated. Nothing causes layout shift (CLS ≤ 0.1).
5. `motion` loads through `LazyMotion` in small client components. Static content stays server-rendered.

## 6. Components

**Layer 1: primitives (shadcn/ui, restyled).** Button, Input, Textarea, Select, Checkbox, Radio, Switch, Label, Form (with Zod), Dialog, Sheet, Popover, Tooltip, DropdownMenu, NavigationMenu, Tabs, Accordion, Badge, Avatar, Card, Table, Skeleton, Toast (Sonner), Command, Calendar and Date Picker, Breadcrumb, Pagination, Progress, Separator, ScrollArea. They are generated with the shadcn CLI and then rewritten to Ayava tokens. Radix accessibility behaviour is kept, the default shadcn look is not.

**Layer 2: brand components.** GlowFrame, GradientText, Eyebrow, SectionHeading, AnnouncementBar, SiteHeader with MegaMenu, MobileNav, MegaFooter with ActionBand, CTAButton (primary gradient and outline-glow), FloatingChip, LightWave (the signature background), MediaFrame, VerifiedStat (renders only with a verified record), LogoWall (verified clients only), EmptyState, ErrorState.

**Layer 3: app components (HQ and portal).** AppShell (sidebar, top bar), PageHeader, DataTable (sorting, filters, pagination, bulk actions), FilterBar, KanbanBoard, Timeline, StatTile, ChartFrame, FormSection, ApprovalPanel, FileList, CommentThread, CommandPalette, NotificationCenter. HQ uses the same tokens at higher density, with less glow and more information hierarchy.

**Layer 4: site sections, rendered from CMS section types.** Hero (split, with a product visual), ServicesGrid, Process, Industries, CaseStudyFeature, Insights, CTA band, FAQ, Contact. Each section type has two or three layout variants, so pages do not repeat one composition.

Every component ships with keyboard support, visible focus (cyan ring at 2 px plus offset), labels, a reduced-motion path, a unit test and an entry in the design-system preview route.

## 7. Layout variety (so sections do not repeat)

| Pattern                       | Use                                        |
| ----------------------------- | ------------------------------------------ |
| Split (copy / visual)         | Hero, service intros                       |
| Full-bleed band               | CTA, announcement, metrics (verified only) |
| Bento grid (mixed tile sizes) | Services overview, capabilities            |
| Editorial column + aside      | Insights articles, case-study narrative    |
| Horizontal rail               | Industries, related work                   |
| Stepped timeline              | Process, roadmap                           |

A page may not use the same pattern twice in a row.

## 8. Reference interpretation rules (content integrity)

The references are AI-generated layout studies. They contain content that must **not** be published unless the founder verifies it:

| In the references                                                                                            | Treatment                                                                                                                                                                             |
| ------------------------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| "500+ Brands Grown", "10+ Industry Awards", "98% Client Satisfaction", "15+ Core Services"                   | Layout slot kept as `VerifiedStat`; hidden until real, sourced numbers exist                                                                                                          |
| "Trusted by leading brands and enterprises" with Microsoft, AWS, Adobe, Shopify, Meta, Google, HubSpot logos | **Not used.** Third-party logos imply client relationships. Only verified clients with permission appear, or tool/partner logos honestly labelled as "Tools we work with" if approved |
| Dashboard figures (12.4M impressions, ₹4.2M revenue, +247 %, 7.9x ROAS)                                      | The product visual may show an illustrative UI only if it is clearly labelled as illustrative, or uses neutral sample data without currency or achievement claims                     |
| Phone `+91 74568 92345`, `hello@ayavacreatives.com`, PIN 248001, office hours                                | Unverified; not used until confirmed (FD-07). All contact data comes from CMS site settings                                                                                           |
| "Launch Offer: Free Digital Marketing Audit + Strategy Plan"                                                 | Confirmed real by the founder on 2026-12-05 (FD-08); shown in the announcement bar                                                                                                    |
| "We're Hiring" badge, "Download Company Profile", "Watch How We Work (2 min)", webinars, videos              | Rendered only when the role, file or video actually exists, never as a dead button                                                                                                    |
| "Refund Policy", the "India (IN)" locale switcher                                                            | Only if a real policy or locale exists                                                                                                                                                |
| Typo "Clook a Strategy Call" (announcement bar)                                                              | Corrected to "Book a Strategy Call"                                                                                                                                                   |

## 9. Theming

Dark is the brand default for the site, portal and HQ. A light HQ theme for long working sessions is optional and decided later; tokens are structured so it is a variable swap, not a rewrite.

## 10. Phase 01 deliverables (design system)

`src/styles/tokens.css` with all tokens; Tailwind v4 `@theme` mapping; self-hosted fonts; restyled layer-1 primitives; the first brand components (GlowFrame, GradientText, Eyebrow, SectionHeading, CTAButton, LightWave, EmptyState); a dev-only design-system preview route (404 in production) with axe checks; contrast tests that fail the build if a token pair drops below AA.
