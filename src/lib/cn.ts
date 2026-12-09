import { clsx, type ClassValue } from "clsx";
import { extendTailwindMerge } from "tailwind-merge";

/**
 * tailwind-merge must know the custom scales, otherwise it treats
 * `text-heading-lg` as a colour (and drops it next to `text-fg`) or never
 * dedupes `rounded-panel` against `rounded-md`.
 */
const twMerge = extendTailwindMerge<"text-gradient" | "glow" | "measure">({
  extend: {
    theme: {
      text: [
        "display-2xl",
        "display-xl",
        "display-lg",
        "heading-xl",
        "heading-lg",
        "heading-md",
        "heading-sm",
        "body-lg",
        "body",
        "body-sm",
        "caption",
        "micro",
      ],
      radius: ["xs", "sm", "md", "lg", "xl", "panel", "pill"],
      shadow: ["sm", "md", "lg"],
      breakpoint: ["xs", "sm", "md", "lg", "xl", "2xl", "3xl"],
      tracking: ["tighter", "tight", "normal", "wide", "eyebrow"],
      leading: ["tight", "snug", "normal", "relaxed"],
    },
    classGroups: {
      "bg-image": [{ bg: ["gradient-brand", "gradient-cta", "gradient-panel"] }],
      "text-gradient": ["text-gradient"],
      glow: ["glow-sm", "glow-md", "glow-hero"],
      measure: ["measure-narrow", "measure", "measure-wide"],
    },
  },
});

/** Merge class names; later classes win over earlier conflicting ones. */
export function cn(...inputs: ClassValue[]): string {
  return twMerge(clsx(inputs));
}
