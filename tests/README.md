# tests

- `setup.ts`: Vitest setup (jest-dom matchers, cleanup, browser API stubs for jsdom).
- `e2e/`: Playwright end-to-end and accessibility tests (Chromium, with axe-core).
  - `pages.spec.ts`: every route loads without console errors, passes axe (WCAG 2.2 AA tags), has one `h1` and a title, and reserved routes are noindex.
  - `brand.spec.ts`: Sora and Inter load and apply, logo files load, no failed requests, tokens are applied.
  - `keyboard.spec.ts`: skip link, modal focus trap, dropdown, tabs, form error focus, visible focus indicators.
  - `responsive.spec.ts`: 320 to 1920 px; no horizontal scroll, content inside the viewport, 24 px targets, navigation switch at 1024 px.
  - `motion.spec.ts`: reduced motion shows content at rest; full motion reveals; no scroll-jacking.

Unit tests sit next to the code they test (`*.test.ts(x)`).

```powershell
pnpm test          # unit (Vitest)
pnpm test:e2e      # E2E + axe (starts the dev server if one is not running)
```
