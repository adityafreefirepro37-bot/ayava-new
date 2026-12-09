"use client";

import { m } from "motion/react";
import type { ReactNode } from "react";
import { presets, staggerContainer, type PresetName } from "./presets";
import { stagger as staggerTokens } from "./tokens";

type RevealTag = "div" | "section" | "li" | "ul" | "ol" | "article";

/*
 * Reduced motion: every element rendered here carries data-reveal, and
 * globals.css forces `opacity: 1; transform: none` on it (with !important,
 * which outranks inline styles and running animations) when the user asks
 * for reduced motion. That holds from the first paint, before hydration, so
 * reduced-motion users never see movement or a hidden-then-shown flash.
 */

interface RevealProps {
  children: ReactNode;
  /** Animation preset. Default: fadeUp. */
  preset?: PresetName;
  /** Seconds before the animation starts. */
  delay?: number;
  /** Animate once when scrolled into view (default) or immediately on mount. */
  trigger?: "inView" | "mount";
  as?: RevealTag;
  className?: string;
}

/** Scroll reveal without scroll-jacking: plays once, never pins or hijacks scrolling. */
export function Reveal({
  children,
  preset = "fadeUp",
  delay = 0,
  trigger = "inView",
  as = "div",
  className,
}: RevealProps) {
  const Component = m[as];
  const animateProps =
    trigger === "mount"
      ? { animate: "visible" as const }
      : { whileInView: "visible" as const, viewport: { once: true, amount: 0.2 } };
  return (
    <Component
      className={className}
      initial="hidden"
      {...animateProps}
      variants={presets[preset]}
      transition={{ delay }}
      data-reveal={preset}
    >
      {children}
    </Component>
  );
}

interface StaggerProps {
  children: ReactNode;
  gap?: keyof typeof staggerTokens;
  as?: RevealTag;
  className?: string;
}

/** Staggered group: wrap children in <StaggerItem>. */
export function Stagger({ children, gap = "base", as = "div", className }: StaggerProps) {
  const Component = m[as];
  return (
    <Component
      className={className}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.15 }}
      variants={staggerContainer(staggerTokens[gap])}
      data-reveal="stagger"
    >
      {children}
    </Component>
  );
}

export function StaggerItem({
  children,
  preset = "fadeUp",
  as = "div",
  className,
}: {
  children: ReactNode;
  preset?: PresetName;
  as?: RevealTag;
  className?: string;
}) {
  const Component = m[as];
  return (
    <Component className={className} variants={presets[preset]} data-reveal={preset}>
      {children}
    </Component>
  );
}
