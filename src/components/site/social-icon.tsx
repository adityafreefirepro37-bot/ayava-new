import type { SocialNetwork } from "@/content/site/footer";

/*
 * Simple glyphs for the footer's social buttons, drawn from basic shapes in
 * currentColor (lucide-react 1.x ships no brand icons, and a package for five
 * glyphs is not justified). Replace with each network's official asset when
 * the profiles go live, if their brand rules require it.
 */
const glyphs: Record<SocialNetwork, React.ReactNode> = {
  linkedin: (
    <>
      <circle cx="6" cy="6.2" r="1.9" fill="currentColor" />
      <rect x="4.3" y="9" width="3.4" height="10.5" rx="0.4" fill="currentColor" />
      <path
        fill="currentColor"
        d="M10.2 9h3.2v1.6c.6-1.1 1.9-1.9 3.6-1.9 2.9 0 3.9 1.8 3.9 4.6v6.2h-3.4v-5.5c0-1.4-.4-2.4-1.8-2.4s-2.1 1-2.1 2.4v5.5h-3.4z"
      />
    </>
  ),
  instagram: (
    <g fill="none" stroke="currentColor" strokeWidth="2">
      <rect x="3" y="3" width="18" height="18" rx="5" />
      <circle cx="12" cy="12" r="4" />
      <circle cx="17.3" cy="6.7" r="0.6" fill="currentColor" />
    </g>
  ),
  youtube: (
    <path
      fill="currentColor"
      fillRule="evenodd"
      d="M6 5.5h12a4 4 0 0 1 4 4v5a4 4 0 0 1-4 4H6a4 4 0 0 1-4-4v-5a4 4 0 0 1 4-4zM10 9v6l5.2-3z"
    />
  ),
  x: (
    <>
      <path fill="currentColor" d="M3.5 3.5h5l12 17h-5z" />
      <path
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinecap="round"
        d="M19.5 3.5l-6.3 7.2M10.7 13.4 4.5 20.5"
      />
    </>
  ),
  whatsapp: (
    <>
      <path
        fill="none"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinejoin="round"
        d="M12 3.4a8.6 8.6 0 0 0-7.4 13l-1.2 4.2 4.3-1.1A8.6 8.6 0 1 0 12 3.4z"
      />
      <path
        fill="currentColor"
        d="M9.1 7.9c.3-.3.8-.3 1 0l1 1.4c.2.3.2.7-.1 1l-.6.5c.6 1.2 1.5 2.1 2.7 2.7l.5-.6c.3-.3.7-.3 1-.1l1.4 1c.3.2.3.7 0 1l-.6.6c-.7.7-1.7.8-2.6.4a8.5 8.5 0 0 1-3.9-3.9c-.4-.9-.3-1.9.4-2.6z"
      />
    </>
  ),
};

export function SocialIcon({ network, className }: { network: SocialNetwork; className?: string }) {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" focusable="false" className={className}>
      {glyphs[network]}
    </svg>
  );
}
