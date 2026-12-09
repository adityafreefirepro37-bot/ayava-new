# Project Vision: Ayava Creatives V2

|           |                                                                                 |
| --------- | ------------------------------------------------------------------------------- |
| Phase     | 00: Greenfield project initialization (planning only)                           |
| Date      | 2026-12-04                                                                      |
| Status    | **Draft for founder approval.** Nothing in Phase 01 starts until it is approved |
| Workspace | `C:\Users\adity\Downloads\Ayava website V2` (exclusive)                         |

## 1. The company

| Fact          | Value                                                                                                            | Source                                                                                                |
| ------------- | ---------------------------------------------------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------- |
| Company       | Ayava Creatives                                                                                                  | Founder brief                                                                                         |
| Domain        | ayavacreatives.com                                                                                               | Founder brief                                                                                         |
| Location      | Dehradun, Uttarakhand, India                                                                                     | Founder brief                                                                                         |
| Tagline       | **CREATE. CONNECT. CONVERT.**                                                                                    | Founder brief (approved for public use)                                                               |
| Positioning   | A digital marketing, creative technology and AI-powered growth agency helping businesses build, market and scale | Founder brief                                                                                         |
| Brand colours | Midnight Navy, Deep Navy, Electric Cyan, Turquoise, Emerald Green, Electric Blue, White, Mist Grey               | Founder brief; exact values come from the original logo (not yet supplied, see DESIGN_SYSTEM_PLAN §2) |

Anything not in this table (client names, results, awards, team size, years in business, phone numbers, offers) is **unverified** and does not appear in the product until the founder confirms it.

## 2. What we are building

One unified platform. A single secure backend and a single design system serve twelve modules:

|     | Module                     | Who uses it                    | Purpose                                                                                   |
| --- | -------------------------- | ------------------------------ | ----------------------------------------------------------------------------------------- |
| A   | Public marketing website   | Prospects, clients, candidates | Explain the agency, prove capability with verified work, capture qualified leads          |
| B   | Enterprise admin dashboard | Founder, admins                | Run the business: overview, users, roles, settings, audit                                 |
| C   | CRM and sales management   | Sales, founder                 | Leads, contacts, companies, pipeline, activities, proposals                               |
| D   | Client portal              | Client users (invite-only)     | Projects, deliverables, approvals, files, invoices, reports for _their_ organisation only |
| E   | Employee workspace         | Staff                          | My tasks, my projects, time, leave, documents, notifications                              |
| F   | Project management         | Staff, clients (limited)       | Projects, milestones, tasks, deliverables, approvals                                      |
| G   | Finance and HR             | Founder, finance, HR           | Quotes, invoices (GST), payments (Razorpay), expenses; employee records, leave            |
| H   | Marketing studios          | Marketing team                 | Content calendar, social posts, campaigns, creative briefs, SEO workspace                 |
| I   | AYAVA AI CORE              | Staff (by permission)          | AI assistants and agents that act only through approved, permission-checked tools         |
| J   | Workflow automation        | Admins                         | Triggers → conditions → actions, with run history and retries                             |
| K   | CMS                        | Content editors                | All public-site content, with draft → review → published and version history              |
| L   | Integration management     | Admins                         | Connect, monitor and revoke third-party services; credentials stored securely             |

## 3. Principles

1. **Greenfield.** Nothing from the previous AYAVA NEXUS project is recovered, copied, imported or referenced: no code, components, layouts, routes, schemas, APIs, auth or architecture. The previous project is not modified.
2. **Truth over decoration.** No invented clients, results, testimonials, awards or statistics. Sections that need proof render only from verified records and are hidden when none exist.
3. **Nothing pretends to work.** A button that does nothing is not shipped. An integration without credentials says `NOT_CONFIGURED` and never fakes success.
4. **The server decides.** Prices, permissions, payment state and tenant identity are determined server-side. The database enforces access with Row Level Security.
5. **One design language.** The approved Ayava references define the look. Every module, public or internal, uses the same tokens and components.
6. **Local-first.** Everything runs on this machine. Source is kept in git with two public GitHub repositories (founder's choice), pushed only when the founder asks (FD-14, revised 2026-12-09). No deployment, no production changes.
7. **Content is data.** Every piece of public-site content lives in the CMS, not in component code.
8. **Phased and verified.** Each phase ends with checks that actually ran, reported honestly, and waits for founder approval.

## 4. Who it serves

| Audience                                                   | What they need                                                                 |
| ---------------------------------------------------------- | ------------------------------------------------------------------------------ |
| Prospective clients (Indian SMEs and growing brands first) | Understand services quickly, trust the agency, book a call or request an audit |
| Existing clients                                           | One place to see progress, approve work, download files, pay invoices          |
| Ayava staff                                                | One workspace instead of scattered tools; less admin, more delivery            |
| Founder                                                    | A command view of sales, delivery, finance and team, with an audit trail       |
| Candidates                                                 | Open roles and a working application form                                      |

## 5. What success looks like (targets, not claims)

| Area                    | Target                                                                                                        |
| ----------------------- | ------------------------------------------------------------------------------------------------------------- |
| Public site performance | LCP ≤ 2.5 s, INP ≤ 200 ms, CLS ≤ 0.1 on mobile (lab + field)                                                  |
| Accessibility           | WCAG 2.2 AA; automated axe checks on every page; keyboard-complete                                            |
| Security                | No secret in the repo or the client bundle; RLS on every table; MFA for staff; audited privileged actions     |
| Lead capture            | Every submission is stored before any email is sent; nothing is lost if email fails                           |
| Quality                 | Strict TypeScript; unit, RLS and E2E tests in a local check pipeline that must be green before a phase closes |

## 6. Out of scope for now

- Deployment, hosting, DNS, production email domains, live payment keys: a separate "publishing" phase with its own approval.
- Native mobile apps.
- Selling software to other agencies (multi-agency SaaS). The data model allows many _client_ organisations, not many agencies.
- Content that has not been verified by the founder.

## 7. Decisions that need the founder (summary)

Full list in DEVELOPMENT_ROADMAP §4. The ones that shape Phase 01 and 02:

1. Approve the stack evaluation in TECHNICAL_ARCHITECTURE §2: TypeScript is pinned to 6.0.x, and the Vitest fallback is ready.
2. Supply the original logo file (colours are provisional until then).
3. Confirm which design references are approved.
4. Approve installing Docker Desktop and the Supabase CLI, which the local Supabase stack needs (a system-level install).
5. Choose the display and body typefaces (shortlist in DESIGN_SYSTEM_PLAN §3).
