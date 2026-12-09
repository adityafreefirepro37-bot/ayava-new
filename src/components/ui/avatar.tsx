"use client";

import { Avatar as RadixAvatar } from "radix-ui";
import { cn } from "@/lib/cn";

const sizes = {
  sm: "size-8 text-micro",
  md: "size-10 text-caption",
  lg: "size-14 text-body",
} as const;

export interface AvatarProps {
  /** Person or organisation name: used for alt text and initials. */
  name: string;
  /** Only real, consented photos. Without one, initials are shown. */
  src?: string;
  size?: keyof typeof sizes;
  /** Set when the name is already shown next to the avatar. */
  decorative?: boolean;
  className?: string;
}

function initials(name: string) {
  const parts = name.trim().split(/\s+/).filter(Boolean);
  const first = parts[0]?.[0] ?? "";
  const last = parts.length > 1 ? (parts[parts.length - 1]?.[0] ?? "") : "";
  return (first + last).toUpperCase();
}

export function Avatar({ name, src, size = "md", decorative = false, className }: AvatarProps) {
  return (
    <RadixAvatar.Root
      className={cn(
        "border-border bg-surface-elevated relative inline-flex shrink-0 overflow-hidden rounded-pill border",
        sizes[size],
        className,
      )}
      {...(decorative ? { "aria-hidden": true } : { role: "img", "aria-label": name })}
    >
      {src ? <RadixAvatar.Image src={src} alt="" className="size-full object-cover" /> : null}
      <RadixAvatar.Fallback
        delayMs={src ? 400 : 0}
        className="text-fg-secondary font-display flex size-full items-center justify-center font-semibold"
      >
        {initials(name)}
      </RadixAvatar.Fallback>
    </RadixAvatar.Root>
  );
}
