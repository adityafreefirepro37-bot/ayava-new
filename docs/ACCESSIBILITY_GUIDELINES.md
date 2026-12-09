# Accessibility Guidelines

Target: **WCAG 2.2 level AA** on every public page, the portal, the workspace and HQ. This document covers what the design system guarantees and what each new page must still do.

## 1. What the design system guarantees

| Area                        | Guarantee                                                                                                                                                                                                                             | Where it is enforced                                                                                      |
| --------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | --------------------------------------------------------------------------------------------------------- |
| Colour contrast             | Text tokens ≥ 4.5:1 and borders/focus ≥ 3:1 on every surface, in both themes. Gradient text, brand fills, badges and status colours included.                                                                                         | `tokens.test.ts` (unit), axe `color-contrast` (E2E)                                                       |
| Focus visible               | One 2 px focus outline in `--focus-ring` on every focusable element, keyboard only (`:focus-visible`). Never removed.                                                                                                                 | `globals.css`; `keyboard.spec.ts` tabs through the showcase and fails on any element without an indicator |
| Focus not obscured (2.4.11) | `scroll-padding-top` and `scroll-mt-16` keep focused and anchored content clear of the sticky header.                                                                                                                                 | `globals.css`, `ShowcaseSection`                                                                          |
| Skip link                   | First tab stop; jumps to `<main id="main">`.                                                                                                                                                                                          | `SkipLink`; `keyboard.spec.ts`                                                                            |
| Keyboard                    | Every control works with the keyboard. Dialogs trap focus and return it; menus, tabs, radios and selects use arrow keys; Escape closes overlays.                                                                                      | Radix primitives; `keyboard.spec.ts`                                                                      |
| Target size (2.5.8)         | Every target is ≥ 24 × 24 px; primary controls are 44 px.                                                                                                                                                                             | `responsive.spec.ts` at 8 widths                                                                          |
| Names and roles             | Icon-only buttons require `label`. Modal and Drawer require `title`. ProgressBar requires `label`. Carousel requires `label`.                                                                                                         | TypeScript (props are required)                                                                           |
| Forms                       | Labels are always visible. Errors are linked with `aria-describedby`, flagged with `aria-invalid`, announced through a live region, and focus moves to the first invalid field. Required fields are marked in text, not colour alone. | `FormField`, `FormError`; `form-field.test.tsx`, `keyboard.spec.ts`                                       |
| Status                      | Never colour alone: `StatusIndicator`, `Badge` and `FormError` always include text.                                                                                                                                                   | Components                                                                                                |
| Motion                      | `prefers-reduced-motion` respected: reveals show at rest with no movement, and CSS animations and transitions drop to 0.01 ms. No autoplaying carousels; no scroll-jacking; nothing flashes.                                          | `globals.css`, `MotionProvider`; `motion.spec.ts`                                                         |
| Decorative visuals          | Waves, glows, grids, ambient light and spacers are `aria-hidden` and `pointer-events-none`.                                                                                                                                           | `visual/*`                                                                                                |
| External links              | Announced as "(opens in a new tab)".                                                                                                                                                                                                  | `TextLink external`                                                                                       |
| Language and titles         | `<html lang="en">`; every page has a unique `<title>` and exactly one `<h1>`.                                                                                                                                                         | `layout.tsx`; `pages.spec.ts`                                                                             |
| Zoom and reflow             | Text in `rem`; layout reflows at 320 px with no horizontal scroll; zoom is not blocked.                                                                                                                                               | `responsive.spec.ts`                                                                                      |

## 2. Rules for building pages (Phase 02 onward)

1. **One `<h1>` per page.** Heading levels must not skip. `Heading` requires `as`, so choose the level from the outline and the size from the design.
2. **Landmarks.** Use `header` (Navbar), `main#main`, `footer`, and `nav` with a distinct `aria-label` when there is more than one. Give each `Section` that has a heading `aria-labelledby`.
3. **Links vs buttons.** Navigation is an `<a>` (`next/link`); actions are a `<button>`. Never put `onClick` on a `div`. Use `Button asChild` for a link styled as a button.
4. **Link text** makes sense out of context. "View the case study: <project name>" is fine; a bare "Read more" needs sr-only context.
5. **Images.** Informative images get alt text that says what they show. Decorative images get `alt=""`. Logos inside a home link use `alt=""` because the link has the name. Client logos (once verified) use the client's name.
6. **Colour.** Use semantic tokens only; the contrast tests cover them. Text over photos or gradients needs a scrim or a tested pair.
7. **Uppercase** only for eyebrows and badges, never for sentences.
8. **Motion.** Use `Reveal`/`Stagger`, or `motion` with the presets. Animate only `opacity` and `transform`. Anything that moves for more than 5 seconds needs a pause control (2.2.2). Never animate on scroll in a way that changes scroll speed or position.
9. **Time limits.** Toasts are never the only place information appears. No session time-outs without a warning.
10. **Forms.** Use `FormField` for every control and validate on submit, not on every keystroke. Keep entered values after an error. Use `autocomplete` attributes for personal data (1.3.5). Do not ask for information already given in the same flow (3.3.7, redundant entry).
11. **Authentication (later phases).** No cognitive tests: allow paste and password managers (3.3.8).
12. **Dragging (HQ).** Any drag interaction, such as a kanban board, needs a single-pointer or keyboard alternative (2.5.7).
13. **Consistent help (3.2.6).** Contact and help links stay in the same place on every page.

## 3. How it is tested

| Check                                              | Tool                                                         | Scope                                                            |
| -------------------------------------------------- | ------------------------------------------------------------ | ---------------------------------------------------------------- |
| Automated rules (WCAG 2.0, 2.1, 2.2 A and AA tags) | axe-core via `@axe-core/playwright`                          | Every route, including the showcase with all components rendered |
| Token contrast                                     | Vitest (`tokens.test.ts`)                                    | Every semantic pair, both themes                                 |
| Keyboard paths                                     | Playwright (`keyboard.spec.ts`)                              | Skip link, modal, dropdown, tabs, form errors, focus visibility  |
| Target size and reflow                             | Playwright (`responsive.spec.ts`)                            | 8 viewport widths                                                |
| Reduced motion                                     | Playwright with `reducedMotion: "reduce"` (`motion.spec.ts`) | Reveals at rest; animation durations                             |
| Component semantics                                | Vitest + Testing Library                                     | Button, FormField, Carousel, Logo                                |

**Automated checks do not cover everything.** Before each public release, also do these by hand:

- NVDA + Firefox and VoiceOver + Safari on the key journeys
- 200 % and 400 % zoom
- Windows High Contrast / forced-colors mode
- keyboard-only use of a full journey

None of these were done in Phase 01.
