# Phase 02: Homepage Implementation

|        |                                                                                                        |
| ------ | ------------------------------------------------------------------------------------------------------ |
| Prompt | Founder's Prompt 02, "Complete homepage implementation"                                                |
| Date   | 2026-12-05                                                                                             |
| Status | Built and verified locally; **waiting for founder review**. Nothing after this starts without approval |

The founder calls this Phase 02. In the roadmap table it is the homepage part of row 04, built before the data and CMS rows on founder instruction (DEVELOPMENT_ROADMAP §3). The reference-to-section mapping is in `HOMEPAGE_REFERENCE_MAPPING.md`.

## 1. What was built

### Sections, in order

| #   | Section              | Component                                            | Behaviour                                                                                                                                                                                                                                                                    |
| --- | -------------------- | ---------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| 01  | Announcement bar     | `navigation/announcement-bar`                        | Emerald-to-navy gradient, "What's New" badge, highlighted message, Book a Strategy Call pill; dismissible; scrolls away                                                                                                                                                      |
| 02  | Main navigation      | `site/site-header` + `navigation/navbar`             | Floating rounded bar (reference 01a): logo lockup; Home (current), Services, Industries, Work, About, Resources; site search; Client Portal notice; Book a Strategy Call. Sticky; transparent at the top, solid once scrolled                                                |
| 03  | Hero                 | `sections/hero`, `hero-visual`                       | Founder-chosen reference 02 copy (§3b); Book a Free Strategy Call, See How We Work; facts counted from content; decorative laptop dashboard with service chips (`aria-hidden`)                                                                                               |
| 04  | Trust strip          | `sections/trust-strip`                               | Reference 03: "Trusted by / Growing Brands Across Industries", six founder-confirmed clients as wordmarks, partner panel with six founder-confirmed partners, Hostinger shown with its official badge (FD-17); "How we work" commitments remain the fallback with no clients |
| 05  | Introduction         | `sections/introduction`                              | Light section; four pillars; capability strip                                                                                                                                                                                                                                |
| 06  | Growth systems       | `sections/services`, `service-explorer`              | 15 services; category filter (`aria-pressed`) with a live result count                                                                                                                                                                                                       |
| 07  | Featured work        | `sections/featured-work`                             | Carousel from verified case studies; until then, an honest "being prepared" panel                                                                                                                                                                                            |
| 08  | Industries           | `sections/industries`                                | 10 industries linking to their pages                                                                                                                                                                                                                                         |
| 09  | Why Ayava            | `sections/why-ayava`                                 | 6 differentiators and a layered brand visual                                                                                                                                                                                                                                 |
| 10  | Our process          | `sections/process`                                   | Locked copy for the 5 stages; vertical timeline on phones, horizontal on desktop                                                                                                                                                                                             |
| 11  | AI and technology    | `sections/ai-technology`                             | 7 topics, automation flow, principles                                                                                                                                                                                                                                        |
| 12  | Performance showcase | `sections/performance`                               | 7 measurement areas, labelled "Measurement areas, not results"; how we report                                                                                                                                                                                                |
| 13  | Testimonials         | `sections/testimonials`                              | Carousel from verified testimonials; until then, "Client feedback, with permission only"                                                                                                                                                                                     |
| 14  | Insights             | `sections/insights`                                  | Published articles; until then, four topics and "No articles published yet"                                                                                                                                                                                                  |
| 15  | Final CTA            | `sections/final-cta`                                 | Locked copy; Start a Project, Book a Consultation; "What happens next"                                                                                                                                                                                                       |
| 16  | Mega footer          | `site/site-footer`, `newsletter-form`, `social-icon` | Footer reference (§3d): brand, social icons, four link columns, newsletter, action strip, contact row, legal links, region                                                                                                                                                   |

### Supporting work

- **Content layer.** `src/content/site/` holds typed static content (`types.ts`, `company.ts`, `services.ts`, `industries.ts`, `navigation.ts`, `proof.ts`). The shapes mirror the future CMS so the CMS phase can replace the data source without touching components.
- **Proof stays empty.** `proof.ts` exports empty arrays for clients, case studies, testimonials and articles. Each proof section renders its honest empty state until verified records exist. Unit fixtures prove the populated paths work.
- **Planned pages.** Every link target exists: 15 service pages, 10 industry pages, and Work, About, Resources, Contact, Privacy and Terms. Each one says "Page in preparation", is `noindex`, and links back to the homepage. Unknown slugs return 404 (`dynamicParams = false`).
- **Contact.** The contact page shows NOT_CONFIGURED status for the enquiry form and for booking (`#consultation`). No form pretends to send.
- **Newsletter.** Validation is client-side, accessible and linked to the field. A valid address shows "Newsletter not configured … your address was not saved or sent". There is no success state.
- **SEO.** Page title and description, canonical `/`, Open Graph, `metadataBase` from `NEXT_PUBLIC_SITE_URL`, and Organization JSON-LD (name, slogan, description only). The robots rule stays `noindex` until publishing is approved.
- **Favicon.** `src/app/icon.jpg` is a byte-identical copy of the original logo. No replacement asset was generated.
- **Phase 01 component changes.** These are additive and the Phase 01 tests are unchanged:
  - the mega menu scrolls within the viewport and its feature column shows only at xl;
  - `RevealTag` accepts `"ol"`.
- **Security plan.** §3.4 records the single `dangerouslySetInnerHTML` exception: JSON-LD, with `<` escaped.

### Dependencies

None added. The site uses the Phase 01 packages (`next`, `react`, `radix-ui`, `motion`, `lucide-react`, `clsx`, `tailwind-merge`, `class-variance-authority`).

## 2. Tests added

| File                                             | Covers                                                                                                                                                                                                                                                                                                           |
| ------------------------------------------------ | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `src/content/site/content.test.ts`               | Locked content (brand, 15 services, 10 industries, process copy, measurement areas); menus cover every service and industry; proof arrays empty; forbidden-claim scan of site source                                                                                                                             |
| `src/components/site/newsletter-form.test.tsx`   | Email validation; error linked, field invalid and focused; valid input reports NOT_CONFIGURED and never claims success                                                                                                                                                                                           |
| `src/components/site/sections/sections.test.tsx` | Service filter; testimonials and featured work with and without verified fixtures (carousel controls, honest empty states)                                                                                                                                                                                       |
| `tests/e2e/homepage.spec.ts`                     | 16 sections in order; locked copy; JSON-LD; axe with a menu open; announcement, sticky header, mega menus (keyboard, Tab into panel, Escape), drawer, filter, newsletter, skip link; links (no `#`, every target resolves); planned pages; 404; rendered-text claim scan; overflow and 24 px targets at 8 widths |
| `scripts/check.mjs`                              | Production smoke now also expects the planned routes (200) and an unknown service slug (404)                                                                                                                                                                                                                     |

## 3. Decisions made while building

| Decision                                                                                                                   | Reason                                                                                                                                                                                    |
| -------------------------------------------------------------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Announcement outside the sticky header                                                                                     | On phones a two-bar sticky header took too much of the screen                                                                                                                             |
| Service filter above a 2/3/4-column grid                                                                                   | A sidebar filter made the section very tall                                                                                                                                               |
| Featured work cards have no link                                                                                           | `/work/{slug}` pages do not exist yet; a card must not lead to a 404                                                                                                                      |
| Industries grid goes from 2 to 5 columns (no 3-column step)                                                                | Three columns left the tenth card alone on its row                                                                                                                                        |
| The axe scan with a menu open excludes only Radix's hidden focus proxy (`span[aria-hidden][tabindex=0]` in the header nav) | Radix uses it to forward Tab into the open panel and focus never stays on it. The mega-menu test asserts that Tab really lands on a menu link, so the exclusion hides no broken behaviour |
| The mega-menu E2E test opens menus from the keyboard                                                                       | A mouse click also starts Radix's hover-open timer, which can reopen the menu if Escape arrives within its delay. Escape was confirmed to close the menu in the browser pane              |

## 3a. Header revision (founder feedback, 2026-12-05)

After the first review the founder asked for the header to match reference 01a. Changes:

| Element          | Before                                       | Now                                                                                                                                                                            |
| ---------------- | -------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| Announcement bar | Plain dark bar, text link                    | `--gradient-announcement` (new token from brand colours; contrast unit-tested), "What's New" badge, gradient highlight, light pill action, larger close button                 |
| Navigation shell | Full-width bar                               | Floating bar with rounded corners, brand border, glowing bottom seam and dividers; transparent at the top, solid once scrolled (`data-solid`)                                  |
| Logo             | Wordmark only                                | Lockup: the "A" mark cropped from the original full logo beside the original wordmark (`Logo variant="lockup"`). No new artwork; the reference's ® is not added (not verified) |
| Links            | Services, Industries, Work, About, Resources | Home first, with a gradient current-page marker; Resources is now a short menu of real homepage sections plus the resources page                                               |
| Search           | None                                         | Working site search (`site-search.tsx`): a dialog over services, industries and sections, filtered in the browser; nothing is sent anywhere                                    |
| Client Portal    | None                                         | Button that opens an honest notice (Not available yet, Contact us). The portal route is reserved and returns 404 in production, so it is never linked                          |
| CTA              | Start a Project → `/contact`                 | Book a Strategy Call → `/contact#consultation`, as in the reference (booking shows NOT_CONFIGURED). The final CTA keeps Start a Project                                        |

Responsive behaviour:

- Every desktop control is visible from 1024 px.
- Below 1280 px the Client Portal button is hidden. From 1280 px it shows as an icon, and its label appears from 1440 px.
- Below 1024 px the bar holds the logo, search and menu. The CTA joins them from 768 px.
- On phones the announcement uses its short form, "Explore 15 connected growth services".

Reference content and its status:

- **The launch offer: now shown.** The founder confirmed on 2026-12-05 that the offer is real (FD-08). The announcement reads "Launch Offer: Get a **Free Digital Marketing Audit + Strategy Plan** for Your Business!", with the offer name highlighted. Below 1024 px it ends after "Strategy Plan". The claim scans allow only this exact wording; any other offer text still fails them.
- **The ® mark.** It is not shown, because no trademark registration has been verified.

## 3b. Hero revision (founder feedback, 2026-12-05)

The founder asked for the hero to match reference 02 and chose the reference's own copy. That copy replaces the Prompt 02 hero copy; "Create What's Next." stays as the final CTA headline.

| Element    | Before                            | Now                                                                                                                                                               |
| ---------- | --------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Eyebrow    | Positioning line                  | "Enterprise Digital Marketing Agency" pill with a bolt icon                                                                                                       |
| Headline   | "Create What's Next."             | "Grow Your Brand with Strategy, Creativity and **AI-Powered** Marketing", with the gradient accent and brush underline                                            |
| Supporting | Brand description                 | The reference's supporting paragraph (the brand description stays the meta description)                                                                           |
| CTAs       | Start a Project, Explore Our Work | Book a Free Strategy Call → `/contact#consultation` (booking NOT_CONFIGURED); See How We Work → `/#process`                                                       |
| Stats row  | None                              | Four facts counted from the site's content: 15 core services, 10 industries, 5-stage process, 7 measurement areas. They cannot drift from the content they count  |
| Visual     | Methodology panel                 | Laptop with a dashboard layout (sidebar, chart, four tiles) and six service chips around it from 1280 px, in a grid under it before that. Glowing swooshes behind |

Deliberate differences from reference 02, because the reference content is not verified:

- **Stats.** "500+ Brands Grown", "10+ Industry Awards" and "98% Client Satisfaction" are replaced by the counted facts above.
- **Dashboard figures.** The impressions, clicks, revenue, ROAS and growth numbers are not shown. Tiles show labels and bars only, the chart has no axis values, and the screen carries an "Example layout" chip.
- **Video button.** "Watch How We Work (2 min)" became "See How We Work", linking to the process section, because no video exists.
- **Logo strip.** Client logos under the hero are not shown. The trust strip carries working commitments instead.

Layout checks (Playwright screenshots, reviewed): 375, 768, 1024, 1280, 1440 and 1920 px, with no horizontal overflow at any width. Fixed during that review:

- chips covering the dashboard sidebar and the supporting paragraph at 1280 and 1440 px;
- the facts row wrapping unevenly (now two columns on phones, four from 768 px, stacked inside each column from 1024 px);
- a tile label overflowing its tile ("Impressions" is now "Reach").

Second round (founder feedback, same day): "remove side gaps on right and left" and a real 3D laptop.

- **Width.** The hero now uses the header bar's width and inner padding instead of the 1280 px container, so its content lines up with the logo and the header CTA at every desktop width.
- **Every section, third round.** On the founder's follow-up ("remove side gaps from the other sections too"), `Container` gained a `site` size with that same width and inset. All homepage sections and the footer use it. Measured left edges: every section and the footer start at the same x as the header logo at 1024, 1280, 1440 and 1920 px. On phones the sections keep the plain gutter, so they sit 13 px left of the logo, which is inset inside the header bar. Design-system and placeholder pages keep their own widths.
- **Process connector.** The wider layout showed that the line between stages ran past the last stage. It now ends at the last icon.
- **3D laptop.** The lid tilts in perspective, and a keyboard deck with keys, a trackpad and a front edge is hinged to it in CSS 3D. A bright arc and halo sweep behind it. The chips stand in two columns beside it, angled toward it, from 1280 px.
- **Smaller widths.** The laptop turns less at 768 px so the deck stays on screen. At 1024 px the dashboard sidebar steps aside so the tiles have room.
- Rechecked in screenshots at 375, 768, 1024, 1280, 1440 and 1920 px, with no horizontal overflow at any width.

## 3c. Trust strip (founder feedback, 2026-12-05)

The founder supplied the trust-strip reference and confirmed its data is real (FD-17). The strip now follows it:

- Centred "Trusted by" eyebrow between rules, the heading "Growing Brands **Across Industries**", and the line "From D2C and Retail to Healthcare, Education and Real Estate."
- Six clients in a row with dividers (two columns on phones, three from 768 px, six from 1280 px): WoodenCarvora, Aar Craft, FineTax Consultancy, GSTLogic.com, Dreamland Athletics, Nextep Ventures.
- A glowing panel, "Our Technology & Platform Partners": Meta (Marketing Partner), Google, Shopify, AWS, Adobe (Partner) and Hostinger. Six columns from 1024 px, three from 430 px, two on phones; the label sits above the row below 1440 px and to its left from 1440 px.
- Hostinger (added 2026-12-06) shows its official partner badge, supplied by the founder as `hostinger-partner-badge.zip`. The dark SVG variant is copied unchanged (byte-identical) to `design/brand/partners/hostinger-partner-badge-dark.svg`; it was inspected first and holds only shapes, no scripts or links.
- Soft corner light, as in the reference.

How it stays honest:

- Clients and partners are records in `proof.ts`, each with a dated verification naming FD-17. A unit test pins the exact lists, and the claim scans allow client names only in `proof.ts` and, on the rendered page, only inside the trust strip.
- **No logos were redrawn.** Apart from the Hostinger badge, the project has no client logo or partner badge files, and replacement logo assets are not allowed. Names are set as wordmarks in the site's type, with each sub-line from the reference. `VerifiedClient.logo` and `VerifiedPartner.badge` take an official file the moment one is supplied.
- **No ® marks.** They imply registered trademarks, which have not been checked.
- With no verified clients, the strip falls back to the four "How we work" commitments.

## 3d. Footer (founder feedback, 2026-12-06)

The founder supplied a footer reference ("the footer should be as per the image design"). Asked which of its details were real, the founder said the real contact details will come later and to use the reference's until then, to add all social icons with links to follow, and confirmed "We're Hiring", the company profile PDF, a refund policy and that the phone number is on WhatsApp (FD-18).

What the footer now shows:

- Logo lockup, "Marketing × Technology × AI × Growth", the reference's description and five social icons.
- Company (About Us, Our Team, Careers with a "We're Hiring" badge, Partner With Us, Contact Us), Services, Industries and Resources columns, each with a "View all" link. Services and Industries use six of the site's real services and industries, not the reference's names, so every link reaches a real page.
- "Stay Updated": the newsletter as a pill field with a round submit button and three topics. It still reports NOT_CONFIGURED and never claims success.
- An action strip: Book a Free Consultation and Request a Growth Audit (both to `/contact#consultation`), Download Company Profile, and the phone with hours.
- Office, email and phone, and "Based in Dehradun" with a mountain line drawing.
- Privacy Policy, Terms of Service, Cookies Policy, Refund Policy and Sitemap; copyright; "India (IN)".
- Layout: six columns in one row from 1440 px; brand beside the newsletter with the four columns below from 1024 px; stacked on phones. Screenshots checked at 375, 768, 1024, 1280, 1440 and 1920 px with no horizontal overflow.

How it stays honest:

- **Contact details are provisional.** They live in one record, `contactDetails` in `footer.ts`, with `status: "provisional"` and a source naming FD-18. On the page they sit only in elements marked `data-provisional`. A unit test pins the provisional status; the content scan allows them only in `footer.ts`; the rendered-text scan allows them only in those elements. Replacing or confirming them is a launch blocker.
- **No dead links.** Social profiles without a URL render as icons labelled "profile link coming soon" and are not links; only WhatsApp links out. The company profile card says "Coming soon" and is not a link until the PDF exists. The region is a static label, not a one-option menu.
- **New routes, so no link is dead:** `/careers`, `/cookies` and `/refund-policy` are planned pages that say so; `/sitemap` is a real page listing every public page from the navigation records. All four are in the E2E route list and the production smoke test.
- **Social glyphs** are drawn from basic shapes, not copied logo files, because lucide-react 1.x has no brand icons and a package for five glyphs is not justified. Check each network's brand rules before launch.

## 4. Verification

Full pipeline, last run on 2026-12-06 after the hero, site-width, trust-strip, Hostinger badge and footer revisions, with `$env:E2E_PORT=3000; node scripts/check.mjs`. Every gate passed in the same run:

| Gate                                        | Result                                                                                     |
| ------------------------------------------- | ------------------------------------------------------------------------------------------ |
| Secret scan                                 | PASS: 202 files, no credentials                                                            |
| Format (`prettier --check`)                 | PASS                                                                                       |
| Typecheck (`tsc --noEmit`)                  | PASS                                                                                       |
| Lint (`eslint`)                             | PASS                                                                                       |
| Unit tests (`vitest`)                       | PASS: 11 files, 89 tests                                                                   |
| Production build (`next build`)             | PASS: 44 static pages                                                                      |
| Production smoke (public 200, dev-only 404) | PASS, including planned routes, `/sitemap` and the 404 slug                                |
| E2E + axe (`playwright`, Chromium)          | PASS: 125 tests (30 homepage, 95 from Phase 01 specs, which now cover the four new routes) |

About the earlier runs:

- After the footer change, one full run passed every gate except E2E, where three tests that visit every route in one test hit the 120-second limit with no failed assertion (the route list grew by four pages, and the machine was slow that run). With the founder's approval, those three tests now call `test.slow()`, which triples their time limit and changes no check. The run above passed with that change.

- One full run after the site-width change failed two link tests on 120-second timeouts while the dev server compiled detail pages on demand. Run alone, all 5 link tests passed in 56 seconds. The run above passed every gate in one go.

- In the first full run of this phase, typecheck failed. The cause was a stale `.next/types/validator.ts` from the Phase 01 build, which still referenced the deleted `src/app/page.tsx`.
- The build regenerated that file. Typecheck then passed, and the whole pipeline was rerun for the result above.
- A run started through PowerShell's `*>` redirect stopped at the format gate, because PowerShell turned prettier's stderr into an error. It was rerun through Bash for the result above; no code changed.
- E2E ran against the existing dev server on port 3000, because Next refuses a second dev server in the same folder. The production build is covered by the smoke gate.

Browser checks:

- **Visual review, in the browser pane and in full-page Playwright screenshots:** 320, 375, 768, 1024, 1440 and 1920 px across all 16 sections, plus the mobile drawer at 375 px.
- **Covered by E2E only, no visual review:** 430 px and 1280 px.
- **Layout defects found and fixed during that review:**
  - the orphaned industry card;
  - the measurement badge stretching across its grid cell;
  - a hero chip covering stage 5 at 1024 px;
  - process stage titles at uneven heights at lg and above.

## 5. Known limitations

- The header CTA (Book a Strategy Call) and the hero CTA (Book a Free Strategy Call) both lead to `/contact#consultation`, whose booking and form are NOT_CONFIGURED. Lead capture belongs to the CRM phase.
- The Client Portal button opens a "not available yet" notice; the portal itself is a later phase.
- Site search covers the site's own static content only (services, industries, sections, pages); it will move to the CMS with the content.
- The trust strip shows founder-confirmed clients and partners as wordmarks until official logo and badge files are supplied (only Hostinger's badge is in so far). Partner programmes (Meta, Google, Shopify, AWS, Adobe, Hostinger) have their own rules for using their names and badges; check them before launch.
- Featured work, testimonials and insights still show their empty states. The populated carousels are verified only with unit fixtures.
- The footer's phone, email, office and hours are the reference's, shown as provisional placeholders at the founder's request (FD-18). They must be replaced or confirmed before launch. Social profile links, the company profile PDF, and the privacy, cookies and refund texts are still to be supplied.
- The offer appears only in the announcement bar. The page it links to (`/contact#consultation`) cannot take a booking yet (NOT_CONFIGURED), so anyone who wants to claim the offer has no way to do it on the site.
- Detail pages are placeholders, and "View all insights" leads to a placeholder Resources page.
- The site is `noindex` everywhere until publishing is approved. There is an HTML sitemap page but no `sitemap.xml`; that belongs with indexing.
- Lighthouse was not run. No performance budget has been measured in this phase.
- Screen-reader testing with NVDA, VoiceOver or TalkBack was not done. Accessibility evidence is axe, keyboard E2E tests and code review.
- Only Chromium was tested. Firefox, WebKit and real devices were not.
