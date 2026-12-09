# CLAUDE.md: Ayava Creatives V2

Rules for AI agents working in `C:\Users\adity\Downloads\Ayava website V2`.

The `AGENTS.md` in the parent `Downloads` folder belongs to a different project (AAR CRAFT) and does **not** apply here.

## Hard rules

1. **Greenfield.** Never recover, copy, import, reuse or reference the previous AYAVA NEXUS project (`C:\Users\adity\Downloads\ayava redesign`), its components, layouts, routes, schemas, APIs, auth or architecture. Never modify it. `_archive/` holds an old audit of it: it is historical, not a source.
2. **Source control, no deployment.** On 2026-12-09 the founder asked for the project to be pushed to a new GitHub repository (FD-14 revised). Git and two remotes are allowed, both public and confirmed by the founder: `origin` (`adityafreefirepro37-bot/ayava-new`) and `officialayush20` (`officialayush20/ayava-v2`, added 2026-12-09). Push only when the founder asks. Everything committed is public: never commit secrets or unconfirmed private details. Still no deployment, no production changes.
3. **Secrets.** Never read, print, copy or commit secret values. Values live only in `.env.local`. Only `NEXT_PUBLIC_*` variables reach the browser.
4. **No fabrication.** No invented clients, testimonials, results, awards, statistics, contact details or offers. Proof sections render only from verified records. The design references' numbers and logos are illustrative, not facts (`docs/DESIGN_SYSTEM_PLAN.md` §8).
5. **Nothing fake.** No dead buttons presented as working. Unconfigured integrations report `NOT_CONFIGURED`. Never claim a check passed unless it ran.
6. **Phase discipline.** Follow `docs/DEVELOPMENT_ROADMAP.md` in order. Each phase waits for founder approval. Founder decisions are tracked as FD-xx there; never assume one.
7. **Architecture.** Follow `docs/TECHNICAL_ARCHITECTURE.md` (AD-xx) and `docs/APPLICATION_STRUCTURE.md`. Changing a decision means updating the document first, with the reason.
8. **Design.** Use only the tokens and components from `docs/DESIGN_SYSTEM_PLAN.md`. The original logo in `design/brand/` is the source of truth for colours.
9. **Security.** RLS on every table; `requirePermission()` on every privileged server operation; tenant identity from the session, never the request; Zod at every boundary (`docs/SECURITY_PLAN.md`).
10. **Dependencies.** Exact pins, no unnecessary packages, every addition justified in the phase report.

## Reporting

End every phase with sections for Implemented, Verified (commands actually run, with results), Not verified, and Known limitations.
