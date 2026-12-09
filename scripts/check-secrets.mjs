#!/usr/bin/env node
/**
 * Secret scan (SECURITY_PLAN): fails if a likely credential appears in any
 * project file. It never opens .env.local or other real env files, and it
 * prints only the file, line and rule, never the matched value.
 *
 * Usage: node scripts/check-secrets.mjs
 */
import { readdirSync, readFileSync, statSync } from "node:fs";
import path from "node:path";

const root = path.resolve(import.meta.dirname, "..");

const skipDirs = new Set([
  "node_modules",
  ".next",
  ".git",
  "_archive",
  "coverage",
  "playwright-report",
  "test-results",
  ".turbo",
  ".local",
]);
const skipExtensions = new Set([
  ".png",
  ".jpg",
  ".jpeg",
  ".webp",
  ".avif",
  ".gif",
  ".ico",
  ".woff",
  ".woff2",
  ".pdf",
]);
/* Real env files are never read. .env.example holds names only and IS scanned. */
const isPrivateEnvFile = (name) => name.startsWith(".env") && name !== ".env.example";

const rules = [
  ["Private key block", /-----BEGIN (?:RSA |EC |OPENSSH |DSA )?PRIVATE KEY-----/],
  ["OpenAI key", /\bsk-(?:proj-|live-)?[A-Za-z0-9_-]{20,}/],
  ["Anthropic key", /\bsk-ant-[A-Za-z0-9_-]{20,}/],
  ["AWS access key", /\bAKIA[0-9A-Z]{16}\b/],
  ["GitHub token", /\bgh[pousr]_[A-Za-z0-9]{30,}\b/],
  ["Google API key", /\bAIza[0-9A-Za-z_-]{35}\b/],
  ["Slack token", /\bxox[abprs]-[A-Za-z0-9-]{10,}/],
  ["Stripe/Razorpay live key", /\b(?:sk|rk|rzp)_live_[A-Za-z0-9]{10,}/],
  ["Resend key", /\bre_[A-Za-z0-9]{8,}_[A-Za-z0-9]{16,}/],
  ["JWT", /\beyJ[A-Za-z0-9_-]{10,}\.eyJ[A-Za-z0-9_-]{10,}\.[A-Za-z0-9_-]{10,}/],
  [
    "Secret assigned in env syntax",
    /^\s*(?:export\s+)?[A-Z0-9_]*(?:SECRET|PRIVATE_KEY|SERVICE_ROLE_KEY|API_KEY|PASSWORD|TOKEN)[A-Z0-9_]*\s*=\s*["']?[^\s"'#]{8,}/m,
  ],
];

const findings = [];
let scanned = 0;

function walk(dir) {
  for (const entry of readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) {
      if (!skipDirs.has(entry.name)) walk(full);
      continue;
    }
    if (isPrivateEnvFile(entry.name)) continue;
    if (skipExtensions.has(path.extname(entry.name).toLowerCase())) continue;
    if (entry.name === "pnpm-lock.yaml") continue;
    if (statSync(full).size > 2_000_000) continue;
    scan(full);
  }
}

function scan(file) {
  scanned += 1;
  const text = readFileSync(file, "utf8");
  const lines = text.split(/\r?\n/);
  lines.forEach((line, index) => {
    if (line.includes("secret-scan: allow")) return;
    for (const [name, pattern] of rules) {
      if (pattern.test(line)) {
        findings.push(`${path.relative(root, file)}:${index + 1}  ${name}`);
      }
    }
  });
}

walk(root);

if (findings.length > 0) {
  console.error(
    `Secret scan FAILED: ${findings.length} finding(s) in ${scanned} files (values not shown):`,
  );
  for (const finding of findings) console.error(`  ${finding}`);
  process.exit(1);
}
console.log(
  `Secret scan passed: ${scanned} files, no credentials found (real .env files are never read).`,
);
