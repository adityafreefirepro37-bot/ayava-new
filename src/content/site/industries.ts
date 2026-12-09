import type { Industry } from "./types";

/* The 10 industries, in the order the founder locked in Prompt 02. */
export const industries = [
  {
    slug: "e-commerce-and-d2c",
    name: "E-commerce and D2C",
    summary: "Online stores and direct-to-consumer brands.",
    icon: "cart",
  },
  {
    slug: "healthcare-and-wellness",
    name: "Healthcare and Wellness",
    summary: "Clinics, practitioners and wellness brands.",
    icon: "health",
  },
  {
    slug: "education-and-edtech",
    name: "Education and EdTech",
    summary: "Schools, institutes and learning platforms.",
    icon: "education",
  },
  {
    slug: "real-estate",
    name: "Real Estate",
    summary: "Developers, brokers and property projects.",
    icon: "real-estate",
  },
  {
    slug: "hospitality-and-tourism",
    name: "Hospitality and Tourism",
    summary: "Hotels, restaurants, travel and experiences.",
    icon: "hospitality",
  },
  {
    slug: "retail-and-consumer-brands",
    name: "Retail and Consumer Brands",
    summary: "Stores and consumer product brands.",
    icon: "retail",
  },
  {
    slug: "manufacturing-and-industrial",
    name: "Manufacturing and Industrial",
    summary: "Manufacturers, suppliers and B2B industry.",
    icon: "industry",
  },
  {
    slug: "professional-services",
    name: "Professional Services",
    summary: "Consultancies, firms and advisory practices.",
    icon: "professional",
  },
  {
    slug: "fitness-and-sports",
    name: "Fitness and Sports",
    summary: "Gyms, studios, academies and sports brands.",
    icon: "fitness",
  },
  {
    slug: "startups-and-technology",
    name: "Startups and Technology",
    summary: "Early-stage companies and technology products.",
    icon: "startup",
  },
] as const satisfies readonly Industry[];

export function industryHref(slug: string): string {
  return `/industries/${slug}`;
}

export function findIndustry(slug: string): Industry | undefined {
  return industries.find((industry) => industry.slug === slug);
}
