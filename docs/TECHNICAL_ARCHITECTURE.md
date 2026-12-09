# Technical Architecture

|        |                                                                                             |
| ------ | ------------------------------------------------------------------------------------------- |
| Phase  | 00 (planning)                                                                               |
| Date   | 2026-12-04                                                                                  |
| Status | **Proposed.** Each decision below (AD-01 … AD-20) needs founder approval before it is built |

## 1. Architecture in one picture

```text
                          Browser (public visitor · client user · staff)
                                         │ HTTPS, httpOnly session cookies
┌────────────────────────────────────────▼─────────────────────────────────────────┐
│ ONE Next.js application (App Router, TypeScript strict)                          │
│                                                                                  │
│  proxy.ts ── refreshes the Supabase session, routes by area, blocks early        │
│                                                                                  │
│  Areas (route groups):  (site) public  ·  (auth)  ·  /hq internal  ·  /portal    │
│        │ Server Components, Server Actions, Route Handlers (webhooks, forms)     │
│        ▼                                                                         │
│  src/modules/<domain>/   domain logic: validation (Zod) → permission check →     │
│                          repository (Supabase) → audit/outbox                    │
│  src/lib/                supabase clients · env · logger · errors                │
│  src/components/         ui (shadcn, restyled) · brand · layouts                 │
└──────┬───────────────────────────┬─────────────────────┬─────────────────────────┘
       │ user JWT (RLS applies)     │ service role (server-only, narrow)   │ provider adapters
┌──────▼───────────────────────────▼──────┐   ┌──────────▼──────────────────────────┐
│ Supabase                                │   │ OpenAI · Resend · Razorpay · others │
│  Postgres (RLS on every table)          │   │ (each behind an adapter with a      │
│  Auth (invite-only, MFA for staff)      │   │  mock and a NOT_CONFIGURED state)   │
│  Storage (private buckets + policies)   │   └─────────────────────────────────────┘
│  Queues/cron (pgmq, pg_cron) → worker   │
└─────────────────────────────────────────┘
```

## 2. Stack evaluation (versions checked on the npm registry, 2026-12-04)

| Requested           | Latest found                                             | Verdict                        | Notes                                                                                                                                                                                                                                  |
| ------------------- | -------------------------------------------------------- | ------------------------------ | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Next.js, App Router | 16.5.0                                                   | **Use**                        | Node ≥ 20.9 required (Node 24.21.0 installed). React 18.2+ or 19 peer. Next 16 names the request interceptor `proxy.ts` (formerly `middleware.ts`)                                                                                     |
| React               | 19.3.1                                                   | **Use**                        | Required by Next 16                                                                                                                                                                                                                    |
| TypeScript          | 7.0.2                                                    | **Use, but pin 6.0.x**         | `typescript-eslint` 8.74 and `eslint-config-next` both require TypeScript `<6.1.0`. TypeScript 7 would break linting. Move to 7 when the linters support it                                                                            |
| Tailwind CSS        | 4.3.5                                                    | **Use**                        | v4 CSS-first config (`@theme`). Brand tokens become CSS variables                                                                                                                                                                      |
| shadcn/ui           | CLI 4.24.1                                               | **Use, restyled**              | Supports Tailwind v4 and React 19. It copies component source into the repo, so we own and restyle it. Used for behaviour and accessibility (Radix), never for its default look (see DESIGN_SYSTEM_PLAN §6)                            |
| Framer Motion       | `motion` 14.14.0                                         | **Use the `motion` package**   | Framer Motion is now published as `motion` (`motion/react`). The `framer-motion` name is the same code. Use `LazyMotion` + `m` components in small client islands to keep the public bundle small; `MotionConfig reducedMotion="user"` |
| PostgreSQL          | via Supabase                                             | **Use**                        | Postgres is the system of record                                                                                                                                                                                                       |
| Supabase            | CLI 3.5.0, `supabase-js` 2.120.0, `@supabase/ssr` 0.12.7 | **Use**                        | `@supabase/ssr` handles cookie sessions in the App Router. **The local stack needs Docker Desktop, which is not installed** (§5, risk K-01)                                                                                            |
| Supabase Auth       | —                                                        | **Use**                        | Invite-only, with no public sign-up. Email OTP/magic link; TOTP MFA required for staff (AD-08)                                                                                                                                         |
| Supabase Storage    | —                                                        | **Use**                        | Private buckets with storage RLS policies; signed URLs                                                                                                                                                                                 |
| OpenAI API          | `openai` 7.69.0                                          | **Use, behind the AI gateway** | Server-only. Sending business data needs the founder's approval first                                                                                                                                                                  |
| Resend              | 6.41.0                                                   | **Use, behind an adapter**     | Mock adapter locally. The local Supabase stack catches auth emails in its own inbox                                                                                                                                                    |
| Razorpay            | `razorpay` 2.9.8 (Node)                                  | **Use, test mode only**        | Orders created server-side, Checkout in the browser, signatures verified server-side, webhooks verified and idempotent. Live mode needs KYC and founder approval                                                                       |
| Playwright          | 1.65.2                                                   | **Use**                        | E2E + `@axe-core/playwright` accessibility checks                                                                                                                                                                                      |
| Vitest              | 5.1.2 (Vite 8.4.1)                                       | **Use, with a fallback**       | Supports Node 24. Risk on this machine: Windows App Control has blocked native bundler binaries before (Vite 8 uses a native binary). Phase 01 tests it first; the fallback is Vitest 4 on Vite 7 (K-04)                               |
| Zod                 | 4.6.7                                                    | **Add**                        | One validation library for forms, Server Actions, route handlers, env and webhooks                                                                                                                                                     |
| ESLint / Prettier   | 10.16.0 / 3.10.2                                         | **Add**                        | Flat config with `eslint-config-next`                                                                                                                                                                                                  |

**Not added, and why:** no ORM (AD-05); no Turborepo or monorepo tooling (AD-02); no external CMS (AD-12); no Redis (AD-14); no separate state library (Server Components plus URL state cover it; add one only if a real need appears); no Vercel AI SDK (the official `openai` SDK is enough; revisit if streaming UI gets complex).

## 3. Architectural decisions

Each entry gives the decision, why, and what it costs.

**AD-01: One Next.js application for all twelve modules (modular monolith).**
_Why:_ one auth session, one design system, one deployment, no duplicated code. Next.js splits code per route, so the public site does not ship admin code. _Cost:_ a bug in shared code can affect every area. This is mitigated by module boundaries (AD-03) and tests. _Exit:_ if `/hq` ever needs separate scaling or release cadence, it can move to its own app, because the modules do not depend on routes.

**AD-02: A single package, not a monorepo.**
_Why:_ with one app there is nothing to share across packages yet. Turborepo and workspaces would add configuration without benefit. _Revisit when_ a second deployable (for example a separate worker image) needs shared code.

**AD-03: Domain modules under `src/modules/<domain>`.**
Each module owns its tables, validation schemas, server functions and UI pieces, and exposes a small public API (`index.ts`). Modules: `identity`, `organizations`, `cms`, `crm`, `projects`, `portal`, `workspace`, `finance`, `hr`, `marketing`, `ai`, `automation`, `integrations`, `notifications`, `audit`, `files`. _Rules:_ routes call modules, never the database directly. A module never reads another module's tables; it calls that module's API. Lint rules enforce the import direction from Phase 01.

**AD-04: Four route areas.**
`(site)` public marketing at `/`; `(auth)` sign-in, invite acceptance, MFA at `/sign-in` and similar; `/hq` the internal platform (admin dashboard, employee workspace, CRM, projects, finance and HR, studios, AI core, automation, CMS, integrations); `/portal` the client portal. _Why one internal area:_ staff modules share a shell and navigation, and permissions decide what each person sees, so the admin dashboard and the employee workspace are views inside `/hq`. The name `hq` is a proposal and is easy to change. Subdomains (for example `portal.ayavacreatives.com`) can come at the publishing phase without code changes.

**AD-05: Supabase SQL migrations are the schema's source of truth; no ORM.**
_Why:_ RLS policies, functions, triggers, storage policies and pgmq live in SQL anyway. A second schema language (Prisma or Drizzle) would mean two sources of truth. Type safety comes from `supabase gen types typescript`. _Cost:_ complex reporting queries are written as SQL views or RPC functions. That is acceptable, and those are testable with pgTAP.

**AD-06: Two Supabase clients, used deliberately.**
(1) **User client**: carries the signed-in user's JWT, so RLS applies. It is used for all user-facing reads and writes. (2) **Service client**: uses the service-role key, bypasses RLS, and lives only in files that import `server-only`. It is limited to webhooks, queue workers and invite creation, and every use is logged. It is never available to client components.

**AD-07: Authorization is defence in depth.**
Layer 1: `proxy.ts` redirects unauthenticated users away from `/hq` and `/portal`. Layer 2: every Server Action and route handler calls `requirePermission(ctx, 'crm.lead.update')`. Layer 3: RLS policies in Postgres check membership and role, so even a bug in layers 1–2 cannot read another tenant's data. Roles and permissions live in tables, never in user-editable `user_metadata`.

**AD-08: Identity model.**
`auth.users` (Supabase) → `profiles` (1:1) → `memberships` (user × organization × role). The organization types are `agency` (Ayava itself, exactly one row) and `client`. Staff are members of the agency organization; client users are members of their client organization. There is no public sign-up: users join by invitation only. Staff must enrol TOTP MFA, and `/hq` requires the AAL2 session level, which RLS checks too.

**AD-09: Multi-tenancy for clients.**
Every client-visible row carries `organization_id`. RLS allows a client user to see only rows of organizations they belong to. A test suite in pgTAP tries cross-tenant reads and writes and must fail them.

**AD-10: Mutations go through Server Actions or route handlers, validated with Zod.**
Server Actions are used for in-app forms (Next.js checks the origin). Route handlers are used for webhooks, public form posts and file downloads. Every input is parsed with Zod before use, and errors return a typed result, never a stack trace.

**AD-11: Rendering strategy.**
The public site uses static rendering and ISR, revalidated on demand when CMS content is published (`revalidateTag`). `/hq` and `/portal` are dynamic and never cached across users. Client components are small islands (motion, menus, forms).

**AD-12: The CMS is built in, on Supabase.**
Content types (pages built from typed sections, services, industries, case studies, insights, team, FAQs, jobs, navigation, footer, site settings, media) are stored in Postgres, with a status of draft → in review → published → archived, version history and preview. _Why not an external CMS:_ one more vendor, account and permission system; built in, the CMS shares auth, audit and the design system. _Cost:_ the editor UI must be built (Phase 03).

**AD-13: Every external provider sits behind an adapter.**
Each adapter in `src/modules/integrations/providers/<name>` has a real implementation, a deterministic mock for tests, and an honest `NOT_CONFIGURED` state. Business code never imports a vendor SDK directly.

**AD-14: Background work runs on a Postgres-backed queue.**
Supabase Queues (pgmq) and `pg_cron` schedules feed a small Node worker process (`scripts/worker`) for email, automation runs, AI jobs and integration syncs. Side effects are written to an **outbox** in the same transaction as the business change, then delivered by the worker, so nothing is lost if a provider is down. No Redis.

**AD-15: The AI gateway (AYAVA AI CORE).**
`src/modules/ai` provides model aliases (for example `fast` and `smart`, mapped to OpenAI models in config), a tool registry where each tool declares its required permission and side-effect level, and an approval queue (side-effecting tools never run without an approved request). It also records cost and token usage per call, logs prompts and responses with secrets and unnecessary PII removed, and caps usage per user and per day. AI output is treated as untrusted input.

**AD-16: Payments with Razorpay.**
The server creates a Razorpay Order from a server-side invoice amount, never from a client value. The browser opens Razorpay Checkout. The server verifies the payment signature with HMAC-SHA256 and a timing-safe compare. The webhook handler verifies the `X-Razorpay-Signature` header over the raw body and processes each event id once (idempotency table). Invoice state changes only through an explicit state machine. Card data never touches our servers.

**AD-17: Files.**
Supabase Storage uses private buckets per purpose (`cms-media` public-read for published media only, `project-files`, `hr-documents`, `finance-documents`). Uploads go through a server check of size, MIME type and extension. Paths are generated by the server and never taken from the filename. Downloads use short-lived signed URLs.

**AD-18: Observability.**
A structured JSON logger with request ids and a redaction list; an audit log table (append-only, written by the server) for every privileged action; error boundaries with friendly recovery screens. Hosted error tracking is chosen at the publishing phase.

**AD-19: Testing pyramid.**
Vitest for units and components; pgTAP (`supabase test db`) for RLS and database functions; Playwright plus axe for E2E and accessibility. A single `pnpm check` script runs all gates locally and must pass before a phase closes.

**AD-20: Exact version pins with pnpm.**
pnpm 12 (installed), exact versions, a committed lockfile, `pnpm audit` in the check pipeline, and a review before any dependency is added.

## 4. Data domains (first draft, detailed per phase)

| Domain                   | Core tables (draft)                                                                                         | Phase                 |
| ------------------------ | ----------------------------------------------------------------------------------------------------------- | --------------------- |
| identity / organizations | `organizations`, `profiles`, `memberships`, `roles`, `permissions`, `role_permissions`, `invitations`       | 02                    |
| audit                    | `audit_log` (append-only), `outbox`, `processed_events`                                                     | 02                    |
| files                    | storage buckets + `file_objects` metadata                                                                   | 02                    |
| cms                      | `content_entries`, `content_versions`, `content_types`, `media_assets`, `navigation_menus`, `site_settings` | 03                    |
| crm                      | `leads`, `contacts`, `companies`, `deals`, `pipeline_stages`, `activities`, `proposals`                     | 04 (lead capture), 06 |
| projects / portal        | `projects`, `milestones`, `tasks`, `deliverables`, `approvals`, `comments`                                  | 07                    |
| workspace / hr           | `employees`, `time_entries`, `leave_requests`, `hr_documents`                                               | 08                    |
| finance                  | `quotes`, `invoices`, `invoice_lines`, `payments`, `expenses`, `tax_rates`                                  | 09                    |
| ai                       | `ai_conversations`, `ai_messages`, `ai_tool_calls`, `ai_approvals`, `ai_usage`                              | 10                    |
| automation               | `workflows`, `workflow_versions`, `workflow_runs`, `workflow_steps`                                         | 11                    |
| marketing                | `campaigns`, `content_calendar_items`, `social_posts`, `creative_briefs`                                    | 12                    |
| integrations             | `integration_connections`, `integration_credentials` (encrypted, via Supabase Vault), `integration_health`  | 13                    |

## 5. Compatibility findings and constraints on this machine

| ID   | Finding                                                                                                                                           | Effect                                                                                                              | Proposal                                                                                                                                                                                                                                                                                |
| ---- | ------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| K-01 | **Docker is not installed**, and neither is the Supabase CLI or `psql`. WSL 2 is the default WSL version, but the WSL component may need enabling | The local Supabase stack (Postgres, Auth, Storage, local mail inbox) cannot run. This blocks Phase 02, not Phase 01 | Founder approves installing **Docker Desktop (WSL 2 backend) + Supabase CLI**, which is the fully local option. Alternative: a hosted Supabase _development_ project (free tier, no production data). It is a remote service, so it needs explicit approval under the local-first rules |
| K-02 | TypeScript 7 is incompatible with the current linters                                                                                             | Lint would fail                                                                                                     | Pin TypeScript 6.0.x (AD-20)                                                                                                                                                                                                                                                            |
| K-03 | Framer Motion is published as `motion`                                                                                                            | Import paths differ from older guides                                                                               | Use `motion/react`                                                                                                                                                                                                                                                                      |
| K-04 | Vitest 5 / Vite 8 use a native binary that Windows App Control may block                                                                          | Unit tests might not start                                                                                          | Try it first in Phase 01; fall back to Vitest 4 / Vite 7 and record the decision                                                                                                                                                                                                        |
| K-05 | The workspace folder name contains a space                                                                                                        | Some tools mis-handle unquoted paths                                                                                | Quote paths in scripts; tested in Phase 01                                                                                                                                                                                                                                              |
| K-06 | Razorpay live mode needs business KYC                                                                                                             | Only test mode is possible                                                                                          | Test keys only until the publishing phase                                                                                                                                                                                                                                               |
| K-07 | No flat logo file was found (resolved in Phase 01: JPG logo files supplied, no SVG yet)                                                           | Colour tokens are provisional                                                                                       | Founder supplies the logo (DESIGN_SYSTEM_PLAN §2)                                                                                                                                                                                                                                       |

## 6. What is deliberately not decided yet

Hosting and deployment target; production email domain; error-tracking vendor; which integrations beyond OpenAI, Resend and Razorpay (Google Workspace, Meta, Google Ads, and so on); HR scope (payroll in or out); multilingual support. Each gets a decision before the phase that needs it.

## Amendments in Phase 01 (2026-12-04)

| Decision                                                           | Change                                                                                                                      | Reason                                                                                                                                                                                                 |
| ------------------------------------------------------------------ | --------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| Stack table, shadcn/ui "Use, restyled" (§2)                        | Interactive primitives use the `radix-ui` package directly, with Ayava styling written by hand. The shadcn CLI was not run. | shadcn's value here is Radix behaviour, which we keep. Its generated files and variable names would all have been rewritten anyway. This adds no dependency beyond `radix-ui`, which shadcn also uses. |
| AD-04 (route areas): the employee workspace as a view inside `/hq` | `/workspace` is reserved as its own top-level route; `/hq` stays the admin area.                                            | The Phase 01 brief reserves `/`, `/portal`, `/workspace`, `/hq` and `/hq/ai`. Whether `/workspace` shares the HQ shell is decided in Phase 08.                                                         |
| Env validation and logger (Phase 01 in the roadmap)                | Not built in Phase 01.                                                                                                      | Phase 01 has no server code, secrets or integrations that would use them. Moved to Phase 02, where Supabase introduces the first environment variables.                                                |
