#!/usr/bin/env node
/**
 * Local quality gate: `pnpm check`. Runs every gate in order and prints a
 * summary. A gate that fails stops nothing else from running, so one run
 * shows every problem; the exit code is non-zero if any gate failed.
 *
 * Gates: secret scan, format, typecheck, lint, unit tests, production build,
 * production smoke test (public pages 200, dev-only routes 404), E2E + axe.
 *
 * Flags: --skip-e2e  skip the Playwright suite (it needs a free port 3000).
 */
import { spawn, spawnSync } from "node:child_process";
import { setTimeout as sleep } from "node:timers/promises";

const skipE2e = process.argv.includes("--skip-e2e");
const isWindows = process.platform === "win32";
const SMOKE_PORT = 3100;

function run(command, args) {
  const started = Date.now();
  const result = spawnSync(command, args, { stdio: "inherit", shell: isWindows });
  return { ok: result.status === 0, seconds: Math.round((Date.now() - started) / 1000) };
}

async function productionSmoke() {
  const started = Date.now();
  const server = spawn("pnpm", ["exec", "next", "start", "--port", String(SMOKE_PORT)], {
    stdio: "ignore",
    shell: isWindows,
  });
  const base = `http://localhost:${SMOKE_PORT}`;
  const expectations = [
    ["/", 200],
    /* public planned pages linked from the homepage */
    ["/services/meta-advertising", 200],
    ["/industries/real-estate", 200],
    ["/work", 200],
    ["/about", 200],
    ["/resources", 200],
    ["/contact", 200],
    ["/privacy", 200],
    ["/terms", 200],
    ["/careers", 200],
    ["/cookies", 200],
    ["/refund-policy", 200],
    ["/sitemap", 200],
    ["/services/not-a-real-service", 404],
    /* development-only routes */
    ["/design-system", 404],
    ["/portal", 404],
    ["/workspace", 404],
    ["/hq", 404],
    ["/hq/ai", 404],
  ];
  let ok = true;
  try {
    let ready = false;
    for (let i = 0; i < 60 && !ready; i++) {
      try {
        await fetch(base);
        ready = true;
      } catch {
        await sleep(1000);
      }
    }
    if (!ready) throw new Error("production server did not start");
    for (const [route, expected] of expectations) {
      const response = await fetch(base + route);
      const pass = response.status === expected;
      ok &&= pass;
      console.log(
        `  ${pass ? "ok  " : "FAIL"} ${route} → ${response.status} (expected ${expected})`,
      );
    }
  } catch (error) {
    ok = false;
    console.error(
      `  production smoke test error: ${error instanceof Error ? error.message : error}`,
    );
  } finally {
    if (isWindows && server.pid)
      spawnSync("taskkill", ["/pid", String(server.pid), "/T", "/F"], { stdio: "ignore" });
    else server.kill("SIGTERM");
  }
  return { ok, seconds: Math.round((Date.now() - started) / 1000) };
}

const results = [];
const gate = async (name, fn) => {
  console.log(`\n▶ ${name}`);
  const result = await fn();
  results.push({ name, ...result });
};

await gate("Secret scan", () => run("node", ["scripts/check-secrets.mjs"]));
await gate("Format (prettier --check)", () => run("pnpm", ["run", "format:check"]));
await gate("Typecheck (tsc)", () => run("pnpm", ["run", "typecheck"]));
await gate("Lint (eslint)", () => run("pnpm", ["run", "lint"]));
await gate("Unit tests (vitest)", () => run("pnpm", ["run", "test"]));
await gate("Production build (next build)", () => run("pnpm", ["run", "build"]));
const buildOk = results.at(-1)?.ok;
if (buildOk) await gate("Production smoke (public 200, dev-only 404)", productionSmoke);
else
  results.push({
    name: "Production smoke (public 200, dev-only 404)",
    ok: false,
    seconds: 0,
    skipped: "build failed",
  });
if (skipE2e)
  results.push({ name: "E2E + axe (playwright)", ok: true, seconds: 0, skipped: "--skip-e2e" });
else await gate("E2E + axe (playwright)", () => run("pnpm", ["run", "test:e2e"]));

console.log("\nSummary");
for (const r of results) {
  const status = r.skipped ? `SKIPPED (${r.skipped})` : r.ok ? "PASS" : "FAIL";
  console.log(`  ${status.padEnd(28)} ${r.name}${r.seconds ? ` · ${r.seconds}s` : ""}`);
}
const failed = results.filter((r) => !r.ok);
process.exit(failed.length > 0 ? 1 : 0);
