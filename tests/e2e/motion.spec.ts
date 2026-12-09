import { expect, test } from "@playwright/test";
import { open } from "./helpers";

test.describe("reduced motion", () => {
  test.use({ reducedMotion: "reduce" });

  test("reveal content is visible immediately and nothing animates", async ({ page }) => {
    await open(page, "/design-system#motion");
    /* Motion wrappers are forced to rest by CSS: fully opaque, untransformed, from the first paint */
    const reveals = page.locator("[data-reveal]");
    expect(await reveals.count()).toBeGreaterThan(0);
    const states = await reveals.evaluateAll((els) =>
      els.map((el) => {
        const style = getComputedStyle(el);
        return `${style.opacity}|${style.transform}`;
      }),
    );
    for (const state of states) expect(state).toBe("1|none");
    await expect(page.getByText("fadeUp", { exact: true })).toBeVisible();

    const durations = await page.evaluate(() =>
      [...document.querySelectorAll<HTMLElement>(".animate-gradient-shift, .animate-shimmer")].map(
        (el) => getComputedStyle(el).animationDuration,
      ),
    );
    expect(durations.length).toBeGreaterThan(0);
    for (const value of durations) expect(Number.parseFloat(value)).toBeLessThanOrEqual(0.01);
  });
});

test.describe("full motion", () => {
  test.use({ reducedMotion: "no-preference" });

  test("reveal presets animate to fully visible", async ({ page }) => {
    await open(page, "/design-system#motion");
    const reveal = page.locator('[data-reveal="fadeUp"]').first();
    await expect(reveal).toHaveCount(1);
    await expect.poll(() => reveal.evaluate((el) => getComputedStyle(el).opacity)).toBe("1");
  });

  test("the page never scroll-jacks: wheel scrolling moves the page normally", async ({ page }) => {
    await open(page, "/design-system");
    const before = await page.evaluate(() => window.scrollY);
    await page.mouse.wheel(0, 600);
    await expect.poll(() => page.evaluate(() => window.scrollY)).toBeGreaterThan(before + 300);
  });
});
