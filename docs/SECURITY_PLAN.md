# Security Plan

|        |                                                                    |
| ------ | ------------------------------------------------------------------ |
| Phase  | 00 (planning). Controls are built in the phase listed against each |
| Date   | 2026-12-04                                                         |
| Status | **Proposed**                                                       |

## 1. What we protect

| Asset                                                                  | Sensitivity                 | Main threats                                                          |
| ---------------------------------------------------------------------- | --------------------------- | --------------------------------------------------------------------- |
| Client data (projects, files, approvals, invoices)                     | High, contractual           | Cross-tenant leaks, unauthorised download                             |
| Leads and contacts (personal data)                                     | High, legal (DPDP Act 2023) | Leakage, scraping, misuse, over-retention                             |
| Employee and HR records                                                | Very high                   | Unauthorised internal access                                          |
| Financial records and payment state                                    | High                        | Tampering, fake "paid" status, duplicate charges                      |
| Credentials: API keys, service-role key, webhook secrets, OAuth tokens | Critical                    | Exposure in repo, bundle, logs or AI prompts                          |
| Admin accounts                                                         | Critical                    | Phishing, credential stuffing, session theft                          |
| Public website                                                         | Reputation                  | Defacement through the CMS, XSS, fake content                         |
| AI tools                                                               | High                        | Prompt injection leading to unauthorised actions or data exfiltration |

## 2. Roles (initial proposal, FD-09)

| Role             | Area   | Summary                                                                               |
| ---------------- | ------ | ------------------------------------------------------------------------------------- |
| `super_admin`    | HQ     | Everything, including roles, integrations and finance. The founder only. MFA required |
| `admin`          | HQ     | Operations, users (not super admins), settings                                        |
| `manager`        | HQ     | CRM, projects and studios for their teams; approvals                                  |
| `employee`       | HQ     | Own workspace; assigned projects and tasks; studio drafts                             |
| `finance` / `hr` | HQ     | Their domain only (combinable with other roles)                                       |
| `client_owner`   | Portal | Their organization: approvals, invoices, inviting colleagues                          |
| `client_member`  | Portal | Their organization: view, comment, upload                                             |

Permissions are fine-grained (`crm.lead.update`, `finance.invoice.issue`, `cms.entry.publish`…) and attached to roles in tables. Checks use permissions, never role names.

## 3. Controls

### 3.1 Authentication (Phase 02)

- Supabase Auth with **no public sign-up**. Staff and clients join only by invitation (single-use, expiring tokens).
- Sign-in by email OTP / magic link, plus **mandatory TOTP MFA for all staff**. `/hq` requires session level AAL2, enforced in `proxy.ts`, in server checks and in RLS (`auth.jwt() ->> 'aal'`).
- Sessions use httpOnly, Secure, SameSite=Lax cookies through `@supabase/ssr`, refreshed in `proxy.ts`. Short JWT lifetime with refresh rotation.
- Rate limits on sign-in and OTP (Supabase Auth limits plus our own per-IP and per-email limits on public forms).
- Account recovery for staff: an admin-assisted MFA reset, logged in the audit log.

### 3.2 Authorization (Phase 02, then every phase)

Defence in depth (TECHNICAL_ARCHITECTURE AD-07):

1. `proxy.ts` area guards.
2. `requirePermission()` in every Server Action, route handler and server query.
3. **RLS enabled on every table, with no exceptions.** Policies check membership and permission, and tenant identity always comes from `auth.uid()`, never from request data.
4. pgTAP tests per table: allowed actor can, other roles cannot, other tenant cannot.
5. Hiding a button is never treated as authorization.

### 3.3 Secrets (Phase 01)

- Values live only in `.env.local` (git-ignored). `.env.example` holds names only.
- `src/lib/env.ts` validates variables with Zod at startup and splits **server** from **public** variables. Only `NEXT_PUBLIC_*` reach the browser, and nothing secret may use that prefix.
- Server-only modules import `server-only`, so the build fails if a client component imports them.
- A secret-scan script runs in `pnpm check` (patterns for keys, tokens, private keys; forbidden files such as `.env.local`).
- Secrets never go into logs, error messages, analytics or AI prompts. The logger has a redaction list.
- Integration credentials are stored encrypted in Supabase Vault and decrypted only server-side (Phase 13).

### 3.4 Input and output (every phase)

- Zod validation at every boundary: forms, Server Actions, route handlers, webhooks, env, and AI tool arguments.
- React escapes output by default. `dangerouslySetInnerHTML` is banned by lint, except for CMS rich text that has passed a strict allow-list sanitiser, and (added 2026-12-05, Prompt 02) structured data in `src/components/site/json-ld.tsx`: a server component that serialises a typed object with `JSON.stringify` and escapes `<` as `<`, so the output cannot close the script element. React offers no other way to emit a JSON-LD script without HTML-escaping it into invalid JSON. Nothing user-supplied reaches it.
- No raw SQL string building. Queries go through `supabase-js` parameters or SQL functions with typed arguments.
- SSRF: the server fetches only allow-listed provider hosts. User-supplied URLs (for example in integrations) are validated, and private IP ranges are blocked.

### 3.5 Web security headers (Phase 01 baseline, enforced by Phase 14)

`Content-Security-Policy` with per-request nonces (report-only first, then enforced); `Strict-Transport-Security`; `X-Content-Type-Options: nosniff`; `Referrer-Policy: strict-origin-when-cross-origin`; `Permissions-Policy` (camera, microphone and geolocation off unless needed); `frame-ancestors 'none'` (Razorpay Checkout's domains are allowed in `frame-src` and `script-src` only where checkout runs).

### 3.6 CSRF

Server Actions get Next.js's built-in origin check. Route handlers that mutate state check the `Origin` header against the site URL, and session cookies are SameSite=Lax. Webhooks are authenticated by signature, not cookies.

### 3.7 Public forms and abuse (Phase 04)

Each submission is stored first, then notified. Protection: honeypot field, minimum fill time, per-IP and per-email rate limits (a database-backed counter, so it survives restarts), a body size cap, and an idempotency key so double submits are ignored. A CAPTCHA (Cloudflare Turnstile) is added only if spam appears, as a founder decision.

### 3.8 Files (Phase 02 / 07)

Private buckets with storage RLS; server-side size, MIME and extension checks; server-generated paths (the filename is never trusted); short-lived signed URLs; an optional malware-scan hook before files become visible to other users (decided in Phase 07).

### 3.9 Payments (Phase 09)

- Amounts come from server-side invoices, never from the client.
- The Checkout signature is verified with HMAC-SHA256(order_id|payment_id, key_secret) and a timing-safe compare.
- The webhook verifies `X-Razorpay-Signature` over the **raw** body. Each event id is stored in `processed_events` (unique) so a replay does nothing. State changes follow the invoice state machine only.
- Test keys only until the publishing phase. No card data is stored or handled by us.

### 3.10 AI (Phase 10)

- The model never gets database access. It acts only through registered tools, and each tool checks the **calling user's** permissions.
- Side-effecting tools (send email, change status, create invoice…) create an approval request and never run directly.
- Prompt-injection posture: content from websites, emails, files or the CMS is treated as data. Tool calls are validated with Zod. Tool output that contains instructions is ignored.
- Data minimisation: send the minimum fields needed and never secrets. Business data goes to OpenAI only after founder approval (FD-12).
- Per-user and global token and cost caps; every call logged in `ai_usage`.

### 3.11 Audit and logging (Phase 02)

- The `audit_log` table is append-only: inserts come from server code only, it has no update or delete policies, and `super_admin` can read it. It records actor, action, target, organization, request id, time and a before/after summary.
- Structured JSON logs with request ids. No passwords, OTPs, tokens, full card or bank data, or unnecessary personal data.

### 3.12 Privacy and compliance (Phase 04 onward)

- India's **Digital Personal Data Protection Act, 2023**: a clear purpose and consent notice on forms, a privacy policy (draft for legal review), honouring access, correction and erasure requests, and a defined retention per data type.
- A cookie and analytics consent banner before any non-essential tracking.
- GST-compliant invoices reviewed by a CA before use (FD-11).

### 3.13 Dependencies and supply chain (Phase 01)

Exact pins; a committed lockfile; `pnpm audit` in `pnpm check`; pnpm's build-script allow-list (only reviewed packages may run install scripts); every new dependency justified in the phase report; no packages from unknown publishers.

### 3.14 Backups and recovery (Phase 01 / 02)

Local git history, plus scheduled `git bundle` backups copied to an external drive. Database dumps (`supabase db dump`) are encrypted when they leave the machine. A restore drill is part of Phase 14. No remote repository and no cloud backup without founder approval.

## 4. Threat model summary (STRIDE)

| Threat                 | Example                                                               | Primary controls                                                                            |
| ---------------------- | --------------------------------------------------------------------- | ------------------------------------------------------------------------------------------- |
| Spoofing               | Stolen staff password                                                 | Invite-only, OTP, mandatory MFA, short sessions                                             |
| Tampering              | Client edits an invoice amount or a "paid" flag                       | Server-side amounts, RLS, state machine, signed webhooks                                    |
| Repudiation            | "I never approved that"                                               | Audit log with actor and time; approvals recorded                                           |
| Information disclosure | Client A reads client B's files                                       | RLS + cross-tenant tests, private buckets, signed URLs                                      |
| Denial of service      | Form spam, AI cost blow-up                                            | Rate limits, size caps, AI budgets                                                          |
| Elevation of privilege | Employee grants self admin                                            | Role changes require `organizations.role.manage`, are audited, and super admin is protected |
| AI-specific            | Injected instruction in a lead message makes the agent email data out | Tools check permissions, approvals for side effects, inputs treated as data                 |

## 5. Security checklist for every phase report

Who can access this? Who can change it? Can the client fake a value? Can it be replayed? Can it be spammed? Can it leak personal data or secrets? Can it cause a duplicate financial action? Is there an RLS test? Is there an audit entry?
