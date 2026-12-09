import { expect, test } from "@playwright/test";
import { isDevTooling, open } from "./helpers";

test("Sora and Inter load and are applied to headings and body text", async ({ page }) => {
  await open(page, "/design-system");
  const loaded = await page.evaluate(() =>
    [...document.fonts].filter((f) => f.status === "loaded").map((f) => f.family),
  );
  expect(loaded.some((family) => /sora/i.test(family))).toBe(true);
  expect(loaded.some((family) => /inter/i.test(family))).toBe(true);

  const headingFont = await page.locator("h1").evaluate((el) => getComputedStyle(el).fontFamily);
  const bodyFont = await page
    .locator("main p")
    .first()
    .evaluate((el) => getComputedStyle(el).fontFamily);
  expect(headingFont).toMatch(/sora/i);
  expect(bodyFont).toMatch(/inter/i);
});

test("logo files load from the original brand assets", async ({ page, request }) => {
  await open(page, "/design-system");
  const hrefs = await page
    .locator("[data-logo] image")
    .evaluateAll((images) => [...new Set(images.map((i) => i.getAttribute("href") ?? ""))]);
  expect(hrefs.length).toBeGreaterThanOrEqual(3);
  for (const href of hrefs) {
    expect(href).toMatch(/ayava-(wordmark|logo)-.*\.jpg$/);
    const response = await request.get(href);
    expect(response.status(), href).toBe(200);
    expect(response.headers()["content-type"]).toContain("image/jpeg");
  }
  const navLogo = page.locator("header [data-logo]").first();
  await expect(navLogo).toBeVisible();
  const box = await navLogo.boundingBox();
  expect(box?.width ?? 0).toBeGreaterThan(80);
});

test("no broken images or failed asset requests", async ({ page }) => {
  const failed: string[] = [];
  page.on("response", (response) => {
    if (response.status() >= 400) failed.push(`${response.status()} ${response.url()}`);
  });
  page.on("requestfailed", (request) => {
    if (isDevTooling(request.url())) return;
    failed.push(`failed ${request.url()} (${request.failure()?.errorText ?? "unknown"})`);
  });
  await open(page, "/design-system");
  await open(page, "/");
  expect(failed).toEqual([]);
});

test("design tokens are centralised: components use semantic variables", async ({ page }) => {
  await open(page, "/design-system");
  const values = await page.evaluate(() => {
    const root = getComputedStyle(document.documentElement);
    return {
      bg: root.getPropertyValue("--bg").trim(),
      body: getComputedStyle(document.body).backgroundColor,
      brand: root.getPropertyValue("--brand").trim(),
    };
  });
  expect(values.bg).not.toBe("");
  expect(values.body).toBe("rgb(6, 19, 29)");
  expect(values.brand).not.toBe("");
});
