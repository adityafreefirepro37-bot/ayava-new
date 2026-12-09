/**
 * Motion tokens for JavaScript animations (motion/react).
 * Mirrors the CSS custom properties in tokens.css / theme.css; a unit test
 * (tokens.test.ts) fails if the two drift apart.
 */
export const duration = {
  instant: 0.12,
  fast: 0.2,
  base: 0.32,
  slow: 0.56,
  slower: 0.9,
} as const;

export const ease = {
  standard: [0.2, 0, 0, 1],
  emphasized: [0.16, 1, 0.3, 1],
  exit: [0.4, 0, 1, 1],
} as const satisfies Record<string, readonly [number, number, number, number]>;

/** Travel distances for reveals, in px. Kept small on purpose (no big swoops). */
export const distance = {
  sm: 8,
  md: 16,
  lg: 28,
} as const;

/** Delay between items in a staggered group, in seconds. */
export const stagger = {
  tight: 0.04,
  base: 0.07,
  relaxed: 0.12,
} as const;
