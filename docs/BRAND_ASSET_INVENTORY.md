# Brand Asset Inventory

|        |                                                                  |
| ------ | ---------------------------------------------------------------- |
| Phase  | 01 (design system)                                               |
| Date   | 2026-12-04                                                       |
| Status | Complete for the files supplied. Missing assets are listed in §4 |

Everything in `design/` was supplied by the founder. Nothing here was generated, redrawn or edited. Copies of the originals were placed in the project; the originals in `Downloads` were not touched.

## 1. Logo files (`design/brand/`)

| File                                 | Size (px)  | Format        | Content                                                                  | Usable                                                                                |
| ------------------------------------ | ---------- | ------------- | ------------------------------------------------------------------------ | ------------------------------------------------------------------------------------- |
| `ayava-logo-full-on-black.jpg`       | 500 × 500  | JPG, no alpha | Full logo: gradient "A" mark with swoosh, AYAVA wordmark, tagline        | **Yes**, dark surfaces (`Logo variant="stacked"`)                                     |
| `ayava-logo-full-light-variant.jpg`  | 500 × 500  | JPG, no alpha | Intended light-background version, but rendered dark "A" on black        | **No.** Transparency was lost on export; the mark is unreadable. Not used             |
| `ayava-wordmark-white-on-black.jpg`  | 1280 × 550 | JPG, no alpha | AYAVA CREATIVES wordmark, gradient "V", coloured rules and dots, tagline | **Yes**, dark surfaces (`Logo variant="wordmark"`)                                    |
| `ayava-wordmark-black-on-white.jpg`  | 1280 × 612 | JPG, no alpha | Same wordmark in black on white                                          | **Yes**, light surfaces (`Logo` picks it automatically inside `[data-theme="light"]`) |
| `typography-specimen-sora-inter.png` | 1117 × 700 | PNG           | Sora + Inter specimen (founder's font choice, FD-04)                     | Reference only                                                                        |

**How the logo is rendered.** The JPGs have flat black or white backgrounds. CSS blend modes cannot remove them reliably: they fail inside transparent stacking contexts such as the sticky header. `src/components/brand/logo.tsx` draws the original file inside an inline SVG with a colour-matrix filter:

- On-black files: alpha comes from brightness, so black becomes transparent and the colours stay exactly as supplied.
- On-white file: alpha comes from darkness, so white becomes transparent.

The SVG `viewBox` crops the empty margins. These bounds were measured from the pixels, plus an 8 px margin:

| File            | Content bounds (x, y, w, h) |
| --------------- | --------------------------- |
| wordmark, black | 145, 163, 1007, 276         |
| wordmark, white | 115, 168, 1051, 304         |
| full, black     | 34, 54, 431, 391            |

No horizontal lockup (mark beside wordmark) was supplied, so none was composed.

## 2. Logo colour sampling

The brand primitives were sampled from the logo files, then rounded. Gradient order in the logo: emerald → turquoise → cyan → blue.

| Primitive        | Value     | Sampled from                                     |
| ---------------- | --------- | ------------------------------------------------ |
| `--ay-emerald`   | `#10d480` | Green end of the "A" swoosh and the wordmark "V" |
| `--ay-turquoise` | `#03c4b5` | Middle of the swoosh                             |
| `--ay-cyan`      | `#07b4dc` | Cyan section of the swoosh and the "V"           |
| `--ay-blue`      | `#0a8ee7` | Blue end of the "V" and the right-hand rule      |

The founder's suggested values were the starting point: Midnight `#06131D`, Deep Navy `#0A1C2A`, Cyan `#00B8DB`, Turquoise `#00D5C2`, Emerald `#00C98B`, Blue `#087CEB`, White, Mist `#B8C9D3`. Midnight, Deep Navy, White and Mist are used exactly as suggested. The four accent colours were re-sampled from the logo pixels, because the logo is the source of truth; the largest shift is turquoise (`#00D5C2` → `#03c4b5`). The final list is in [DESIGN_TOKENS](DESIGN_TOKENS.md).

## 3. Section design references (`design/references/`)

These are founder-approved (FD-03). They set the layout and visual language. Their text, numbers, logos, people and contact details are illustrative and are **not** facts ([DESIGN_SYSTEM_PLAN](DESIGN_SYSTEM_PLAN.md) §8).

| File                                           | Size (px)  | Section                       | Unverified content to keep out of the build                                                                     |
| ---------------------------------------------- | ---------- | ----------------------------- | --------------------------------------------------------------------------------------------------------------- |
| `01a-announcement-navigation.png`              | 2172 × 724 | Announcement bar + navigation | Typo "Clook a Strategy Call"                                                                                    |
| `01b-announcement-navigation-launch-offer.png` | 2172 × 724 | Same, launch-offer variant    | "Claim Your Free Audit" offer (FD-08)                                                                           |
| `02-hero.png`                                  | 1672 × 941 | Hero                          | Dashboard figures, ratings                                                                                      |
| `03-trusted-by-and-partners.png`               | 2172 × 724 | Trusted by / partners         | Client logos (WoodenCarvora, Aar Craft, FineTax, GSTLogic, Dreamland Athletics, Nextep Ventures), partner logos |
| `04-about.png`                                 | 1774 × 887 | About (light section)         | "500+", "98%" and similar counters                                                                              |
| `05-services-growth-ecosystem.png`             | 1774 × 887 | Services / growth ecosystem   | None beyond service names (to be confirmed, FD-07)                                                              |
| `06-featured-work.png`                         | 1774 × 887 | Featured work                 | Case-study percentages and client names                                                                         |
| `07-industries.png`                            | 1774 × 887 | Industries                    | None identified                                                                                                 |
| `08-why-ayava-methodology.png`                 | 1774 × 887 | Why Ayava / methodology       | Counters                                                                                                        |
| `09-process.png`                               | 2172 × 724 | Process                       | None identified                                                                                                 |
| `10-ai-and-technology.png`                     | 1774 × 887 | AI and technology             | Dashboard metrics                                                                                               |
| `11-insights-and-resources.png`                | 1774 × 887 | Insights and resources        | Article titles, dates                                                                                           |
| `12-testimonials.png`                          | 1774 × 887 | Testimonials                  | Named people, photos, quotes, ratings 4.9 / 4.8                                                                 |
| `13-cta-free-audit.png`                        | 2172 × 724 | CTA band (free audit)         | The free-audit offer (FD-08)                                                                                    |
| `14-mega-footer.png`                           | 1774 × 887 | Mega footer                   | Phone +91 74568 92345, hello@ayavacreatives.com, address details                                                |

## 4. Missing or unusable assets

| Asset                                    | Status                                                                                         | Effect today                                                                      | Request                                                       |
| ---------------------------------------- | ---------------------------------------------------------------------------------------------- | --------------------------------------------------------------------------------- | ------------------------------------------------------------- |
| 16th section reference                   | **Not found.** The brief says 16 references; 15 files were supplied (01a and 01b count as two) | None in Phase 01. The homepage is built in Phase 04                               | Send the 16th file, or confirm that 01a + 01b are the 16th    |
| Vector logo (SVG) or transparent PNG     | Not supplied                                                                                   | Logo renders from JPG through an SVG filter. Sharp up to about 2× the navbar size | SVG masters of the full logo, the wordmark and the mark alone |
| Mark-only file (the "A")                 | Not supplied                                                                                   | No favicon or app icon yet; no compact mark for small spaces                      | `ayava-mark.svg`                                              |
| Working light version of the full logo   | Supplied file is broken                                                                        | The stacked logo is used on dark surfaces only                                    | A re-export with transparency                                 |
| Horizontal lockup                        | Not supplied                                                                                   | Navigation uses the wordmark alone, as the references do                          | Only if one exists; none will be composed                     |
| Official colour values from the designer | Not supplied                                                                                   | Values sampled from pixels (§2)                                                   | HEX/RGB/CMYK from the logo's source file, if available        |
| Photography and illustrations            | Not supplied                                                                                   | Cards show a neutral "Image pending" frame; nothing was generated                 | Real project and team images, from Phase 04                   |

Duplicates noticed in `Downloads`, not copied: `Building Brands, Experiences, and Growth (1).png` and `Neon 360° Growth Ecosystem Dashboard (1).png`.
