import { readFileSync } from "node:fs";
import path from "node:path";
import { describe, expect, it } from "vitest";
import { duration, ease } from "../animations/tokens";
import { block, contrast, readCss, resolve } from "./css-tokens.test-utils";
import { allSwatches } from "./palette";

const tokensCss = readCss("src/design-system/tokens/tokens.css");
const themeCss = readCss("src/design-system/tokens/theme.css");
const primitives = block(tokensCss, ":root");
const dark = block(tokensCss, '[data-theme="dark"]');
const light = block(tokensCss, '[data-theme="light"]');

const d = (name: string) => resolve(`var(--${name})`, primitives, dark);
const l = (name: string) => resolve(`var(--${name})`, primitives, dark, light);
const p = (name: string) => resolve(`var(--ay-${name})`, primitives);

/** sRGB mix of a colour at `amount` over a background (approximates color-mix for subtle fills). */
function over(fg: string, amount: number, bg: string): string {
  const parse = (hex: string) => {
    const n = Number.parseInt(hex.replace("#", ""), 16);
    return [(n >> 16) & 255, (n >> 8) & 255, n & 255] as const;
  };
  const a = parse(fg);
  const b = parse(bg);
  const mixed = a.map((c, i) => Math.round(c * amount + (b[i] ?? 0) * (1 - amount)));
  return `#${mixed.map((c) => c.toString(16).padStart(2, "0")).join("")}`;
}

const AA_TEXT = 4.5;
const AA_NON_TEXT = 3;

describe("token files", () => {
  it("define every semantic token in both themes", () => {
    const darkNames = Object.keys(dark).sort();
    const lightNames = Object.keys(light)
      .filter((n) => !n.startsWith("--gradient"))
      .sort();
    expect(lightNames).toEqual(darkNames);
  });

  it("the browser themeColor in layout.tsx (a literal by necessity) equals --ay-midnight", () => {
    const layout = readFileSync(path.resolve(import.meta.dirname, "../../app/layout.tsx"), "utf8");
    const match = /themeColor:\s*"(#[0-9a-fA-F]{6})"/.exec(layout);
    expect(match?.[1]?.toLowerCase()).toBe(primitives["--ay-midnight"]);
  });

  it("palette.ts mirrors the primitives in tokens.css exactly", () => {
    for (const swatch of allSwatches) {
      expect(primitives[swatch.token], swatch.token).toBe(swatch.hex);
    }
  });

  it("motion tokens in TypeScript match the CSS durations and easings", () => {
    for (const [name, seconds] of Object.entries(duration)) {
      expect(primitives[`--duration-${name}`], name).toBe(`${Math.round(seconds * 1000)}ms`);
    }
    for (const [name, curve] of Object.entries(ease)) {
      const theme = block(themeCss, "@theme");
      const value = theme[`--ease-${name}`] ?? "";
      const args = value.slice(value.indexOf("(") + 1, value.lastIndexOf(")"));
      expect(value.startsWith("cubic-bezier("), name).toBe(true);
      expect(
        args.split(",").map((v) => Number(v.trim())),
        name,
      ).toEqual([...curve]);
    }
  });
});

describe("dark theme contrast (WCAG 2.2 AA)", () => {
  const surfaces = ["bg", "bg-secondary", "surface", "surface-elevated"];

  it.each(surfaces)("text tokens are ≥4.5:1 on %s", (surface) => {
    for (const text of ["fg", "fg-secondary", "fg-muted", "accent-text"]) {
      expect(contrast(d(text), d(surface)), `${text} on ${surface}`).toBeGreaterThanOrEqual(
        AA_TEXT,
      );
    }
  });

  it.each(surfaces)("control borders and focus ring are ≥3:1 on %s", (surface) => {
    expect(contrast(d("border-strong"), d(surface))).toBeGreaterThanOrEqual(AA_NON_TEXT);
    expect(contrast(d("focus-ring"), d(surface))).toBeGreaterThanOrEqual(AA_NON_TEXT);
  });

  it("text on brand fills, brand badges and every gradient stop is ≥4.5:1", () => {
    expect(contrast(d("fg-on-brand"), d("brand"))).toBeGreaterThanOrEqual(AA_TEXT);
    /* Badge tone="brand": accent text on --selected (16% cyan over the surface) */
    for (const surface of ["bg", "surface"]) {
      const fill = over(p("cyan"), 0.16, d(surface));
      expect(contrast(d("accent-text"), fill), surface).toBeGreaterThanOrEqual(AA_TEXT);
    }
    for (const stop of ["emerald", "turquoise", "cyan", "blue"]) {
      expect(contrast(d("fg-on-gradient"), p(stop)), stop).toBeGreaterThanOrEqual(AA_TEXT);
    }
  });

  it("announcement bar: text is ≥4.5:1 on every stop, gradient highlight on the middle stops", () => {
    const stops = {
      emerald: over(p("emerald"), 0.52, p("deep")),
      turquoise: over(p("turquoise"), 0.2, p("deep")),
      deep: p("deep"),
      cyan: over(p("cyan"), 0.16, p("deep")),
    };
    for (const [name, fill] of Object.entries(stops)) {
      expect(contrast(d("fg"), fill), name).toBeGreaterThanOrEqual(AA_TEXT);
    }
    /* the highlighted words sit in the middle of the bar, between the turquoise and deep stops */
    for (const textStop of ["emerald", "turquoise", "cyan"]) {
      for (const fill of [stops.turquoise, stops.deep]) {
        expect(contrast(p(textStop), fill), textStop).toBeGreaterThanOrEqual(AA_TEXT);
      }
    }
  });

  it("gradient text stops are ≥4.5:1 on the canvas", () => {
    for (const stop of ["emerald", "turquoise", "cyan"]) {
      expect(contrast(p(stop), d("bg")), stop).toBeGreaterThanOrEqual(AA_TEXT);
    }
  });

  it.each(["success", "warning", "error", "info"])(
    "%s text is ≥4.5:1 on surfaces and on its subtle badge fill",
    (status) => {
      for (const surface of ["bg", "surface"]) {
        expect(contrast(d(status), d(surface)), surface).toBeGreaterThanOrEqual(AA_TEXT);
        const badge = over(d(status), 0.14, d(surface));
        expect(contrast(d(status), badge), `${surface} badge`).toBeGreaterThanOrEqual(AA_TEXT);
      }
    },
  );
});

describe("light theme contrast (WCAG 2.2 AA)", () => {
  const surfaces = ["bg", "bg-secondary", "surface"];

  it.each(surfaces)("text tokens are ≥4.5:1 on %s", (surface) => {
    for (const text of ["fg", "fg-secondary", "fg-muted", "accent-text", "brand"]) {
      expect(contrast(l(text), l(surface)), `${text} on ${surface}`).toBeGreaterThanOrEqual(
        AA_TEXT,
      );
    }
  });

  it.each(surfaces)("control borders and focus ring are ≥3:1 on %s", (surface) => {
    expect(contrast(l("border-strong"), l(surface))).toBeGreaterThanOrEqual(AA_NON_TEXT);
    expect(contrast(l("focus-ring"), l(surface))).toBeGreaterThanOrEqual(AA_NON_TEXT);
  });

  it("text on brand fills and brand badges is ≥4.5:1", () => {
    expect(contrast(l("fg-on-brand"), l("brand"))).toBeGreaterThanOrEqual(AA_TEXT);
    /* Badge tone="brand": accent text on --selected (12% teal ink over the surface) */
    for (const surface of ["bg", "surface"]) {
      const fill = over(l("accent-text"), 0.12, l(surface));
      expect(contrast(l("accent-text"), fill), surface).toBeGreaterThanOrEqual(AA_TEXT);
    }
  });

  it("light gradient text stops are ≥4.5:1 on paper", () => {
    for (const stop of ["emerald-ink", "teal-ink", "blue-ink"]) {
      expect(contrast(p(stop), l("bg")), stop).toBeGreaterThanOrEqual(AA_TEXT);
    }
  });

  it.each(["success", "warning", "error", "info"])(
    "%s ink is ≥4.5:1 on surfaces and its subtle badge fill",
    (status) => {
      for (const surface of ["bg", "surface"]) {
        expect(contrast(l(status), l(surface)), surface).toBeGreaterThanOrEqual(AA_TEXT);
        const badge = over(l(status), 0.1, l(surface));
        expect(contrast(l(status), badge), `${surface} badge`).toBeGreaterThanOrEqual(AA_TEXT);
      }
    },
  );
});
