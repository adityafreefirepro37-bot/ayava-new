import { useId } from "react";
import fullOnBlack from "@brand/ayava-logo-full-on-black.jpg";
import wordmarkBlackOnWhite from "@brand/ayava-wordmark-black-on-white.jpg";
import wordmarkWhiteOnBlack from "@brand/ayava-wordmark-white-on-black.jpg";
import { cn } from "@/lib/cn";

/**
 * Renders the ORIGINAL supplied logo files (design/brand/), never a redrawing.
 *
 * The files are JPGs on a flat black or white background with no
 * transparency. CSS blend modes cannot remove that background reliably (they
 * fail inside any transparent stacking context, such as a sticky header), so
 * each file is drawn inside an inline SVG with a colour-matrix filter:
 *
 * - on-black files: alpha rises with brightness, so black becomes transparent
 *   and white letters, the gradient "V", rules and dots keep their colours;
 * - on-white file: alpha rises with darkness, so white becomes transparent.
 *
 * Variants:
 * - `wordmark` (navigation, footers): picks the on-black file on dark surfaces
 *   and the on-white file on light surfaces ([data-theme="light"]) by itself.
 * - `stacked` (full logo, mark above wordmark): dark surfaces only. The
 *   supplied light variant is unusable (dark mark on black) and is not used.
 * - `lockup` (header, reference 01a): the "A" mark, cropped from the full
 *   logo file, beside the wordmark file. Dark surfaces only. Both pieces are
 *   the original artwork; only their placement is composed here.
 *
 * The viewBox crops each file's empty margins (measured content bounds plus
 * 8px). When the founder supplies SVG or transparent PNG masters, replace
 * this component's internals; its props stay the same.
 */
export type LogoVariant = "wordmark" | "stacked" | "lockup";

export interface LogoProps {
  variant?: LogoVariant;
  /** Wordmark only. `auto` follows the nearest data-theme. */
  surface?: "auto" | "dark" | "light";
  /** Rendered height in px; width follows the artwork's aspect ratio. */
  height?: number;
  /** Accessible name. Pass "" when the logo sits inside a link or heading that is already named. */
  alt?: string;
  className?: string;
}

interface Artwork {
  file: { src: string; width: number; height: number };
  /** Content bounds within the file */
  box: { x: number; y: number; w: number; h: number };
  background: "black" | "white";
}

const files = {
  wordmarkDark: {
    file: wordmarkWhiteOnBlack,
    box: { x: 145, y: 163, w: 1007, h: 276 },
    background: "black",
  },
  wordmarkLight: {
    file: wordmarkBlackOnWhite,
    box: { x: 115, y: 168, w: 1051, h: 304 },
    background: "white",
  },
  stacked: { file: fullOnBlack, box: { x: 34, y: 54, w: 431, h: 391 }, background: "black" },
  /* the "A" mark only: the top part of the full logo, above the wordmark */
  mark: { file: fullOnBlack, box: { x: 104, y: 54, w: 294, h: 252 }, background: "black" },
} as const satisfies Record<string, Artwork>;

/* Alpha from brightness (on black) or darkness (on white). RGB is untouched. */
const matrices = {
  black: "1 0 0 0 0  0 1 0 0 0  0 0 1 0 0  0.9 0.9 0.9 0 -0.05",
  white: "1 0 0 0 0  0 1 0 0 0  0 0 1 0 0  -0.9 -0.9 -0.9 0 2.65",
} as const;

function ArtworkSvg({
  art,
  height,
  id,
  className,
  a11y,
}: {
  art: Artwork;
  height: number;
  id: string;
  className?: string;
  a11y: Record<string, unknown>;
}) {
  const { file, box, background } = art;
  const width = Math.round((box.w / box.h) * height);
  return (
    <svg
      viewBox={`${box.x} ${box.y} ${box.w} ${box.h}`}
      width={width}
      height={height}
      focusable="false"
      className={cn("block h-auto max-w-full shrink-0 select-none", className)}
      {...a11y}
    >
      <filter id={id} colorInterpolationFilters="sRGB" x="0" y="0" width="100%" height="100%">
        <feColorMatrix type="matrix" values={matrices[background]} />
      </filter>
      <image href={file.src} width={file.width} height={file.height} filter={`url(#${id})`} />
    </svg>
  );
}

export function Logo({
  variant = "wordmark",
  surface = "auto",
  height = 40,
  alt = "Ayava Creatives",
  className,
}: LogoProps) {
  const id = useId().replace(/[^a-zA-Z0-9_-]/g, "");
  const a11y = alt ? { role: "img", "aria-label": alt } : { "aria-hidden": true };
  const hidden = { "aria-hidden": true };

  if (variant === "stacked") {
    return (
      <span data-logo="stacked" className={cn("inline-block", className)}>
        <ArtworkSvg art={files.stacked} height={height} id={`${id}-s`} a11y={a11y} />
      </span>
    );
  }

  if (variant === "lockup") {
    return (
      <span
        data-logo="lockup"
        className={cn("inline-flex items-center gap-[0.3em]", className)}
        style={{ fontSize: height }}
        {...a11y}
      >
        <ArtworkSvg art={files.mark} height={height} id={`${id}-m`} a11y={hidden} />
        <ArtworkSvg
          art={files.wordmarkDark}
          height={Math.round(height * 0.9)}
          id={`${id}-w`}
          a11y={hidden}
        />
      </span>
    );
  }

  if (surface !== "auto") {
    const art = surface === "light" ? files.wordmarkLight : files.wordmarkDark;
    return (
      <span data-logo={`wordmark-${surface}`} className={cn("inline-block", className)}>
        <ArtworkSvg art={art} height={height} id={`${id}-w`} a11y={a11y} />
      </span>
    );
  }

  /* auto: both files are present; CSS shows the one that matches the theme. */
  return (
    <span data-logo="wordmark-auto" className={cn("inline-block", className)} {...a11y}>
      <ArtworkSvg
        art={files.wordmarkDark}
        height={height}
        id={`${id}-d`}
        a11y={hidden}
        className="theme-light:hidden"
      />
      <ArtworkSvg
        art={files.wordmarkLight}
        height={height}
        id={`${id}-l`}
        a11y={hidden}
        className="hidden theme-light:block"
      />
    </span>
  );
}
