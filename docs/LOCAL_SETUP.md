# Local Setup

|        |                                                                                               |
| ------ | --------------------------------------------------------------------------------------------- |
| Phase  | 00, updated 01                                                                                |
| Date   | 2026-12-04                                                                                    |
| Status | Phase 01 commands work. Commands marked _(Phase 02)_ need Docker and the Supabase CLI (FD-05) |

## 1. Rules

- Everything runs locally. Source is pushed to two public GitHub repositories when the founder asks (FD-14); no deployment.
- Secrets live only in `.env.local`, which is git-ignored and never printed or shared.
- Test or mock providers only: Razorpay test mode, the Resend mock adapter, and the local Supabase mail inbox.

## 2. Prerequisites (checked 2026-12-04)

| Tool                               | Required                                           | Found                                                     | Status                                                                    |
| ---------------------------------- | -------------------------------------------------- | --------------------------------------------------------- | ------------------------------------------------------------------------- |
| Node.js                            | 24.x LTS                                           | v24.21.0                                                  | ✅                                                                        |
| pnpm                               | 12.x                                               | 12.4.1                                                    | ✅                                                                        |
| Git                                | any recent                                         | 2.54.0                                                    | Used: git with two public GitHub remotes (FD-14, revised 2026-12-09)      |
| Python                             | optional (scripts)                                 | 3.14.7                                                    | ✅                                                                        |
| **Docker Desktop** (WSL 2 backend) | needed for the local Supabase stack                | not installed                                             | ❌ needs founder approval (FD-05)                                         |
| **Supabase CLI**                   | migrations, local stack, type generation, DB tests | not installed                                             | ❌ installed with Docker (as a pnpm dev dependency, so no global install) |
| `psql`                             | optional                                           | not installed                                             | Not needed; the Supabase CLI and Studio cover it                          |
| WSL 2                              | needed by Docker Desktop                           | default version is 2; the WSL component may need enabling | ⚠️ checked during the Docker install                                      |

## 3. Workspace

```text
C:\Users\adity\Downloads\Ayava website V2
```

The path contains a space, so always quote it in scripts. The layout is in APPLICATION_STRUCTURE §1.

## 4. First-time setup

```powershell
cd "C:\Users\adity\Downloads\Ayava website V2"
```

```powershell
pnpm install
```

```powershell
Copy-Item .env.example .env.local
```

Then fill `.env.local` locally (never share it). Every value may stay empty at first: features without keys report `NOT_CONFIGURED`. Phase 01 reads no environment variables.

E2E tests need Playwright's Chromium. It was already installed on this machine; on a new machine run:

```powershell
pnpm exec playwright install chromium
```

Then start the app:

```powershell
pnpm dev
```

- http://localhost:3000 shows the holding page.
- http://localhost:3000/design-system shows the design-system showcase (development only).
- `/portal`, `/workspace`, `/hq` and `/hq/ai` show reserved-route notices in development and return 404 in production.

## 5. Daily commands

| Command                                                        | Does                                                                                                                                                       |
| -------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `pnpm dev`                                                     | Starts the app on http://localhost:3000                                                                                                                    |
| `pnpm check`                                                   | Runs every local gate: secret scan, format, typecheck, lint, unit tests, build, production smoke, E2E + axe. `node scripts/check.mjs --skip-e2e` skips E2E |
| `$env:E2E_PORT=3200; pnpm check`                               | Same, but E2E starts its own dev server on port 3200 instead of reusing one already running on 3000                                                        |
| `pnpm check:secrets`                                           | Secret scan only                                                                                                                                           |
| `pnpm typecheck` / `pnpm lint` / `pnpm test` / `pnpm test:e2e` | Single gates                                                                                                                                               |
| `pnpm format`                                                  | Formats the code                                                                                                                                           |
| `pnpm backup`                                                  | Not built yet (git is now in use, FD-14 revised)                                                                                                           |

## 6. Database and auth _(Phase 02, after Docker is approved)_

| Command                      | Does                                                                       |
| ---------------------------- | -------------------------------------------------------------------------- |
| `pnpm supabase start`        | Starts local Postgres, Auth, Storage, Studio and the mail inbox            |
| `pnpm supabase status`       | Prints local URLs and keys for `.env.local` (copy them; never commit them) |
| `pnpm db:reset`              | Recreates the local database from migrations plus development seed data    |
| `pnpm db:migrate:new <name>` | Creates a new migration file                                               |
| `pnpm db:types`              | Regenerates `src/types/database.ts`                                        |
| `pnpm db:test`               | Runs pgTAP tests, including RLS and cross-tenant tests                     |
| `pnpm supabase stop`         | Stops the stack                                                            |

Default local ports (Supabase CLI): API 54321, Postgres 54322, Studio 54323, mail inbox 54324. The app runs on 3000.

**If Docker is not approved:** a hosted Supabase _development_ project (free tier, test data only) can replace the local stack. It is a remote service, so it needs explicit approval, and the URL and keys still go only into `.env.local`.

## 7. Environment variables

See `.env.example` (names only). Summary:

| Variable                                                            | Scope                                                           | Needed from                |
| ------------------------------------------------------------------- | --------------------------------------------------------------- | -------------------------- |
| `NEXT_PUBLIC_SITE_URL`                                              | public                                                          | Phase 01                   |
| `NEXT_PUBLIC_SUPABASE_URL`, `NEXT_PUBLIC_SUPABASE_ANON_KEY`         | public (the anon key is safe only because RLS is on everywhere) | Phase 02                   |
| `SUPABASE_SERVICE_ROLE_KEY`                                         | **server only**                                                 | Phase 02                   |
| `RESEND_API_KEY`, `EMAIL_FROM`                                      | server only                                                     | Phase 04 (mock until then) |
| `OPENAI_API_KEY`                                                    | server only                                                     | Phase 10 (after FD-12)     |
| `RAZORPAY_KEY_ID`, `RAZORPAY_KEY_SECRET`, `RAZORPAY_WEBHOOK_SECRET` | server only (the key id is also sent to Checkout)               | Phase 09, test mode        |

## 8. Backups

The previous project in `Downloads` lost its working tree, so V2 plans for that:

**Current state:** the project is in git with two public GitHub remotes, `adityafreefirepro37-bot/ayava-new` (`origin`) and `officialayush20/ayava-v2` (`officialayush20`) (FD-14, revised 2026-12-09), which gives version history and an off-machine copy. The planned `git bundle` backup script is still not built.

Pushed commits are copied off this machine on GitHub. Uncommitted work and ignored files (`.env.local`, `_archive/`) are not: back those up separately.

## 9. Troubleshooting (expected issues)

| Symptom                                                                       | Likely cause                                                                     | Fix                                                                          |
| ----------------------------------------------------------------------------- | -------------------------------------------------------------------------------- | ---------------------------------------------------------------------------- |
| Unit tests fail to start with a blocked-binary or "Application Control" error | Windows App Control blocking the native bundler binary used by Vitest 5 / Vite 8 | Use the documented fallback: Vitest 4 / Vite 7 (TECHNICAL_ARCHITECTURE K-04) |
| Lint errors about an unsupported TypeScript version                           | TypeScript 7 installed                                                           | Keep TypeScript pinned to 6.0.x (K-02)                                       |
| `supabase start` fails                                                        | Docker Desktop not running, or WSL 2 not enabled                                 | Start Docker Desktop; enable WSL 2                                           |
| A path error mentioning `Ayava`                                               | Unquoted path with a space                                                       | Quote the path                                                               |
| A feature says `NOT_CONFIGURED`                                               | Missing key in `.env.local`                                                      | Expected behaviour; add a test key if approved                               |
