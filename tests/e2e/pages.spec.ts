import AxeBuilder from "@axe-core/playwright";
import { expect, test } from "@playwright/test";
import { open, routes, trackErrors } from "./helpers";

const WCAG_TAGS = ["wcag2a", "wcag2aa", "wcag21a", "wcag21aa", "wcag22aa"];

for (const route of routes) {
  test.describe(`route ${route}`, () => {
    test("loads with status 200 and no console errors", async ({ page }) => {
      const errors = trackErrors(page);
      const response = await page.goto(route, { waitUntil: "networkidle" });
      expect(response?.status()).toBe(200);
      await expect(page.locator("main#main")).toBeVisible();
      expect(errors).toEqual([]);
    });

    test("has no WCAG 2.2 AA violations (axe)", async ({ page }) => {
      await open(page, route);
      const results = await new AxeBuilder({ page }).withTags(WCAG_TAGS).analyze();
      const summary = results.violations.map((v) => ({
        id: v.id,
        impact: v.impact,
        nodes: v.nodes.slice(0, 5).map((n) => n.target.join(" ")),
      }));
      expect(summary).toEqual([]);
    });

    test("has exactly one h1 and a document title", async ({ page }) => {
      await open(page, route);
      await expect(page.locator("h1")).toHaveCount(1);
      await expect(page).toHaveTitle(/Ayava Creatives/);
    });
  });
}

test("reserved routes say they are development-only and not functional", async ({ page }) => {
  for (const route of ["/portal", "/workspace", "/hq", "/hq/ai"]) {
    await open(page, route);
    await expect(page.getByText("Development only · returns 404 in production")).toBeVisible();
    await expect(page.getByText("nothing here is functional yet", { exact: false })).toBeVisible();
  }
});

test("pages are not indexable", async ({ page }) => {
  for (const route of routes) {
    await open(page, route);
    await expect(page.locator('meta[name="robots"]')).toHaveAttribute("content", /noindex/);
  }
});
