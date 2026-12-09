import type { Page } from "@playwright/test";

/** Collects console errors and uncaught page errors for the life of the page. */
export function trackErrors(page: Page): string[] {
  const errors: string[] = [];
  page.on("console", (message) => {
    if (message.type() === "error") errors.push(`console: ${message.text()}`);
  });
  page.on("pageerror", (error) => errors.push(`pageerror: ${error.message}`));
  return errors;
}

/**
 * Load a page and wait until fonts have loaded and React has hydrated.
 * Hydration is detected by React's own props key on every server-rendered
 * button: before that, clicks and key presses reach markup with no handlers
 * (a real race seen when the dev server is warm and the page loads quickly).
 */
export async function open(page: Page, path: string) {
  await page.goto(path, { waitUntil: "load" });
  await page.evaluate(() => document.fonts.ready);
  await page.waitForFunction(() =>
    [...document.querySelectorAll("button")].every((el) =>
      Object.keys(el).some((key) => key.startsWith("__reactProps")),
    ),
  );
}

/** Next.js dev-overlay requests (its own fonts and tooling); not app assets, absent in production. */
export function isDevTooling(url: string): boolean {
  return new URL(url).pathname.startsWith("/__nextjs");
}

/* Public pages the homepage links to that are not built yet (honest "planned page" notices). */
export const plannedRoutes = [
  "/services/meta-advertising",
  "/industries/real-estate",
  "/work",
  "/about",
  "/resources",
  "/contact",
  "/privacy",
  "/terms",
  "/careers",
  "/cookies",
  "/refund-policy",
] as const;

export const routes = [
  "/",
  ...plannedRoutes,
  "/sitemap",
  "/design-system",
  "/portal",
  "/workspace",
  "/hq",
  "/hq/ai",
] as const;

export const widths = [320, 375, 430, 768, 1024, 1280, 1440, 1920] as const;
