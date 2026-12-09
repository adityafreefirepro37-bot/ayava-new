import { expect, test } from "@playwright/test";
import { open } from "./helpers";

test("skip link is the first tab stop and moves focus to main", async ({ page }) => {
  await open(page, "/design-system");
  await page.keyboard.press("Tab");
  const skip = page.getByRole("link", { name: "Skip to main content" });
  await expect(skip).toBeFocused();
  await expect(skip).toBeInViewport();
  await page.keyboard.press("Enter");
  await expect(page).toHaveURL(/#main$/);
  await page.keyboard.press("Tab");
  const insideMain = await page.evaluate(() =>
    document.querySelector("main")?.contains(document.activeElement),
  );
  expect(insideMain).toBe(true);
});

test("modal traps focus, closes on Escape and returns focus", async ({ page }) => {
  await open(page, "/design-system#interaction");
  const trigger = page.getByRole("button", { name: "Open modal" });
  await trigger.focus();
  await page.keyboard.press("Enter");
  const dialog = page.getByRole("dialog", { name: "Modal title" });
  await expect(dialog).toBeVisible();
  for (let i = 0; i < 6; i++) {
    await page.keyboard.press("Tab");
    expect(await dialog.evaluate((el) => el.contains(document.activeElement))).toBe(true);
  }
  await page.keyboard.press("Escape");
  await expect(dialog).toBeHidden();
  await expect(trigger).toBeFocused();
});

test("dropdown opens from the keyboard and arrow keys move through items", async ({ page }) => {
  await open(page, "/design-system#interaction");
  const trigger = page.getByRole("button", { name: "Actions" });
  await trigger.focus();
  await page.keyboard.press("Enter");
  const menu = page.getByRole("menu");
  await expect(menu).toBeVisible();
  await page.keyboard.press("ArrowDown");
  await expect(page.getByRole("menuitem", { name: "Export" })).toBeFocused();
  await page.keyboard.press("Escape");
  await expect(menu).toBeHidden();
  await expect(trigger).toBeFocused();
});

test("tabs move with arrow keys", async ({ page }) => {
  await open(page, "/design-system#interaction");
  const overview = page.getByRole("tab", { name: "Overview" });
  await overview.focus();
  await page.keyboard.press("ArrowRight");
  await expect(page.getByRole("tab", { name: "Details" })).toBeFocused();
  await expect(page.getByRole("tab", { name: "Details" })).toHaveAttribute("aria-selected", "true");
});

test("form errors are announced, linked and focused", async ({ page }) => {
  await open(page, "/design-system#forms");
  await page.getByRole("button", { name: "Validate form" }).click();
  const name = page.getByRole("textbox", { name: /Name/ });
  await expect(name).toBeFocused();
  await expect(name).toHaveAttribute("aria-invalid", "true");
  await expect(name).toHaveAccessibleDescription("Enter your name.");
});

test("every focusable element shows a visible focus indicator", async ({ page }) => {
  await open(page, "/design-system");
  const missing: string[] = [];
  for (let i = 0; i < 40; i++) {
    await page.keyboard.press("Tab");
    const info = await page.evaluate(() => {
      const el = document.activeElement as HTMLElement | null;
      if (!el || el === document.body) return null;
      const style = getComputedStyle(el);
      const after = getComputedStyle(el, "::after");
      const visible =
        (style.outlineStyle !== "none" && Number.parseFloat(style.outlineWidth) > 0) ||
        (after.outlineStyle !== "none" && Number.parseFloat(after.outlineWidth) > 0) ||
        style.boxShadow !== "none";
      return { visible, label: `${el.tagName} ${el.textContent?.trim().slice(0, 30) ?? ""}` };
    });
    if (info && !info.visible) missing.push(info.label);
  }
  expect(missing).toEqual([]);
});
