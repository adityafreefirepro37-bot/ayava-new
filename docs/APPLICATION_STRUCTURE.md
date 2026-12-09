# Application Structure

|        |                                                                                                        |
| ------ | ------------------------------------------------------------------------------------------------------ |
| Phase  | 00 (planning)                                                                                          |
| Date   | 2026-12-04                                                                                             |
| Status | **In use.** Phase 01 created the design-system part of `src/` (§7). The rest arrives with later phases |

## 1. Workspace layout

```text
Ayava website V2/                    workspace root = project root (AD-02: one package)
├── CLAUDE.md                        rules for AI agents working in this project
├── README.md                        what this is, how to start, where the docs are
├── .editorconfig  .gitattributes  .gitignore  .nvmrc  .env.example      (created in Phase 00)
├── package.json  pnpm-lock.yaml  tsconfig.json  next.config.ts          (Phase 01)
├── eslint.config.mjs  prettier.config.mjs  vitest.config.ts  playwright.config.ts   (Phase 01)
│
├── docs/                            V2 documentation (the 7 Phase 00 documents, then a decision log)
├── design/
│   ├── brand/                       original logo files: source of truth for colours (to be supplied)
│   └── references/                  approved design references (copied after founder confirmation)
├── public/                          static files: favicon, logo exports, robots fallbacks (Phase 01)
├── src/                             application source (below)
├── supabase/                        config.toml, migrations/, seed.sql (dev only), tests/ (pgTAP)  (Phase 02)
├── tests/                           Playwright E2E + axe, shared fixtures
├── scripts/                         check pipeline, secret scan, backup, worker entry
└── _archive/                        git-ignored; holds an audit of the previous project, not part of V2
```

## 2. `src/` layout

```text
src/
├── app/
│   ├── (site)/                      A  Public marketing website (static/ISR)
│   │   ├── layout.tsx               site header, mega menu, footer (content from CMS)
│   │   ├── page.tsx                 homepage (Phase 04, NOT in Phase 01)
│   │   ├── services/[slug]/  industries/[slug]/  work/[slug]/  insights/[slug]/
│   │   ├── about/  careers/[slug]/  contact/  [...slug]/ (CMS pages)
│   ├── (auth)/                      sign-in, accept-invite, MFA enrol/verify, sign-out
│   ├── hq/                          internal platform (staff only, MFA AAL2)
│   │   ├── layout.tsx               HQ shell: sidebar by permission, command palette, notifications
│   │   ├── page.tsx                 B  admin dashboard (role-aware overview)
│   │   ├── workspace/               E  employee workspace (my tasks, time, leave, documents)
│   │   ├── crm/                     C  leads, contacts, companies, deals, proposals
│   │   ├── projects/                F  projects, tasks, deliverables, approvals
│   │   ├── finance/                 G  quotes, invoices, payments, expenses
│   │   ├── hr/                      G  employees, leave, HR documents
│   │   ├── studios/                 H  calendar, social, campaigns, briefs, SEO
│   │   ├── ai/                      I  AYAVA AI CORE: assistants, agents, approvals, usage
│   │   ├── automation/              J  workflows, runs
│   │   ├── cms/                     K  content entries, media, navigation, settings
│   │   ├── integrations/            L  connections, health, credentials
│   │   └── settings/                users, roles, organization, audit log
│   ├── portal/                      D  client portal (client members only, tenant-scoped)
│   │   ├── layout.tsx               portal shell
│   │   ├── page.tsx                 overview
│   │   ├── projects/  approvals/  files/  invoices/  reports/
│   ├── api/                         route handlers only where Server Actions do not fit
│   │   ├── webhooks/razorpay/route.ts
│   │   ├── forms/[form]/route.ts    public lead forms (rate-limited)
│   │   └── files/[id]/route.ts      signed download redirects
│   ├── sitemap.ts  robots.ts  manifest.ts
│   ├── not-found.tsx  error.tsx  global-error.tsx
│   └── layout.tsx                   root: fonts, tokens, metadata defaults
├── proxy.ts                         session refresh + area guards (Next 16 interceptor)
├── modules/                         domain logic (AD-03), one folder per domain:
│   └── <domain>/
│       ├── index.ts                 public API of the module (the only import path for others)
│       ├── schemas.ts               Zod schemas (input/output contracts)
│       ├── server/                  queries, commands, permission checks ("server-only")
│       ├── actions.ts               Server Actions for this domain
│       ├── components/              UI pieces specific to the domain
│       └── *.test.ts                unit tests
│   domains: identity · organizations · audit · files · cms · crm · projects · portal ·
│            workspace · hr · finance · marketing · ai · automation · integrations · notifications
├── components/
│   ├── ui/                          shadcn primitives, generated then restyled to Ayava tokens
│   ├── brand/                       Ayava-specific components (glow frame, gradient text, section heading…)
│   ├── site/                        public-site sections rendered from CMS section types
│   └── app/                         shared HQ/portal pieces (data table, page header, empty state…)
├── lib/
│   ├── supabase/                    server.ts (user client), service.ts (server-only), browser.ts
│   ├── env.ts                       Zod-validated environment (fails fast)
│   ├── auth/                        getSession(), requirePermission(), request context
│   ├── logger.ts  errors.ts  result.ts  utils.ts
│   └── motion/                      motion presets, reduced-motion handling
├── styles/
│   ├── globals.css                  Tailwind v4 entry, @theme tokens, base layer
│   └── tokens.css                   brand tokens as CSS variables
└── types/
    └── database.ts                  generated by `supabase gen types` (never edited by hand)
```

## 3. Import rules (enforced by lint from Phase 01)

| From                                  | May import                                                              | Must not import                                                       |
| ------------------------------------- | ----------------------------------------------------------------------- | --------------------------------------------------------------------- |
| `app/**`                              | `modules/*/index`, `components/**`, `lib/**`                            | `modules/*/server/**` internals directly, the Supabase service client |
| `modules/A/**`                        | its own files, `modules/B/index` (public API), `lib/**`, `components/ui | brand                                                                 | app` | `modules/B/server/**`, `app/**` |
| `components/**`                       | `components/**`, `lib/utils`, `lib/motion`                              | `modules/**/server`, `lib/supabase/service`                           |
| any client component (`"use client"`) | browser-safe code only                                                  | anything importing `server-only`, secrets, the service client         |

## 4. Naming conventions

- Files: `kebab-case.ts`. React components: `PascalCase` exports from `kebab-case.tsx` files.
- Permissions: `<domain>.<resource>.<action>`, for example `crm.lead.update`, `finance.invoice.issue`, `cms.entry.publish`.
- Database: `snake_case` tables (plural) and columns, `id uuid` primary keys, `created_at` / `updated_at timestamptz`, and `organization_id` on tenant-scoped rows.
- Migrations: `supabase/migrations/<timestamp>_<verb>_<subject>.sql`, one concern per migration.
- Analytics events (when added): `object_action`, for example `lead_submitted`.

## 5. What each module owns (first draft)

| Module        | Owns                                                           | Used by                                  |
| ------------- | -------------------------------------------------------------- | ---------------------------------------- |
| identity      | sessions, profiles, MFA state, invitations                     | everything                               |
| organizations | organizations, memberships, roles, permissions                 | everything                               |
| audit         | audit log, outbox, processed webhook events                    | everything that mutates                  |
| files         | storage buckets, file metadata, signed URLs                    | cms, projects, hr, finance               |
| cms           | content types, entries, versions, media, navigation, settings  | (site), studios                          |
| crm           | leads, contacts, companies, deals, activities, proposals       | (site) forms, finance, ai                |
| projects      | projects, milestones, tasks, deliverables, approvals, comments | portal, workspace, ai                    |
| portal        | client-facing views and permissions over projects/finance      | —                                        |
| workspace     | personal views: my tasks, time entries, notifications          | —                                        |
| hr            | employees, leave, HR documents                                 | workspace                                |
| finance       | quotes, invoices, payments (Razorpay), expenses, tax           | portal, crm                              |
| marketing     | campaigns, calendar, social posts, briefs                      | studios, ai                              |
| ai            | gateway, tools, approvals, usage                               | every module through registered tools    |
| automation    | workflows, runs, triggers, actions                             | every module through events              |
| integrations  | provider adapters, connections, credentials, health            | ai, automation, marketing, notifications |
| notifications | email (Resend), in-app notifications, preferences              | everything                               |

## 6. Prepared in Phase 00

Created now: `docs/`, `design/brand/`, `design/references/`, `src/`, `supabase/`, `tests/`, `scripts/` (each with a README saying what goes there and when), `.editorconfig`, `.gitattributes`, `.gitignore`, `.nvmrc`, `.env.example` (names only), `README.md`, `CLAUDE.md`.

Not created: `package.json` and all dependencies, because Phase 00 installs nothing. Phase 01 initialises the app by hand with exact pins rather than with `create-next-app`, because that tool refuses a non-empty folder.

## 7. Built in Phase 01 (2026-12-04)

Differences from §2, with reasons (also recorded in TECHNICAL_ARCHITECTURE, "Amendments in Phase 01"):

```text
src/
├── app/
│   ├── layout.tsx  page.tsx (holding page)  not-found.tsx
│   ├── design-system/               dev-only showcase (404 in production); _showcase/ holds its sections
│   ├── portal/  workspace/  hq/  hq/ai/   reserved, dev-only notices (404 in production)
├── design-system/
│   ├── tokens/                      tokens.css, theme.css, palette.ts, contrast tests
│   └── animations/                  motion tokens, presets, Reveal/Stagger, MotionProvider
├── components/
│   ├── brand/                       Logo
│   ├── layout/                      Container, Section, Stack, Grid, Divider, Spacer, Surface, SkipLink
│   ├── ui/                          typography, buttons, overlays, data display (Radix-based, not shadcn-generated)
│   ├── forms/                       FormField and controls
│   ├── navigation/                  Navbar, menus, breadcrumbs
│   ├── cards/                       BaseCard and six card types
│   └── visual/                      waves, ambient light, motifs, glow
├── hooks/use-scrolled.ts
├── lib/cn.ts  lib/dev-only.ts
├── styles/globals.css
└── types/content.ts                 verified-content types (proof requires a verification record)
```

- **`src/design-system/`** replaces `src/styles/tokens.css` and `src/lib/motion/`, as the Phase 01 brief specifies.
- **`/workspace`** is a top-level route, not `/hq/workspace`, as the Phase 01 brief reserves it. Phase 08 decides whether it shares the HQ shell.
- **`components/forms`, `navigation`, `cards`, `visual`, `layout`** are split out of `ui`/`brand` so each group has its own barrel. `components/site` and `components/app` arrive in Phases 04 and 05.
- **`public/`** was not needed. The logo is imported from `design/brand/` and fingerprinted by Next.js. A favicon waits for a mark-only file.
- **`vitest.config.mts`** (not `.ts`): the `.mts` extension makes Vite load the config as ESM, which avoids a deprecation warning.

## 8. Built for Prompt 02, the homepage (2026-12-05)

The founder issued Prompt 02 (homepage) before the data and CMS phases (roadmap 02 and 03). So the homepage is built ahead of the CMS it was planned to read from. Differences from §2, with reasons:

```text
src/
├── app/
│   ├── (site)/                      public website route group
│   │   ├── layout.tsx               site header (announcement, navbar, mega menus) and mega footer
│   │   ├── page.tsx                 homepage: 16 sections in the approved order
│   │   ├── services/[slug]/  industries/[slug]/           planned pages (static params, noindex)
│   │   ├── work/  about/  resources/  contact/  privacy/  terms/  careers/  cookies/  refund-policy/   planned pages (noindex)
│   │   ├── sitemap/   every public page, built from the navigation records
│   ├── icon.jpg                     copy of design/brand/ayava-logo-full-on-black.jpg (original artwork)
│   └── layout.tsx                   metadataBase from NEXT_PUBLIC_SITE_URL; robots stays noindex
├── content/
│   └── site/                        typed static content (navigation, services, industries, process…)
├── components/
│   └── site/                        homepage sections and site chrome (header, footer, newsletter)
```

- **`src/content/site/`** holds the public copy as typed TypeScript data. §2 planned this content to come from the CMS (roadmap Phase 03), which does not exist yet. The types mirror what the CMS will store, so Phase 03 replaces the import with a query and the section components do not change. Proof content (clients, case studies, testimonials, published articles) is typed with a required `verification` or publication record, and the arrays are empty until the founder supplies verified records.
- **Planned pages.** Every link in the header, mega menus, homepage and footer points at a route that exists. Routes that are not built yet render an honest "planned page" notice, are `noindex`, and are public in production (unlike the dev-only reservations), because the homepage links to them.
- **`app/(site)/`** is the route group §2 planned. The holding page at `app/page.tsx` is replaced by `app/(site)/page.tsx`.
