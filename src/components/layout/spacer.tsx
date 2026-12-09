import { cn } from "@/lib/cn";

const sizes = {
  "4": "h-4",
  "8": "h-8",
  "12": "h-12",
  "16": "h-16",
  "24": "h-24",
  section: "h-(--section-y-sm)",
} as const;

/**
 * Vertical space between blocks that do not share a Stack. Prefer Stack gaps;
 * reach for Spacer only when the gap belongs to neither neighbour.
 */
export function Spacer({
  size = "8",
  className,
}: {
  size?: keyof typeof sizes;
  className?: string;
}) {
  return <div aria-hidden="true" className={cn("w-full shrink-0", sizes[size], className)} />;
}
