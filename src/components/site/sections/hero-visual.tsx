import {
  BarChart3,
  Bell,
  Bot,
  Eye,
  FileText,
  FolderKanban,
  Gauge,
  LayoutDashboard,
  Layers,
  LineChart,
  Megaphone,
  MousePointerClick,
  PenLine,
  Search,
  Share2,
  Sparkles,
  TrendingUp,
  UserRound,
  Wallet,
  type LucideIcon,
} from "lucide-react";
import { Logo } from "@/components/brand/logo";
import { hero } from "@/content/site/company";
import { cn } from "@/lib/cn";

const chipIcons: Record<(typeof hero.chips)[number], LucideIcon> = {
  "SEO & Content": Search,
  "Paid Media": Megaphone,
  "Social Media": Share2,
  "AI Marketing": Sparkles,
  "Marketing Automation": Layers,
  "Analytics & Growth": BarChart3,
};

/*
 * xl and up: two columns of chips beside the laptop (reference 02), angled
 * toward it. Left column sits over the deck's edge, right column just past
 * the screen; neither covers the dashboard's labels.
 */
const chipPositions = [
  "xl:top-[6%] xl:left-0 xl:[transform:perspective(700px)_rotateY(16deg)]",
  "xl:top-[31%] xl:left-[3%] xl:[transform:perspective(700px)_rotateY(16deg)]",
  "xl:top-[56%] xl:left-0 xl:[transform:perspective(700px)_rotateY(16deg)]",
  "xl:top-[9%] xl:-right-8 2xl:top-[2%] xl:[transform:perspective(700px)_rotateY(-16deg)] 2xl:-right-10",
  "xl:top-[27%] xl:-right-10 xl:[transform:perspective(700px)_rotateY(-16deg)] 2xl:-right-12",
  "xl:top-[52%] xl:-right-8 xl:[transform:perspective(700px)_rotateY(-16deg)] 2xl:-right-10",
];

/* keyboard rows: four rows of keys, then a row with the space bar */
const keyRows = [14, 14, 14, 14] as const;

const sidebar: readonly { label: string; Icon: LucideIcon }[] = [
  { label: "Overview", Icon: LayoutDashboard },
  { label: "Campaigns", Icon: PenLine },
  { label: "Projects", Icon: FolderKanban },
  { label: "Content", Icon: FileText },
  { label: "Analytics", Icon: LineChart },
  { label: "Reports", Icon: BarChart3 },
  { label: "AI Assistant", Icon: Bot },
];

/* Tile labels only. Bars stand in for values: the reference's figures are not real. */
const tiles: readonly { label: string; Icon: LucideIcon; fill: number }[] = [
  { label: "Reach", Icon: Eye, fill: 72 },
  { label: "Clicks", Icon: MousePointerClick, fill: 58 },
  { label: "Revenue", Icon: Wallet, fill: 64 },
  { label: "ROAS", Icon: Gauge, fill: 80 },
];

/** Glowing light swooshes behind the hero (reference 02). Decorative. */
export function HeroGlow() {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 1600 900"
      preserveAspectRatio="xMidYMid slice"
      className="pointer-events-none absolute inset-0 -z-10 size-full opacity-80"
    >
      <defs>
        <linearGradient id="hero-swoosh-a" x1="0" x2="1" y1="0" y2="0">
          <stop offset="0%" style={{ stopColor: "var(--brand-secondary)" }} stopOpacity="0" />
          <stop offset="45%" style={{ stopColor: "var(--brand-secondary)" }} stopOpacity="0.9" />
          <stop offset="100%" style={{ stopColor: "var(--brand)" }} stopOpacity="0.8" />
        </linearGradient>
        <linearGradient id="hero-swoosh-b" x1="0" x2="1" y1="0" y2="0">
          <stop offset="0%" style={{ stopColor: "var(--brand)" }} stopOpacity="0" />
          <stop offset="60%" style={{ stopColor: "var(--brand)" }} stopOpacity="0.7" />
          <stop offset="100%" style={{ stopColor: "var(--brand-secondary)" }} stopOpacity="0.5" />
        </linearGradient>
        <filter id="hero-swoosh-blur" x="-10%" y="-10%" width="120%" height="120%">
          <feGaussianBlur stdDeviation="18" />
        </filter>
      </defs>
      <g filter="url(#hero-swoosh-blur)">
        <path
          d="M760 820 C980 640 1120 360 1320 220 S1560 80 1640 60"
          fill="none"
          stroke="url(#hero-swoosh-a)"
          strokeWidth="46"
          strokeLinecap="round"
        />
        <path
          d="M1000 900 C1200 760 1380 700 1640 640"
          fill="none"
          stroke="url(#hero-swoosh-b)"
          strokeWidth="60"
          strokeLinecap="round"
        />
      </g>
      <path
        d="M760 820 C980 640 1120 360 1320 220 S1560 80 1640 60"
        fill="none"
        stroke="url(#hero-swoosh-a)"
        strokeWidth="3"
        strokeLinecap="round"
      />
      <path
        d="M1000 900 C1200 760 1380 700 1640 640"
        fill="none"
        stroke="url(#hero-swoosh-b)"
        strokeWidth="2"
        strokeLinecap="round"
      />
    </svg>
  );
}

/** The bright arc that sweeps over the laptop (reference 02). Decorative. */
function HeroArc() {
  return (
    <svg
      viewBox="0 0 900 640"
      preserveAspectRatio="none"
      className="pointer-events-none absolute -inset-x-[12%] -top-[22%] -bottom-[6%] -z-10 h-[128%] w-[124%] overflow-visible"
    >
      <defs>
        <linearGradient id="hero-arc" x1="0" x2="1" y1="1" y2="0">
          <stop offset="0%" style={{ stopColor: "var(--brand)" }} stopOpacity="0" />
          <stop offset="35%" style={{ stopColor: "var(--brand-secondary)" }} stopOpacity="0.9" />
          <stop offset="75%" style={{ stopColor: "var(--brand-secondary)" }} stopOpacity="1" />
          <stop offset="100%" style={{ stopColor: "var(--brand)" }} stopOpacity="0.6" />
        </linearGradient>
        <radialGradient id="hero-arc-halo" cx="0.55" cy="0.45" r="0.5">
          <stop offset="0%" style={{ stopColor: "var(--brand-secondary)" }} stopOpacity="0.28" />
          <stop offset="100%" style={{ stopColor: "var(--brand-secondary)" }} stopOpacity="0" />
        </radialGradient>
        <filter id="hero-arc-blur" x="-20%" y="-20%" width="140%" height="140%">
          <feGaussianBlur stdDeviation="14" />
        </filter>
      </defs>
      <ellipse cx="500" cy="300" rx="380" ry="260" fill="url(#hero-arc-halo)" />
      <path
        d="M70 600 C 90 330 280 110 540 80 S 860 150 900 250"
        fill="none"
        stroke="url(#hero-arc)"
        strokeWidth="34"
        strokeLinecap="round"
        filter="url(#hero-arc-blur)"
      />
      <path
        d="M70 600 C 90 330 280 110 540 80 S 860 150 900 250"
        fill="none"
        stroke="url(#hero-arc)"
        strokeWidth="3"
        strokeLinecap="round"
      />
    </svg>
  );
}

/** The keyboard deck: keys and a trackpad on a plane tipped toward the viewer. */
function LaptopDeck() {
  return (
    <div className="border-border-strong absolute -inset-x-[8%] top-full aspect-[100/56] origin-top rounded-t-md rounded-b-[2rem] border bg-linear-to-b from-border-strong to-bg-secondary px-[6%] pt-[4%] pb-[3%] [transform-style:preserve-3d] [transform:rotateX(76deg)]">
      <div className="grid h-[58%] grid-rows-5 gap-[2.5%]">
        {keyRows.map((count, row) => (
          <div
            key={row}
            className="grid gap-[0.6%]"
            style={{ gridTemplateColumns: `repeat(${count}, minmax(0, 1fr))` }}
          >
            {Array.from({ length: count }, (_, key) => (
              <span key={key} className="bg-bg rounded-[3px]" />
            ))}
          </div>
        ))}
        <div className="grid grid-cols-[repeat(4,1fr)_6fr_repeat(4,1fr)] gap-[0.6%]">
          {Array.from({ length: 9 }, (_, key) => (
            <span key={key} className="bg-bg rounded-[3px]" />
          ))}
        </div>
      </div>
      <div className="border-border-strong bg-bg-secondary mx-auto mt-[5%] h-[30%] w-[38%] rounded-lg border" />
      {/* front edge, hanging down from the deck */}
      <div className="bg-bg-secondary border-border-strong absolute inset-x-[3%] top-full h-3 origin-top rounded-b-[1rem] border-x border-b [transform:rotateX(-90deg)] md:h-4" />
    </div>
  );
}

/**
 * Decorative 3D laptop with a dashboard layout (reference 02). It shows labels
 * and shapes only, never figures: the reference's impressions, revenue, ROAS
 * and growth numbers are illustrative, not results. Hidden from assistive
 * technology; the page states its real content in text.
 */
export function HeroVisual() {
  return (
    <div aria-hidden="true" className="relative mx-auto w-full max-w-2xl">
      <HeroArc />
      {/* stage: perspective, with room under the lid for the deck */}
      <div className="px-[7%] pb-[21%] [perspective:2400px] md:px-[14%] md:pb-[17%] lg:px-[8%] xl:mr-[12%] xl:ml-[20%] xl:px-0 xl:pb-[12%]">
        <div className="relative [transform-style:preserve-3d] md:[transform:rotateY(-4deg)_rotateX(5deg)] lg:[transform:rotateY(-10deg)_rotateX(5deg)] xl:[transform:rotateY(-16deg)_rotateX(6deg)]">
          {/* lid */}
          <div className="border-border-strong bg-bg-secondary glow-md relative rounded-[1.25rem] border-[6px] p-1.5 md:rounded-[1.75rem] md:border-[10px]">
            <span className="bg-fg-muted absolute top-0 left-1/2 size-1 -translate-x-1/2 -translate-y-[0.3rem] rounded-pill md:size-1.5 md:-translate-y-[0.5rem]" />
            <div className="bg-bg grid grid-cols-1 overflow-hidden rounded-[0.75rem] sm:grid-cols-[8.5rem_1fr] md:rounded-[1rem] lg:grid-cols-1 xl:grid-cols-[7rem_1fr] 2xl:grid-cols-[8rem_1fr]">
              {/* sidebar */}
              <div className="border-divider hidden gap-1 border-r p-3 sm:grid sm:content-start lg:hidden xl:grid">
                <div className="mb-3 px-1">
                  <Logo variant="lockup" height={16} alt="" />
                </div>
                {sidebar.map(({ label, Icon }, i) => (
                  <span
                    key={label}
                    className={cn(
                      "flex items-center gap-2 rounded-md px-2 py-1.5 text-micro font-medium whitespace-nowrap",
                      i === 0 ? "bg-gradient-cta text-fg-on-gradient" : "text-fg-secondary",
                    )}
                  >
                    <Icon className="size-3.5 shrink-0" />
                    {label}
                  </span>
                ))}
              </div>

              {/* main */}
              <div className="grid min-w-0 gap-3 p-3 md:gap-4 md:p-4">
                <div className="flex items-center justify-between gap-3">
                  <span className="sm:hidden lg:inline xl:hidden">
                    <Logo variant="lockup" height={18} alt="" />
                  </span>
                  <span className="text-fg text-caption font-semibold max-sm:hidden lg:max-xl:hidden">
                    Marketing performance
                  </span>
                  <span className="flex items-center gap-2">
                    <span className="border-border text-fg-muted rounded-md border px-2 py-0.5 text-micro">
                      Example layout
                    </span>
                    <Bell className="text-accent-text size-4" />
                    <span className="bg-surface-elevated border-border-brand inline-flex size-6 items-center justify-center rounded-pill border">
                      <UserRound className="text-fg-secondary size-3.5" />
                    </span>
                  </span>
                </div>

                {/* chart */}
                <div className="border-border bg-surface/60 relative overflow-hidden rounded-lg border p-3">
                  <span className="border-border-brand bg-surface-elevated text-fg absolute top-3 right-3 z-10 inline-flex items-center gap-1.5 rounded-md border px-2 py-1 text-micro font-semibold shadow-md">
                    <TrendingUp className="text-accent-text size-3.5" />
                    Growth trend
                  </span>
                  <svg
                    viewBox="0 0 320 120"
                    className="block h-24 w-full md:h-32"
                    preserveAspectRatio="none"
                  >
                    <defs>
                      <linearGradient id="hero-area" x1="0" x2="0" y1="0" y2="1">
                        <stop
                          offset="0%"
                          style={{ stopColor: "var(--brand-secondary)" }}
                          stopOpacity="0.4"
                        />
                        <stop
                          offset="100%"
                          style={{ stopColor: "var(--brand-secondary)" }}
                          stopOpacity="0"
                        />
                      </linearGradient>
                      <linearGradient id="hero-line" x1="0" x2="1" y1="0" y2="0">
                        <stop offset="0%" style={{ stopColor: "var(--brand)" }} />
                        <stop offset="100%" style={{ stopColor: "var(--brand-secondary)" }} />
                      </linearGradient>
                    </defs>
                    {[30, 60, 90].map((y) => (
                      <line
                        key={y}
                        x1="0"
                        x2="320"
                        y1={y}
                        y2={y}
                        style={{ stroke: "var(--divider)" }}
                        strokeDasharray="3 5"
                      />
                    ))}
                    <path
                      d="M0 104 C30 100 50 88 80 92 S120 70 150 76 S190 54 220 60 S270 30 300 18 L320 12 L320 120 L0 120 Z"
                      fill="url(#hero-area)"
                    />
                    <path
                      d="M0 104 C30 100 50 88 80 92 S120 70 150 76 S190 54 220 60 S270 30 300 18 L320 12"
                      fill="none"
                      stroke="url(#hero-line)"
                      strokeWidth="2.5"
                      strokeLinecap="round"
                    />
                    <circle cx="318" cy="12" r="4" style={{ fill: "var(--fg)" }} />
                  </svg>
                </div>

                {/* metric tiles: labels and bars, no figures */}
                <div className="grid grid-cols-2 gap-2 md:grid-cols-4 md:gap-3">
                  {tiles.map(({ label, Icon, fill }) => (
                    <div
                      key={label}
                      className="border-border bg-surface/60 grid gap-2 rounded-lg border p-2.5"
                    >
                      <Icon className="text-accent-text size-4" />
                      <span className="text-fg-secondary text-micro">{label}</span>
                      <span className="bg-divider block h-1.5 overflow-hidden rounded-pill">
                        <span
                          className="bg-gradient-brand block h-full rounded-pill"
                          style={{ width: `${fill}%` }}
                        />
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
          <LaptopDeck />
        </div>
      </div>

      {/* service chips: beside the laptop from xl, a grid below it before that */}
      <ul className="mt-8 grid grid-cols-2 gap-2 sm:grid-cols-3 xl:mt-0 xl:contents">
        {hero.chips.map((chip, i) => {
          const Icon = chipIcons[chip];
          return (
            <li
              key={chip}
              className={cn(
                "border-border-brand bg-surface/80 text-fg flex items-center gap-2.5 rounded-[1rem] border px-3 py-2.5 text-caption font-semibold shadow-lg backdrop-blur-md xl:absolute xl:max-w-44 xl:px-3.5 xl:py-2.5 xl:text-body-sm xl:glow-sm 2xl:px-4 2xl:py-3",
                chipPositions[i],
              )}
            >
              <Icon className="text-accent-text size-5 shrink-0 2xl:size-6" />
              {chip}
            </li>
          );
        })}
      </ul>
    </div>
  );
}
