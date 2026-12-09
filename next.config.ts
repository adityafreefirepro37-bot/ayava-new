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
  images: {
    formats: ["image/avif", "image/webp"],
  },
  async headers() {
    return [{ source: "/:path*", headers: securityHeaders }];
  },
};

export default nextConfig;
