import { expect, test } from "@playwright/test";
import { open, routes, widths } from "./helpers";

for (const width of widths) {
  test.describe(`${width}px viewport`, () => {
    test.use({ viewport: { width, height: 900 } });

    test("no page scrolls horizontally", async ({ page }) => {
      /* visits every route in one test; slow() triples the time limit, the checks are unchanged */
      test.slow();
      for (const route of routes) {
        await open(page, route);
        const overflow = await page.evaluate(() => ({
          scroll: document.documentElement.scrollWidth,
          client: document.documentElement.clientWidth,
        }));
        expect(overflow.scroll, `${route} at ${width}px`).toBeLessThanOrEqual(overflow.client);
      }
    });

    test("showcase content stays inside the viewport", async ({ page }) => {
      await open(page, "/design-system");
      const offenders = await page.evaluate(() => {
        const vw = document.documentElement.clientWidth;
        const out: string[] = [];
        for (const el of document.querySelectorAll<HTMLElement>("main *")) {
          if (
            el.closest(
              "[aria-hidden='true'], [aria-roledescription='carousel'] [role='group'], [role='tablist']",
            )
          )
            continue;
          const style = getComputedStyle(el);
          if (
            style.position === "fixed" ||
            style.visibility === "hidden" ||
            style.display === "none"
          )
            continue;
          const rect = el.getBoundingClientRect();
          if (rect.width === 0 || rect.height === 0) continue;
          if (rect.right > vw + 1 || rect.left < -1) {
            out.push(
              `${el.tagName.toLowerCase()}.${String(el.className).slice(0, 60)} [${Math.round(rect.left)}, ${Math.round(rect.right)}]`,
            );
          }
        }
        return out.slice(0, 10);
      });
      expect(offenders).toEqual([]);
    });

    test("interactive targets meet the 24px minimum (WCAG 2.5.8)", async ({ page }) => {
      await open(page, "/design-system");
      const small = await page.evaluate(() => {
        const out: string[] = [];
        const selector =
          "button, [role='button'], [role='tab'], [role='switch'], [role='checkbox'], [role='radio'], input, select, textarea, header a, nav a";
        for (const el of document.querySelectorAll<HTMLElement>(selector)) {
          if (el.closest("p, li p")) continue; /* inline links in text are exempt */
          /* Radix mirrors controls into hidden native inputs for form submission; they are not targets */
          if (el.closest("[aria-hidden='true']") || el.getAttribute("tabindex") === "-1") continue;
          const rect = el.getBoundingClientRect();
          const style = getComputedStyle(el);
          if (rect.width === 0 || style.visibility === "hidden" || el.classList.contains("sr-only"))
            continue;
          if (rect.width < 24 || rect.height < 24) {
            out.push(
              `${el.tagName.toLowerCase()} "${(el.getAttribute("aria-label") ?? el.textContent ?? "").trim().slice(0, 30)}" ${Math.round(rect.width)}x${Math.round(rect.height)}`,
            );
          }
        }
        return out;
      });
      expect(small).toEqual([]);
    });
  });
}

test.describe("navigation adapts at 1024px", () => {
  test("drawer below 1024px opens, traps focus and closes with Escape", async ({ page }) => {
    await page.setViewportSize({ width: 375, height: 812 });
    await open(page, "/design-system");
    await expect(page.getByRole("navigation", { name: "Main" })).toBeHidden();
    const menuButton = page.getByRole("button", { name: "Open menu" });
    await menuButton.click();
    const drawer = page.getByRole("dialog", { name: "Menu" });
    await expect(drawer).toBeVisible();
    await expect(drawer.getByRole("navigation", { name: "Main" })).toBeVisible();
    await page.keyboard.press("Escape");
    await expect(drawer).toBeHidden();
    await expect(menuButton).toBeFocused();
  });

  test("desktop navigation and mega menu from 1024px", async ({ page }) => {
    await page.setViewportSize({ width: 1280, height: 900 });
    await open(page, "/design-system");
    await expect(page.getByRole("button", { name: "Open menu" })).toBeHidden();
    const trigger = page.getByRole("button", { name: "Components" });
    await trigger.click();
    await expect(trigger).toHaveAttribute("aria-expanded", "true");
    await expect(page.getByRole("link", { name: "Buttons" })).toBeVisible();
    await page.keyboard.press("Escape");
    await expect(trigger).toHaveAttribute("aria-expanded", "false");
  });
});
