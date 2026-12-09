import { describe, expect, it } from "vitest";
import { industries } from "./industries";
import { searchIndex, searchSite } from "./search";
import { services } from "./services";

/* Section ids rendered on the homepage, and routes that exist (built or planned pages). */
const homeSections = [
  "services",
  "work",
  "industries",
  "why-ayava",
  "process",
  "ai",
  "performance",
  "insights",
];
const pages = ["/", "/about", "/work", "/resources", "/contact", "/privacy", "/terms"];

describe("site search", () => {
  it("indexes every service and industry", () => {
    expect(searchIndex.filter((e) => e.group === "Services")).toHaveLength(services.length);
    expect(searchIndex.filter((e) => e.group === "Industries")).toHaveLength(industries.length);
  });

  it("links only to routes and homepage sections that exist", () => {
    const valid = new Set([
      ...pages,
      "/contact#consultation",
      ...homeSections.map((id) => `/#${id}`),
      ...services.map((s) => `/services/${s.slug}`),
      ...industries.map((i) => `/industries/${i.slug}`),
    ]);
    for (const entry of searchIndex) expect(valid, entry.title).toContain(entry.href);
    expect(new Set(searchIndex.map((e) => e.href)).size).toBe(searchIndex.length);
  });

  it("returns nothing for an empty query", () => {
    expect(searchSite("")).toEqual([]);
    expect(searchSite("   ")).toEqual([]);
  });

  it("matches every word, case-insensitively, in titles and descriptions", () => {
    expect(searchSite("REAL estate").map((e) => e.title)).toEqual(["Real Estate"]);
    expect(searchSite("seo").map((e) => e.title)).toContain("Search Engine Optimization");
    expect(searchSite("meta instagram").map((e) => e.title)).toEqual(["Meta Advertising"]);
    expect(searchSite("zzzz")).toEqual([]);
  });

  it("ranks title matches before description matches", () => {
    const results = searchSite("marketing");
    const firstDescriptionOnly = results.findIndex(
      (e) => !e.title.toLowerCase().includes("marketing"),
    );
    const lastTitle = results.findLastIndex((e) => e.title.toLowerCase().includes("marketing"));
    expect(firstDescriptionOnly === -1 || lastTitle < firstDescriptionOnly).toBe(true);
  });
});
