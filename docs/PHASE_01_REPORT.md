# Phase 01 Report: Brand Design System

|        |                                                                                |
| ------ | ------------------------------------------------------------------------------ |
| Date   | 2026-12-04                                                                     |
| Status | **Built and verified. Waiting for founder approval.** Phase 02 has not started |

## 1. Implemented

- **Next.js 16.5 app** with strict TypeScript, ESLint, Prettier, Vitest, Playwright + axe, the `pnpm check` pipeline and a secret scan.
- **Logo** (`Logo`) rendered from the original supplied files, with no background box, on dark and light surfaces.
- **Colour system** sampled from the logo:
  - primitives and semantic tokens for dark and light themes
  - gradients, borders, hover/pressed/selected states, focus ring
  - status colours
  - every contrast pair tested in code
- **Typography:** Sora (display) and Inter (body), self-hosted with `next/font`; a fluid 12-step scale from 320 to 1440 px.
- **Tokens** for colour, typography, spacing, layout, containers, grid, breakpoints, radius, borders, shadows, gradients, glow, animation, z-index, focus and transitions. They live in `src/design-system/tokens`, and Tailwind defaults are removed.
- **Components:**
  - **Foundation:** Container, Section, Stack, Grid, Divider, Spacer, Surface, GradientBackground
  - **Typography:** Display, Heading, Paragraph, Eyebrow, Caption, Label
  - **Buttons:** Primary, Secondary, Outline, Ghost, Icon, Link
  - **Navigation:** Navbar, AnnouncementBar, DesktopNavigation, MobileNavigation, MegaMenu, Breadcrumbs
  - **Cards:** Base, Service, Industry, Portfolio, Testimonial, Insight, Feature
  - **Interaction:** Modal, Drawer, Dropdown, Tooltip, Accordion, Tabs, Carousel, Toast, Popover
  - **Forms:** Input, Textarea, Select, Checkbox, Radio, Switch, FormField, FormError
  - **Data:** Badge, Avatar, StatusIndicator, ProgressBar, Skeleton, EmptyState
  - Details in [COMPONENT_CATALOG](COMPONENT_CATALOG.md).
- **Brand visuals:** FlowWave, AmbientLight, GeometricMotif, GlowFrame, LayeredPanel, GradientText.
- **Motion presets** with `motion`: fade in, fade up, slide in, scale reveal, stagger, hover lift, gradient movement and scroll reveal. Reduced motion is respected, and nothing scroll-jacks.
- **Routes:**
  - `/`: holding page
  - `/design-system`: dev-only showcase
  - `/portal`, `/workspace`, `/hq`, `/hq/ai`: reserved, dev-only notices
  - All routes except `/` return 404 in production. All are `noindex`.
- **Docs:**
  - **New:** BRAND_ASSET_INVENTORY, DESIGN_SYSTEM, DESIGN_TOKENS, COMPONENT_CATALOG, RESPONSIVE_GUIDELINES, ACCESSIBILITY_GUIDELINES, this report.
  - **Updated:** DESIGN_SYSTEM_PLAN, APPLICATION_STRUCTURE, TECHNICAL_ARCHITECTURE (amendments), DEVELOPMENT_ROADMAP (decision status), LOCAL_SETUP, README, plus the `design/`, `tests/` and `scripts/` READMEs.

## 2. Verified (commands actually run)

The final run was `$env:E2E_PORT=3200; node scripts/check.mjs`, which exited 0:

| Gate                             | Result                                                                                      |
| -------------------------------- | ------------------------------------------------------------------------------------------- |
| Secret scan                      | Passed: 144 files, no credentials found                                                     |
| Prettier check                   | Passed                                                                                      |
| Typecheck (`tsc --noEmit`)       | Passed: 0 errors                                                                            |
| ESLint                           | Passed: 0 problems                                                                          |
| Unit tests (Vitest)              | 6 files, 52 tests passed (token contrast and sync, `cn`, Button, FormField, Carousel, Logo) |
| Production build                 | Passed: 7 routes, static                                                                    |
| Production smoke                 | `/` 200; `/design-system`, `/portal`, `/workspace`, `/hq`, `/hq/ai` 404                     |
| E2E + axe (Playwright, Chromium) | 59 of 59 passed                                                                             |

**The E2E suite covers:**

- **Pages.** No console errors on any route. axe with the WCAG 2.0/2.1/2.2 A and AA tags. One `h1` per page. `noindex`.
- **Fonts and logo.** Sora and Inter load and apply. Logo files return 200. No failed asset requests.
- **Keyboard.** Skip link, modal focus trap, dropdown, tabs, form-error focus, and a visible focus indicator on every element tabbed through.
- **Responsive.** At 320, 375, 430, 768, 1024, 1280, 1440 and 1920 px: no horizontal scroll, content inside the viewport, targets of at least 24 px. The drawer is used below 1024 px and the mega menu from 1024 px.
- **Motion.** Under reduced motion, content shows at rest and animations take 0.01 ms or less. With full motion, reveals end fully visible. No scroll-jacking.

**Fixes made during verification** (timing only; no assertion was weakened):

1. **Timeouts.** The first full run had 8 timeouts: 3 workers rendering the large showcase on one dev server took over 60 s per page. All 8 passed when re-run alone. Changed to 2 workers and a 120 s budget.
2. **Hydration race.** The next run had 3 failures: the dropdown and drawer tests acted before React hydration, and the asset check counted an aborted request for Next's own dev-overlay font. `open()` now waits for hydration, and the asset check skips `/__nextjs` dev tooling.
3. **Stopped dev server.** One run broke when the shared dev server on port 3000 was stopped mid-run. The final run used `E2E_PORT=3200`, so Playwright managed its own server.

E2E also passed twice in a row on its own after fix 2.

## 3. Not verified

- **Real devices.** iOS Safari and Android Chrome were not tested. Firefox and WebKit were not run; E2E is Chromium only.
- **Manual accessibility checks.** No screen-reader passes (NVDA, VoiceOver). No checks at 200 % or 400 % zoom, or in Windows forced-colors mode.
- **Performance.** No Lighthouse or Web Vitals measurement. That budget belongs to Phase 04.
- **Light-theme logo at small sizes.** It is rendered by a filter from the supplied JPG. It was checked visually, but not pixel-compared against an official file, because none exists.

## 4. Known limitations

- **Logo source.** The logo is rendered from JPGs through an SVG colour filter. It is sharp up to about 2× navbar size; large hero use needs SVG masters.
- **No favicon or app icon.** These need a mark-only file.
- **Light logo.** The supplied light version of the full (stacked) logo is unusable, so the stacked logo works on dark surfaces only.
- **Moved to Phase 02:** env validation and the logger. Phase 01 has no server code that would use them.
- **shadcn/ui not used.** Radix is used directly instead; recorded in TECHNICAL_ARCHITECTURE amendments.
- **No version history or backup.** Git was declined (FD-14). See LOCAL_SETUP §8.
- **`AGENTS.md` in the project root** is written by `next dev` itself (Next.js agent notes). It is not a project rule file.
- **Showcase sample text** (navigation labels, card copy, a sample testimonial) is clearly labelled as samples and exists only on the dev-only showcase.

## 5. Dependencies (all added in Phase 01; exact pins)

| Package                                              | Version                              | Why                                                                                                                   |
| ---------------------------------------------------- | ------------------------------------ | --------------------------------------------------------------------------------------------------------------------- |
| next, react, react-dom                               | 16.5.0, 19.3.1, 19.3.1               | The application framework (AD-01)                                                                                     |
| radix-ui                                             | 1.8.1                                | Accessible primitives: dialog, menu, select, tabs, accordion, tooltip, popover, toast, navigation menu, form controls |
| motion                                               | 14.14.0                              | Motion presets (`motion/react`)                                                                                       |
| class-variance-authority                             | 0.7.1                                | Typed component variants                                                                                              |
| clsx, tailwind-merge                                 | 2.1.1, 3.7.3                         | Class composition with conflict resolution (`cn`)                                                                     |
| lucide-react                                         | 1.87.0                               | Icons                                                                                                                 |
| tailwindcss, @tailwindcss/postcss                    | 4.3.5                                | Styling and the token pipeline                                                                                        |
| typescript, @types/*                                 | 6.0.3                                | Strict typing                                                                                                         |
| eslint, eslint-config-next, prettier                 | 9.39.5, 16.5.0, 3.10.2               | Lint and format gates                                                                                                 |
| vitest, jsdom, @testing-library/react, dom, jest-dom | 5.1.2, 31.0.1, 16.3.3, 10.4.2, 8.0.0 | Unit and component tests                                                                                              |
| @playwright/test, @axe-core/playwright               | 1.65.2, 4.14.1                       | E2E and automated accessibility                                                                                       |

Considered and not added: `@testing-library/user-event` (`fireEvent` is enough), Sonner (Radix Toast covers it), the shadcn CLI.

## 6. Missing assets (founder action)

1. The 16th section reference, or confirmation that `01a` + `01b` count as two (FD-16).
2. SVG masters of the full logo, the wordmark and the mark alone.
3. A working light version of the full logo.
4. Official colour values, if the designer has them.
5. Approval of the status colours amber `#f5a524` and coral `#ff6b5e` (FD-15).

## 7. How to start

```powershell
cd "C:\Users\adity\Downloads\Ayava website V2"
```

```powershell
pnpm install
```

```powershell
pnpm dev
```

Then open:

- http://localhost:3000/design-system for the showcase
- http://localhost:3000 for the holding page

To run every gate:

```powershell
pnpm check
```
