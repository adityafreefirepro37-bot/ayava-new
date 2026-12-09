/**
 * Read-only mirror of the brand primitives in tokens.css, for documentation
 * and the design-system showcase. Components never use these values: they use
 * the semantic Tailwind utilities (bg-surface, text-fg, …). A unit test keeps
 * this list identical to tokens.css.
 */
export interface Swatch {
  token: `--ay-${string}`;
  name: string;
  hex: string;
  role: string;
}

export const brandSwatches: readonly Swatch[] = [
  { token: "--ay-midnight", name: "Midnight Navy", hex: "#06131d", role: "Canvas" },
  { token: "--ay-deep", name: "Deep Navy", hex: "#0a1c2a", role: "Secondary background" },
  { token: "--ay-surface", name: "Dark Surface", hex: "#0f2536", role: "Cards, inputs" },
  { token: "--ay-elevated", name: "Elevated", hex: "#14304a", role: "Menus, dialogs" },
  {
    token: "--ay-emerald",
    name: "Emerald",
    hex: "#10d480",
    role: "Gradient start, success-adjacent",
  },
  { token: "--ay-turquoise", name: "Turquoise", hex: "#03c4b5", role: "Accent text, hover" },
  { token: "--ay-cyan", name: "Electric Cyan", hex: "#07b4dc", role: "Primary brand, focus" },
  { token: "--ay-blue", name: "Electric Blue", hex: "#0a8ee7", role: "Gradient end" },
  { token: "--ay-white", name: "White", hex: "#ffffff", role: "Primary text" },
  { token: "--ay-mist", name: "Mist Grey", hex: "#b8c9d3", role: "Secondary text" },
  { token: "--ay-muted", name: "Muted Grey", hex: "#8299a8", role: "Muted text" },
  { token: "--ay-line", name: "Line", hex: "#1e3a4f", role: "Decorative borders" },
  { token: "--ay-line-strong", name: "Line strong", hex: "#6a8799", role: "Control borders" },
];

export const lightSwatches: readonly Swatch[] = [
  { token: "--ay-paper", name: "Paper", hex: "#f4f8fa", role: "Light canvas" },
  { token: "--ay-paper-2", name: "Paper 2", hex: "#eaf1f5", role: "Light secondary" },
  { token: "--ay-paper-raised", name: "Paper raised", hex: "#ffffff", role: "Light cards" },
  { token: "--ay-ink", name: "Ink", hex: "#06131d", role: "Light primary text" },
  { token: "--ay-ink-2", name: "Ink 2", hex: "#3e5566", role: "Light secondary text" },
  { token: "--ay-ink-3", name: "Ink 3", hex: "#4a6070", role: "Light muted text" },
  {
    token: "--ay-paper-line",
    name: "Paper line",
    hex: "#d5e1e8",
    role: "Light decorative borders",
  },
  {
    token: "--ay-paper-line-strong",
    name: "Paper line strong",
    hex: "#6f8697",
    role: "Light control borders",
  },
  { token: "--ay-teal-ink", name: "Teal ink", hex: "#067084", role: "Light brand, accent text" },
  { token: "--ay-blue-ink", name: "Blue ink", hex: "#0a6fb8", role: "Light focus, hover" },
  { token: "--ay-emerald-ink", name: "Emerald ink", hex: "#067f6b", role: "Light gradient text" },
];

export const statusSwatches: readonly Swatch[] = [
  { token: "--ay-success", name: "Success", hex: "#3ddc97", role: "Dark theme" },
  { token: "--ay-warning", name: "Warning", hex: "#f5a524", role: "Dark theme" },
  { token: "--ay-error", name: "Error", hex: "#ff6b5e", role: "Dark theme" },
  { token: "--ay-info", name: "Info", hex: "#4fa8ff", role: "Dark theme" },
  { token: "--ay-success-ink", name: "Success ink", hex: "#057447", role: "Light theme" },
  { token: "--ay-warning-ink", name: "Warning ink", hex: "#8a5a00", role: "Light theme" },
  { token: "--ay-error-ink", name: "Error ink", hex: "#b83226", role: "Light theme" },
  { token: "--ay-info-ink", name: "Info ink", hex: "#1b65b8", role: "Light theme" },
];

export const allSwatches: readonly Swatch[] = [
  ...brandSwatches,
  ...lightSwatches,
  ...statusSwatches,
];
