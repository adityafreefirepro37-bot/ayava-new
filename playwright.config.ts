import { defineConfig, devices } from "@playwright/test";

const PORT = Number(process.env.E2E_PORT ?? 3000);
const baseURL = `http://localhost:${PORT}`;

/**
 * E2E and accessibility tests against the development server (the showcase
 * and reserved routes exist only in development). Production behaviour is
 * checked separately by scripts/check.mjs (build + start + 404 smoke test).
 */
export default defineConfig({
  testDir: "./tests/e2e",
  fullyParallel: true,
  forbidOnly: Boolean(process.env.CI),
  retries: 0,
  /*
   * Dev-mode rendering of the full showcase is slow. With 3 workers on one dev
   * server, page loads exceeded 60 s and 8 tests timed out (all passed when re-run
   * alone). Fewer workers and a longer budget fix timing only; no assertion changed.
   */
  workers: 2,
  timeout: 120_000,
  expect: { timeout: 10_000 },
  reporter: [["list"]],
  use: {
    baseURL,
    trace: "retain-on-failure",
  },
  projects: [{ name: "chromium", use: { ...devices["Desktop Chrome"] } }],
  webServer: {
    command: `pnpm exec next dev --port ${PORT}`,
    url: `${baseURL}/design-system`,
    reuseExistingServer: true,
    timeout: 180_000,
  },
});
