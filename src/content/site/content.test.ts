import { readdirSync, readFileSync } from "node:fs";
import path from "node:path";
import { describe, expect, it } from "vitest";
import { announcement, brand, measurementAreas, processStages } from "./company";
import { industries } from "./industries";
import {
  contactDetails,
  footerActions,
  footerColumns,
  footerLegalLinks,
  socialProfiles,
} from "./footer";
import { industryMenuGroups, serviceMenuGroups } from "./navigation";
import { articles, caseStudies, testimonials, verifiedClients, verifiedPartners } from "./proof";
import { serviceCategories, services } from "./services";

describe("locked homepage content (Prompt 02)", () => {
  it("brand, tagline, positioning and methodology are exact", () => {
    expect(brand.name).toBe("Ayava Creatives");
    expect(brand.tagline).toBe("Create. Connect. Convert.");
    expect(brand.positioning).toBe(
      "Digital Marketing, Creative Technology and AI-Powered Growth Agency",
    );
    expect(brand.methodology).toEqual(["Audit", "Architect", "Build", "Measure", "Scale"]);
  });

  it("lists the 15 services in the locked order, with unique slugs and valid categories", () => {
    expect(services.map((s) => s.name)).toEqual([
      "Social Media Marketing",
      "Meta Advertising",
      "Google Advertising",
      "Search Engine Optimization",
      "Website Development",
      "Branding and Identity",
      "Content Marketing",
      "Influencer Marketing",
      "Email Marketing and CRM",
      "App Store Optimization",
      "Video and Motion Production",
      "PR and Online Reputation",
      "E-commerce Growth",
      "Analytics and Conversion Optimization",
      "AI Automation and Business Systems",
    ]);
    expect(new Set(services.map((s) => s.slug)).size).toBe(15);
    const ids = serviceCategories.map((c) => c.id) as string[];
    for (const s of services) expect(ids, s.name).toContain(s.categoryId);
  });

  it("lists the 10 industries in the locked order, with unique slugs", () => {
    expect(industries.map((i) => i.name)).toEqual([
      "E-commerce and D2C",
      "Healthcare and Wellness",
      "Education and EdTech",
      "Real Estate",
      "Hospitality and Tourism",
      "Retail and Consumer Brands",
      "Manufacturing and Industrial",
      "Professional Services",
      "Fitness and Sports",
      "Startups and Technology",
    ]);
    expect(new Set(industries.map((i) => i.slug)).size).toBe(10);
  });

  it("process stages carry the locked copy", () => {
    expect(processStages.map((s) => [s.step, s.name.toUpperCase(), s.description])).toEqual([
      [1, "AUDIT", "Understand the business, market, audience and current digital position."],
      [2, "ARCHITECT", "Define the strategy, priorities, creative direction and execution plan."],
      [3, "BUILD", "Create the campaigns, digital experiences, content and technology systems."],
      [4, "MEASURE", "Evaluate performance using relevant metrics and transparent reporting."],
      [5, "SCALE", "Optimize, improve and expand what works."],
    ]);
  });

  it("measurement areas are the locked seven", () => {
    expect(measurementAreas.map((m) => m.title)).toEqual([
      "Reach",
      "Engagement",
      "Qualified leads",
      "Conversion rate",
      "CAC",
      "ROAS",
      "Organic visibility",
    ]);
  });

  it("mega menus cover every service and industry exactly once", () => {
    const serviceLinks = serviceMenuGroups.flatMap((g) => g.links.map((l) => l.href));
    expect(serviceLinks.sort()).toEqual(services.map((s) => `/services/${s.slug}`).sort());
    const industryLinks = industryMenuGroups.flatMap((g) => g.links.map((l) => l.href));
    expect(industryLinks.sort()).toEqual(industries.map((i) => `/industries/${i.slug}`).sort());
  });
});

describe("no fabricated proof (CLAUDE.md rule 4)", () => {
  it("lists exactly the clients and partners the founder confirmed (FD-17), each with a dated verification", () => {
    expect(verifiedClients.map((c) => c.name)).toEqual([
      "WoodenCarvora",
      "Aar Craft",
      "FineTax Consultancy",
      "GSTLogic.com",
      "Dreamland Athletics",
      "Nextep Ventures",
    ]);
    expect(verifiedPartners.map((p) => [p.name, p.label])).toEqual([
      ["Meta", "Marketing Partner"],
      ["Google", "Partner"],
      ["Shopify", "Partner"],
      ["AWS", "Partner"],
      ["Adobe", "Partner"],
      ["Hostinger", "Partner"],
    ]);
    for (const record of [...verifiedClients, ...verifiedPartners]) {
      expect(record.verification.source, record.name).toMatch(/FD-17/);
      /* Hostinger was added on 2026-12-06 with its official badge */
      expect(record.verification.verifiedOn, record.name).toBe(
        record.name === "Hostinger" ? "2026-12-06" : "2026-12-05",
      );
    }
    /* only Hostinger's official badge has been supplied */
    expect(verifiedPartners.filter((p) => p.badge).map((p) => p.name)).toEqual(["Hostinger"]);
    /* no logo file has been supplied, so none may be referenced */
    expect(verifiedClients.every((c) => c.logo === undefined)).toBe(true);
  });

  it("has no case study, testimonial or article until verified records exist", () => {
    expect(caseStudies).toHaveLength(0);
    expect(testimonials).toHaveLength(0);
    expect(articles).toHaveLength(0);
  });

  it("the announcement carries the launch offer exactly as confirmed by the founder (FD-08)", () => {
    const { before, highlight, after } = announcement.message;
    expect(`${before}${highlight}${after}`).toBe(
      "Launch Offer: Get a Free Digital Marketing Audit + Strategy Plan for Your Business!",
    );
    expect(announcement.link).toEqual({
      label: "Book a Strategy Call",
      href: "/contact#consultation",
    });
  });

  /* The confirmed offer's own wording is allowed; any other offer text is not. */
  const approved = ["Launch Offer: Get a ", "Free Digital Marketing Audit + Strategy Plan"];

  /* Client names: allowed only in proof.ts, where each is a verified record (FD-17). */
  const clientNames = /WoodenCarvora|Aar Craft|FineTax|GSTLogic|Dreamland|Nextep/i;

  /* Contact details: provisional, allowed only in footer.ts, where the record says so (FD-18). */
  const contact = /\+91|74568|hello@ayavacreatives|248001|Dehradun/i;

  /*
   * Strings that appear only in the illustrative design references. "We're hiring",
   * the company profile and the refund policy were confirmed by the founder (FD-18).
   */
  const forbidden = [
    /\d+\s*\+\s*(brands|projects|clients|years|awards)/i,
    clientNames,
    /Arpit|Chirag|Rohit Bansal/,
    contact,
    /launch offer|free (digital marketing )?audit/i,
    /\b4\.[89]\b|clutch|google reviews/i,
    /\bROAS of\b|\d+(\.\d+)?x ROAS|₹\s?\d/i,
  ];

  it("site content and site components contain none of the reference's unverified claims", () => {
    const roots = ["src/content/site", "src/components/site", "src/app/(site)"];
    const files = roots.flatMap((root) =>
      readdirSync(path.resolve(root), { recursive: true, withFileTypes: true })
        .filter((d) => d.isFile() && /\.tsx?$/.test(d.name) && !d.name.endsWith(".test.ts"))
        .map((d) => path.join(d.parentPath, d.name)),
    );
    expect(files.length).toBeGreaterThan(20);
    for (const file of files) {
      /* comments may name an excluded claim to explain why it is excluded */
      const text = approved.reduce(
        (source, phrase) => source.replaceAll(phrase, ""),
        readFileSync(file, "utf8").replace(/\/\*[\s\S]*?\*\/|\/\/.*$/gm, ""),
      );
      for (const pattern of forbidden) {
        /* client names may appear only in the verified records file */
        if (pattern === clientNames && path.basename(file) === "proof.ts") continue;
        /* provisional contact details may appear only in the footer content file */
        if (pattern === contact && path.basename(file) === "footer.ts") continue;
        expect(text, `${file} matches ${pattern}`).not.toMatch(pattern);
      }
    }
  });
});

describe("footer content (founder's footer reference, FD-18)", () => {
  it("contact details are marked provisional with their source, until the real ones arrive", () => {
    expect(contactDetails.status).toBe("provisional");
    expect(contactDetails.source).toMatch(/FD-18/);
    expect(contactDetails.recordedOn).toBe("2026-12-06");
    const digits = contactDetails.phone.display.replace(/\D/g, "");
    expect(contactDetails.phone.href).toBe(`tel:+${digits}`);
    expect(contactDetails.whatsappHref).toBe(`https://wa.me/${digits}`);
  });

  it("only WhatsApp links out; social profiles without a supplied URL have none", () => {
    expect(socialProfiles.map((s) => s.label)).toEqual([
      "LinkedIn",
      "Instagram",
      "YouTube",
      "X",
      "WhatsApp",
    ]);
    expect(socialProfiles.filter((s) => s.href).map((s) => s.network)).toEqual(["whatsapp"]);
  });

  it("the company profile is not a link until its file exists", () => {
    const profile = footerActions.find((a) => a.title === "Company Profile");
    expect(profile?.href).toBeUndefined();
    expect(profile?.unavailable).toBe("Coming soon");
  });

  it("every footer link is internal and never '#'", () => {
    const hrefs = [
      ...footerColumns.flatMap((c) => [...c.links, ...(c.more ? [c.more] : [])]),
      ...footerActions.flatMap((a) => (a.href ? [{ href: a.href }] : [])),
      ...footerLegalLinks,
    ].map((l) => l.href);
    for (const href of hrefs) expect(href).toMatch(/^\/[^#]*(#[a-z-]+)?$/);
  });
});
