import type { Announcement, Feature, ProcessStage } from "./types";

/* Brand facts locked by the founder in Prompt 02. Contact details are provisional and live in
 * footer.ts (FD-18); no social or legal details are verified yet (FD-07). */
export const brand = {
  name: "Ayava Creatives",
  tagline: "Create. Connect. Convert.",
  positioning: "Digital Marketing, Creative Technology and AI-Powered Growth Agency",
  methodology: ["Audit", "Architect", "Build", "Measure", "Scale"],
  summary:
    "A digital marketing, creative technology and AI-powered growth agency. Strategy, creativity, technology and AI working as one team.",
  description:
    "Ayava Creatives combines strategy, creativity, technology and AI-powered execution to help ambitious businesses build stronger digital experiences and accelerate growth.",
} as const;

/* The launch offer from reference 01a, confirmed as real by the founder on 2026-12-05 (FD-08). */
export const announcement: Announcement = {
  badge: "What's New",
  message: {
    before: "Launch Offer: Get a ",
    highlight: "Free Digital Marketing Audit + Strategy Plan",
    after: " for Your Business!",
  },
  link: { label: "Book a Strategy Call", href: "/contact#consultation" },
};

/*
 * Hero (reference 02). Copy chosen by the founder on 2026-12-05 to replace the
 * Prompt 02 hero copy; "Create What's Next." stays in the final CTA.
 */
export const hero = {
  eyebrow: "Enterprise Digital Marketing Agency",
  headingStart: "Grow Your Brand with Strategy, Creativity and",
  headingAccent: "AI-Powered",
  headingEnd: "Marketing",
  supporting:
    "A full-stack digital marketing agency for enterprise and high-growth brands. We blend strategy, creativity, data and AI to drive measurable business growth — from awareness to revenue.",
  primary: { label: "Book a Free Strategy Call", href: "/contact#consultation" },
  secondary: { label: "See How We Work", href: "/#process" },
  /* Labels around the decorative dashboard: service areas, not results. */
  chips: [
    "SEO & Content",
    "Paid Media",
    "Social Media",
    "AI Marketing",
    "Marketing Automation",
    "Analytics & Growth",
  ],
} as const;

/* 04 Trust strip copy (reference 03), confirmed by the founder on 2026-12-05 (FD-17). */
export const trust = {
  eyebrow: "Trusted by",
  headingStart: "Growing Brands",
  headingAccent: "Across Industries",
  supporting: "From D2C and Retail to Healthcare, Education and Real Estate.",
  partnersLabel: "Our Technology & Platform Partners",
} as const;

/* Working commitments for the trust strip. They describe how Ayava works, not outcomes. */
export const commitments = [
  { title: "Strategy before execution", icon: "strategy" },
  { title: "One connected team", icon: "layers" },
  { title: "Transparent reporting", icon: "transparency" },
  { title: "Only verified results published", icon: "check" },
] as const satisfies readonly { title: string; icon: Feature["icon"] }[];

export const introPillars = [
  {
    title: "Strategy",
    description: "Clear goals, audiences and priorities before anything is made.",
    icon: "strategy",
  },
  {
    title: "Creativity",
    description: "Brand, content and campaigns with a consistent point of view.",
    icon: "creative",
  },
  {
    title: "Technology",
    description: "Websites, tracking and systems that make the work measurable.",
    icon: "technology",
  },
  {
    title: "Growth",
    description: "Ongoing optimisation of what works, based on real data.",
    icon: "growth",
  },
] as const satisfies readonly Feature[];

export const introStrip = [
  { title: "Strategy-led", icon: "strategy" },
  { title: "AI-enabled", icon: "ai" },
  { title: "End-to-end", icon: "layers" },
  { title: "Measurement-focused", icon: "measure" },
] as const satisfies readonly { title: string; icon: Feature["icon"] }[];

export const differentiators = [
  {
    title: "Strategy-led execution",
    description:
      "Every campaign, page and system starts from an agreed strategy and clear priorities.",
    icon: "strategy",
  },
  {
    title: "Creative and technical integration",
    description: "Designers, writers and developers work as one team, so ideas survive the build.",
    icon: "creative",
  },
  {
    title: "AI-enabled workflows",
    description: "AI speeds up research, drafting and analysis. People review and decide.",
    icon: "ai",
  },
  {
    title: "Performance-oriented thinking",
    description:
      "Work is planned around the metrics that matter to the business, not vanity numbers.",
    icon: "measure",
  },
  {
    title: "Connected digital services",
    description: "Marketing, web, content and automation planned together instead of in silos.",
    icon: "network",
  },
  {
    title: "Transparent collaboration",
    description:
      "Shared plans, open reporting and honest conversations about what is and is not working.",
    icon: "transparency",
  },
] as const satisfies readonly Feature[];

export const processStages = [
  {
    step: 1,
    name: "Audit",
    description: "Understand the business, market, audience and current digital position.",
    icon: "audit",
  },
  {
    step: 2,
    name: "Architect",
    description: "Define the strategy, priorities, creative direction and execution plan.",
    icon: "architect",
  },
  {
    step: 3,
    name: "Build",
    description: "Create the campaigns, digital experiences, content and technology systems.",
    icon: "build",
  },
  {
    step: 4,
    name: "Measure",
    description: "Evaluate performance using relevant metrics and transparent reporting.",
    icon: "measure",
  },
  {
    step: 5,
    name: "Scale",
    description: "Optimize, improve and expand what works.",
    icon: "scale",
  },
] as const satisfies readonly ProcessStage[];

export const processStrip = [
  { title: "Goal-driven planning", icon: "strategy" },
  { title: "Structured delivery", icon: "build" },
  { title: "Continuous optimisation", icon: "repeat" },
] as const satisfies readonly { title: string; icon: Feature["icon"] }[];

export const aiTopics = [
  {
    title: "AI-assisted research",
    description: "Faster market, audience and competitor research, checked by people.",
    icon: "research",
  },
  {
    title: "Workflow automation",
    description: "Repetitive steps in marketing and operations handled automatically.",
    icon: "workflow",
  },
  {
    title: "Intelligent content operations",
    description: "Planning, drafting and adapting content at scale, with human review.",
    icon: "content",
  },
  {
    title: "Marketing intelligence",
    description: "Signals from campaigns and channels brought together to guide decisions.",
    icon: "insight",
  },
  {
    title: "Data analysis",
    description: "Patterns in performance data surfaced quickly and explained plainly.",
    icon: "data",
  },
  {
    title: "Operational efficiency",
    description: "Less manual work, fewer hand-offs and clearer ownership.",
    icon: "efficiency",
  },
  {
    title: "Connected digital systems",
    description: "Websites, CRM, analytics and tools that share data instead of living apart.",
    icon: "network",
  },
] as const satisfies readonly Feature[];

/* A conceptual flow of the kind of system Ayava designs. It is not a product claim. */
export const automationFlow = [
  { title: "Capture leads", icon: "capture" },
  { title: "Automate actions", icon: "action" },
  { title: "Manage projects", icon: "projects" },
  { title: "Track performance", icon: "measure" },
  { title: "Scale and repeat", icon: "repeat" },
] as const satisfies readonly { title: string; icon: Feature["icon"] }[];

export const aiPrinciples = [
  { title: "People review and decide", icon: "human" },
  { title: "Data handled with care", icon: "shield" },
  { title: "Integrated with your tools", icon: "integrated" },
] as const satisfies readonly { title: string; icon: Feature["icon"] }[];

/* Measurement areas. These are what Ayava tracks and reports on, NOT results achieved. */
export const measurementAreas = [
  { title: "Reach", description: "How many of the right people see your brand.", icon: "reach" },
  {
    title: "Engagement",
    description: "How people interact with content, ads and pages.",
    icon: "engagement",
  },
  {
    title: "Qualified leads",
    description: "Enquiries that match your ideal customer, not just form fills.",
    icon: "leads",
  },
  {
    title: "Conversion rate",
    description: "The share of visitors who take the action that matters.",
    icon: "conversion",
  },
  {
    title: "CAC",
    description: "Customer acquisition cost: what it costs to win a customer.",
    icon: "cost",
  },
  {
    title: "ROAS",
    description: "Return on ad spend: revenue attributed to each unit of spend.",
    icon: "return",
  },
  {
    title: "Organic visibility",
    description: "How often you appear in search without paying for the click.",
    icon: "visibility",
  },
] as const satisfies readonly Feature[];

export const reportingPrinciples = [
  "Metrics agreed with you before work starts",
  "Regular reports in plain language",
  "Access to the underlying data and dashboards",
  "Clear notes on what changed and why",
] as const;

/* Topic areas for future articles. Topics only: no article is published yet. */
export const insightTopics = [
  {
    title: "Marketing",
    description: "Channels, campaigns and content strategy.",
    icon: "share",
  },
  {
    title: "Technology",
    description: "Websites, tracking and the tools behind growth.",
    icon: "technology",
  },
  {
    title: "Business",
    description: "Planning, positioning and measuring what matters.",
    icon: "growth",
  },
  {
    title: "AI and automation",
    description: "Practical uses of AI in marketing and operations.",
    icon: "ai",
  },
] as const satisfies readonly Feature[];

export const finalCta = {
  eyebrow: "Let's grow together",
  headingStart: "Ready to Create",
  headingAccent: "What's Next?",
  copy: "Let's explore how strategy, creativity and technology can help your business move forward.",
} as const;
