# Responsive Guidelines

Mobile first. Styles start at 320 px and add complexity upward. Tokens are in [DESIGN_TOKENS](DESIGN_TOKENS.md) §6.

## 1. Breakpoints

| Width   | Prefix | Target                                                                   |
| ------- | ------ | ------------------------------------------------------------------------ |
| 320 px  | (none) | Smallest phones; the base styles                                         |
| 375 px  | `xs:`  | Standard phones                                                          |
| 430 px  | `sm:`  | Large phones                                                             |
| 768 px  | `md:`  | Tablets portrait; two-column layouts start                               |
| 1024 px | `lg:`  | Tablets landscape, small laptops; desktop navigation and mega menu start |
| 1280 px | `xl:`  | Laptops; the default container width                                     |
| 1440 px | `2xl:` | Desktop; the fluid type scale reaches its maximum                        |
| 1920 px | `3xl:` | Large desktop; content stays at 1280–1440 px with more breathing room    |

Breakpoints are defined in `rem`, so they follow the user's browser font size.

## 2. Rules

1. **No horizontal scroll at any width from 320 px.** The E2E suite checks the showcase and every route at all eight widths.
2. **Fluid first, breakpoints second.** Type, gutters and section padding use `clamp()` tokens, so most sizes need no breakpoint at all. Add a breakpoint only when the layout itself changes.
3. **Content width.** Wrap sections in `Container`: 1280 px by default, `wide` for 1440 px, `prose` for long text. At 1920 px the content does not stretch; ambient visuals fill the extra space.
4. **Grids collapse predictably.** `Grid columns="3"` is 1 → 2 (`md`) → 3 (`lg`). `columns="4"` is 1 → 2 (`sm`) → 4 (`lg`). `columns="12"` is 4 → 8 → 12.
5. **Navigation.** Below 1024 px, a menu button opens `MobileNavigation`, a drawer with accordion groups. From 1024 px, `DesktopNavigation` shows with mega menus. Both use the same `NavItem[]` data. The mobile drawer closes by itself when the viewport crosses 1024 px.
6. **Touch targets.** At least 24 × 24 px everywhere; primary controls are 44 px. `Button size="sm"` grows to 44 px on coarse pointers. Spacing between small links keeps their 24 px target areas apart.
7. **Text.** Body text never drops below 16 px. Line length is limited with `measure` (62ch). Long words and URLs in user content must wrap (`break-words`).
8. **Images.** Use `next/image` with `sizes` that match the grid, and keep the aspect ratio from the `CardMedia` frame. Never scale an image above its intrinsic size. The JPG logo is shown at most about 2× its navbar size.
9. **Hover is optional.** Nothing is reachable only by hover. Card lift and glow are enhancements; the link inside the card works the same on touch.
10. **Orientation and zoom.** Pages work in both orientations and at 200 % browser zoom (WCAG 1.4.4), and reflow at 320 CSS px (1.4.10). The viewport meta tag does not block zoom.
11. **Visual layers.** Decorative waves, glows and grids are `absolute`, inside `overflow-hidden`, and never widen the page. On small screens, use fewer strands or smaller ambient lights rather than scaling them down.

## 3. Reference behaviour per section type

Applied when the homepage is built in Phase 04.

| Pattern                  | Mobile (< 768)                      | Tablet (768–1023)     | Desktop (≥ 1024)      |
| ------------------------ | ----------------------------------- | --------------------- | --------------------- |
| Hero (text + visual)     | Stacked; text first, visual below   | Stacked, wider visual | Two columns           |
| Logo strip (trusted by)  | Wrapping rows, or a scroll-snap row | Wrapping rows         | Single row            |
| Service / industry cards | 1 column                            | 2 columns             | 3 or 4 columns        |
| Featured work            | `Carousel` (`perView="1"`)          | `perView="2"`         | Grid or `perView="3"` |
| Process steps            | Vertical list                       | 2 columns             | Horizontal row        |
| Testimonials             | `Carousel` (`perView="1"`)          | `perView="2"`         | `perView="3"`         |
| Mega footer              | Accordion groups                    | 2 columns             | 4–5 columns           |

## 4. How it is tested

`tests/e2e/responsive.spec.ts` runs at 320, 375, 430, 768, 1024, 1280, 1440 and 1920 px and checks:

- `scrollWidth` never exceeds the viewport (no horizontal scroll)
- every showcase block stays inside the viewport
- every interactive element is at least 24 × 24 px (hidden Radix mirror inputs are ignored)
- below 1024 px the menu button opens the drawer; from 1024 px the mega menu opens

Manual check before sign-off: real iOS Safari and Android Chrome. These are not automated; see the Phase 01 report.
