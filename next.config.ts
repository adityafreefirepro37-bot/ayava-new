import path from "node:path";
import type { NextConfig } from "next";

/**
 * Security headers baseline (SECURITY_PLAN §3.5). CSP with nonces arrives with
 * the first real pages; these headers are safe for every route today.
 */
const securityHeaders = [
  { key: "X-Content-Type-Options", value: "nosniff" },
  { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
  { key: "X-Frame-Options", value: "DENY" },
  {
    key: "Permissions-Policy",
    value: "camera=(), microphone=(), geolocation=(), interest-cohort=()",
  },
];

const nextConfig: NextConfig = {
  reactStrictMode: true,
  poweredByHeader: false,
  /* Pin the workspace root: a stray lockfile in the home folder must not be picked up. */
  turbopack: { root: path.resolve(import.meta.dirname) },
  experimental: {
    /*
     * Run PostCSS (Tailwind) in worker threads, not child processes. Hostinger's
     * build sandbox blocks the loopback TCP connection child processes use
     * ("Node.js worker processes could not connect to Turbopack"). On Node
     * 24.13.1+ Next falls back to child processes, so Hostinger must build on
     * Node 22 (2026-12-09).
     */
    turbopackPluginRuntimeStrategy: "workerThreads",
  },
  images: {
    formats: ["image/avif", "image/webp"],
  },
  async headers() {
    return [{ source: "/:path*", headers: securityHeaders }];
  },
};

export default nextConfig;
