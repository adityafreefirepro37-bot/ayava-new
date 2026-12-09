import { readFileSync } from "node:fs";
import path from "node:path";

const root = path.resolve(import.meta.dirname, "../../..");

/** Read a CSS file relative to the project root, with comments stripped. */
export function readCss(relative: string): string {
  return readFileSync(path.join(root, relative), "utf8").replace(/\/\*[\s\S]*?\*\//g, "");
}

function escapeRegExp(text: string): string {
  return text.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
}

/** Custom-property declarations of the first rule whose selector line matches `selector`. */
export function block(css: string, selector: string): Record<string, string> {
  const match = new RegExp(`(^|\\n)\\s*${escapeRegExp(selector)}\\s*\\{([\\s\\S]*?)\\n\\}`).exec(
    css,
  );
  if (!match?.[2]) throw new Error(`No rule for ${selector}`);
  const out: Record<string, string> = {};
  for (const decl of match[2].split(";")) {
    const i = decl.indexOf(":");
    if (i < 0) continue;
    const name = decl.slice(0, i).trim();
    if (name.startsWith("--"))
      out[name] = decl
        .slice(i + 1)
        .trim()
        .replace(/\s+/g, " ");
  }
  return out;
}

/** Resolve a var() chain to its final value using the given scopes (later scopes win). */
export function resolve(value: string, ...scopes: Record<string, string>[]): string {
  let current = value;
  for (let i = 0; i < 10; i++) {
    const m = /^var\((--[\w-]+)\)$/.exec(current.trim());
    if (!m?.[1]) return current.trim();
    const name = m[1];
    const found = [...scopes].reverse().find((s) => name in s)?.[name];
    if (found === undefined) throw new Error(`Unresolved ${name}`);
    current = found;
  }
  throw new Error(`var() chain too deep: ${value}`);
}

function channel(c: number): number {
  const s = c / 255;
  return s <= 0.04045 ? s / 12.92 : ((s + 0.055) / 1.055) ** 2.4;
}

/** WCAG relative luminance of a #rrggbb colour. */
export function luminance(hex: string): number {
  const h = hex.replace("#", "");
  const full =
    h.length === 3
      ? h
          .split("")
          .map((x) => x + x)
          .join("")
      : h;
  const n = Number.parseInt(full, 16);
  return (
    0.2126 * channel((n >> 16) & 255) + 0.7152 * channel((n >> 8) & 255) + 0.0722 * channel(n & 255)
  );
}

/** WCAG contrast ratio between two #rrggbb colours. */
export function contrast(a: string, b: string): number {
  const [l1, l2] = [luminance(a), luminance(b)].sort((x, y) => y - x) as [number, number];
  return (l1 + 0.05) / (l2 + 0.05);
}
