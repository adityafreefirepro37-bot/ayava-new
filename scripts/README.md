# scripts

- `check.mjs`: the local quality gate behind `pnpm check`. It runs, in order: secret scan, Prettier check, typecheck, ESLint, unit tests, production build, a production smoke test (`/` returns 200; the dev-only routes return 404), then E2E + axe. Pass `--skip-e2e` for a faster run.
- `check-secrets.mjs`: scans project files for credential patterns. Prints file, line and rule only, never the matched value. Never opens real `.env*` files (only `.env.example`).
