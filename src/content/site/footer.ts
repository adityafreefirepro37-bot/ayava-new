import { industries, industryHref } from "./industries";
import { serviceHref, services } from "./services";
import type { Link } from "./types";

/*
 * 16 Mega footer (founder's footer reference, 2026-12-06, FD-18).
 *
 * Contact details are PROVISIONAL. The founder asked for the reference's phone,
 * email, office and hours to be shown until the real details are supplied.
 * They must be replaced or confirmed before launch (launch blocker in
 * docs/DEVELOPMENT_ROADMAP.md, FD-18). Social profile URLs are not supplied
 * yet, so those icons render as "coming soon", never as links.
 */

export const footerCopy = {
  pillars: ["Marketing", "Technology", "AI", "Growth"],
  summary:
    "A growth-focused digital marketing and technology agency helping brands build, market and scale in the digital world.",
  newsletter: {
    titleStart: "Stay",
    titleAccent: "Updated",
    supporting: "Get growth insights, marketing tips and industry updates in your inbox.",
    topics: [
      { label: "Growth Insights", icon: "sparkles" },
      { label: "Case Studies", icon: "file" },
      { label: "Product Updates", icon: "bell" },
    ],
  },
  base: { title: "Based in Dehradun", line: "Working with Brands Across India" },
  region: "India (IN)",
} as const;

export interface ContactRecord {
  status: "provisional" | "confirmed";
  source: string;
  recordedOn: string;
  phone: { display: string; href: string };
  whatsappHref: string;
  email: string;
  hours: string;
  office: readonly string[];
}

export const contactDetails: ContactRecord = {
  status: "provisional",
  source: "Founder's footer reference, shown until the real details are supplied (FD-18)",
  recordedOn: "2026-12-06",
  phone: { display: "+91 74568 92345", href: "tel:+917456892345" },
  /* the founder confirmed this number is also on WhatsApp (FD-18) */
  whatsappHref: "https://wa.me/917456892345",
  email: "hello@ayavacreatives.com",
  hours: "Mon – Sat, 10:00 AM – 7:00 PM",
  office: ["Dehradun, Uttarakhand", "India – 248001"],
};

export type SocialNetwork = "linkedin" | "instagram" | "youtube" | "x" | "whatsapp";

/* Profile URLs are added here when the founder supplies them. Without one, the icon is "coming soon". */
export const socialProfiles: readonly { network: SocialNetwork; label: string; href?: string }[] = [
  { network: "linkedin", label: "LinkedIn" },
  { network: "instagram", label: "Instagram" },
  { network: "youtube", label: "YouTube" },
  { network: "x", label: "X" },
  { network: "whatsapp", label: "WhatsApp", href: contactDetails.whatsappHref },
];

export interface FooterColumnData {
  id: string;
  title: string;
  links: readonly (Link & { badge?: string })[];
  more?: Link;
}

const footerServices = [
  "social-media-marketing",
  "search-engine-optimization",
  "website-development",
  "branding-and-identity",
  "content-marketing",
  "ai-automation-and-business-systems",
] as const;

const footerIndustries = [
  "e-commerce-and-d2c",
  "healthcare-and-wellness",
  "education-and-edtech",
  "real-estate",
  "professional-services",
  "fitness-and-sports",
] as const;

function pick<T extends { slug: string; name: string }>(
  items: readonly T[],
  slugs: readonly string[],
  href: (slug: string) => string,
): Link[] {
  return slugs.map((slug) => {
    const item = items.find((i) => i.slug === slug);
    if (!item) throw new Error(`Unknown footer slug: ${slug}`);
    return { label: item.name, href: href(slug) };
  });
}

export const footerColumns: readonly FooterColumnData[] = [
  {
    id: "footer-company",
    title: "Company",
    links: [
      { label: "About Us", href: "/about" },
      { label: "Our Team", href: "/about" },
      /* hiring confirmed by the founder (FD-18) */
      { label: "Careers", href: "/careers", badge: "We're Hiring" },
      { label: "Partner With Us", href: "/contact" },
      { label: "Contact Us", href: "/contact" },
    ],
  },
  {
    id: "footer-services",
    title: "Services",
    links: pick(services, footerServices, serviceHref),
    more: { label: "View All Services", href: "/#services" },
  },
  {
    id: "footer-industries",
    title: "Industries",
    links: pick(industries, footerIndustries, industryHref),
    more: { label: "View All Industries", href: "/#industries" },
  },
  {
    id: "footer-resources",
    title: "Resources",
    links: [
      { label: "Insights & Articles", href: "/#insights" },
      { label: "Case Studies", href: "/work" },
      { label: "Guides & Templates", href: "/resources" },
      { label: "Videos", href: "/resources" },
      { label: "Webinars", href: "/resources" },
    ],
    more: { label: "View All Resources", href: "/resources" },
  },
];

export type FooterActionIcon = "calendar" | "rocket" | "download";

/* The action bar. An action without href is not available yet and says so. */
export const footerActions: readonly {
  icon: FooterActionIcon;
  lead: string;
  title: string;
  href?: string;
  unavailable?: string;
}[] = [
  { icon: "calendar", lead: "Book a Free", title: "Consultation", href: "/contact#consultation" },
  { icon: "rocket", lead: "Request a", title: "Growth Audit", href: "/contact#consultation" },
  /* the founder will supply the PDF (FD-18); until then the card is not a link */
  { icon: "download", lead: "Download", title: "Company Profile", unavailable: "Coming soon" },
];

export const footerLegalLinks: readonly Link[] = [
  { label: "Privacy Policy", href: "/privacy" },
  { label: "Terms of Service", href: "/terms" },
  { label: "Cookies Policy", href: "/cookies" },
  { label: "Refund Policy", href: "/refund-policy" },
  { label: "Sitemap", href: "/sitemap" },
];
