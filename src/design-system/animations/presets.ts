import type { Transition, Variants } from "motion/react";
import { distance, duration, ease, stagger } from "./tokens";

/**
 * Reusable animation presets. Only `opacity` and `transform` are animated, so
 * nothing causes layout shift. Under reduced motion, <MotionProvider> sets
 * `reducedMotion="user"`, which drops transform animations and keeps fades.
 */

const enter: Transition = { duration: duration.slow, ease: ease.emphasized };

export const fadeIn: Variants = {
  hidden: { opacity: 0 },
  visible: { opacity: 1, transition: { duration: duration.base, ease: ease.standard } },
};

export const fadeUp: Variants = {
  hidden: { opacity: 0, y: distance.md },
  visible: { opacity: 1, y: 0, transition: enter },
};

export const slideInLeft: Variants = {
  hidden: { opacity: 0, x: -distance.lg },
  visible: { opacity: 1, x: 0, transition: enter },
};

export const slideInRight: Variants = {
  hidden: { opacity: 0, x: distance.lg },
  visible: { opacity: 1, x: 0, transition: enter },
};

export const scaleReveal: Variants = {
  hidden: { opacity: 0, scale: 0.96 },
  visible: { opacity: 1, scale: 1, transition: enter },
};

/** Parent for staggered children; children use any preset above. */
export function staggerContainer(gap: number = stagger.base, delayChildren = 0): Variants {
  return {
    hidden: {},
    visible: { transition: { staggerChildren: gap, delayChildren } },
  };
}

/** Subtle hover lift for interactive cards (pointer devices only via whileHover). */
export const hoverLift = {
  rest: { y: 0 },
  hover: { y: -4, transition: { duration: duration.fast, ease: ease.standard } },
} satisfies Variants;

export const presets = {
  fadeIn,
  fadeUp,
  slideInLeft,
  slideInRight,
  scaleReveal,
} as const;

export type PresetName = keyof typeof presets;
