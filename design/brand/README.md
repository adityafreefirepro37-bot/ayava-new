# design/brand

The **original Ayava Creatives logo files** supplied by the founder. They are the source of truth for the brand colours. Never edit, redraw or recolour them.

| File | Use |
| --- | --- |
| `ayava-wordmark-white-on-black.jpg` | `Logo variant="wordmark"` on dark surfaces |
| `ayava-wordmark-black-on-white.jpg` | `Logo variant="wordmark"` inside `[data-theme="light"]` |
| `ayava-logo-full-on-black.jpg` | `Logo variant="stacked"` on dark surfaces |
| `ayava-logo-full-light-variant.jpg` | **Not used:** exported without transparency, so the mark is unreadable |
| `typography-specimen-sora-inter.png` | Font reference (Sora + Inter) |

`src/components/brand/logo.tsx` imports these files directly; Next.js fingerprints and serves them. Still needed: SVG masters, a mark-only file and a working light version of the full logo. See `docs/BRAND_ASSET_INVENTORY.md`.
