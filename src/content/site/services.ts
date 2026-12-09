import type { Service, ServiceCategory } from "./types";

/*
 * The 15 services, in the order the founder locked in Prompt 02. The five
 * categories group them for the homepage filter and the Services mega menu.
 * Summaries describe scope only; they make no claim about results.
 */

export const serviceCategories = [
  { id: "performance", label: "Performance marketing" },
  { id: "social", label: "Social and content" },
  { id: "creative", label: "Creative and brand" },
  { id: "web", label: "Web and commerce" },
  { id: "systems", label: "Data, CRM and AI" },
] as const satisfies readonly ServiceCategory[];

export type ServiceCategoryId = (typeof serviceCategories)[number]["id"];

export const services = [
  {
    slug: "social-media-marketing",
    name: "Social Media Marketing",
    summary:
      "Channel strategy, content calendars and community management for the platforms your audience uses.",
    categoryId: "social",
    icon: "share",
  },
  {
    slug: "meta-advertising",
    name: "Meta Advertising",
    summary:
      "Facebook and Instagram campaigns planned, built and optimised around clear business goals.",
    categoryId: "performance",
    icon: "meta",
  },
  {
    slug: "google-advertising",
    name: "Google Advertising",
    summary:
      "Search, Performance Max, YouTube and Shopping campaigns structured for qualified demand.",
    categoryId: "performance",
    icon: "search-ads",
  },
  {
    slug: "search-engine-optimization",
    name: "Search Engine Optimization",
    summary:
      "Technical SEO, on-page structure and content planning that improve how search engines read your site.",
    categoryId: "performance",
    icon: "seo",
  },
  {
    slug: "website-development",
    name: "Website Development",
    summary:
      "Fast, accessible websites and landing pages designed to explain your offer and capture enquiries.",
    categoryId: "web",
    icon: "code",
  },
  {
    slug: "branding-and-identity",
    name: "Branding and Identity",
    summary:
      "Positioning, visual identity and brand guidelines that keep every touchpoint consistent.",
    categoryId: "creative",
    icon: "palette",
  },
  {
    slug: "content-marketing",
    name: "Content Marketing",
    summary:
      "Articles, guides and campaign content planned around what your audience needs to decide.",
    categoryId: "social",
    icon: "content",
  },
  {
    slug: "influencer-marketing",
    name: "Influencer Marketing",
    summary:
      "Creator selection, briefs and campaign coordination matched to your brand and audience.",
    categoryId: "social",
    icon: "influencer",
  },
  {
    slug: "email-marketing-and-crm",
    name: "Email Marketing and CRM",
    summary:
      "Lifecycle email, segmentation and CRM workflows that keep leads and customers engaged.",
    categoryId: "systems",
    icon: "mail",
  },
  {
    slug: "app-store-optimization",
    name: "App Store Optimization",
    summary:
      "Store listings, keywords and creative assets that help your app get found and installed.",
    categoryId: "performance",
    icon: "app",
  },
  {
    slug: "video-and-motion-production",
    name: "Video and Motion Production",
    summary:
      "Short-form video, motion graphics and campaign films produced for each channel's format.",
    categoryId: "creative",
    icon: "video",
  },
  {
    slug: "pr-and-online-reputation",
    name: "PR and Online Reputation",
    summary:
      "Media outreach, review management and reputation monitoring for how your brand is seen.",
    categoryId: "social",
    icon: "reputation",
  },
  {
    slug: "e-commerce-growth",
    name: "E-commerce Growth",
    summary:
      "Store experience, catalogue, marketplace and retention work for online stores and D2C brands.",
    categoryId: "web",
    icon: "commerce",
  },
  {
    slug: "analytics-and-conversion-optimization",
    name: "Analytics and Conversion Optimization",
    summary:
      "Tracking set-up, dashboards and structured testing to understand and improve conversion.",
    categoryId: "systems",
    icon: "analytics",
  },
  {
    slug: "ai-automation-and-business-systems",
    name: "AI Automation and Business Systems",
    summary:
      "AI-assisted workflows and connected tools that reduce manual work across marketing and operations.",
    categoryId: "systems",
    icon: "automation",
  },
] as const satisfies readonly (Service & { categoryId: ServiceCategoryId })[];

export type ServiceSlug = (typeof services)[number]["slug"];

export function serviceHref(slug: string): string {
  return `/services/${slug}`;
}

export function findService(slug: string): Service | undefined {
  return services.find((service) => service.slug === slug);
}

export function servicesIn(categoryId: ServiceCategoryId): Service[] {
  return services.filter((service) => service.categoryId === categoryId);
}
