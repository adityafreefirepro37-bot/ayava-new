/** First focusable element on every page; jumps past navigation to #main. */
export function SkipLink({ targetId = "main" }: { targetId?: string }) {
  return (
    <a
      href={`#${targetId}`}
      className="bg-surface-elevated text-fg rounded-md border-border-brand shadow-md fixed top-3 left-3 z-(--z-tooltip) -translate-y-[200%] border px-4 py-3 text-body-sm font-medium transition-ui focus-visible:translate-y-0"
    >
      Skip to main content
    </a>
  );
}
