import { fireEvent, render, screen, within } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { serviceCategories, services } from "@/content/site/services";
import type { VerifiedCaseStudy } from "@/content/site/types";
import type { VerifiedTestimonial } from "@/types/content";
import { FeaturedWork } from "./featured-work";
import { ServiceExplorer } from "./service-explorer";
import { Testimonials } from "./testimonials";

/* TEST FIXTURES ONLY: placeholder records that exercise the verified-content
 * code paths. They are never imported by the site. */
const verification = { source: "Unit-test fixture", verifiedOn: "2026-12-05" };
const fixtureTestimonials: VerifiedTestimonial[] = [
  { quote: "Fixture quote one.", author: "Fixture Person A", verification },
  { quote: "Fixture quote two.", author: "Fixture Person B", verification },
];
const fixtureCaseStudies: VerifiedCaseStudy[] = [
  {
    slug: "fixture",
    title: "Fixture case study",
    client: "Fixture client",
    category: "Fixture",
    summary: "Fixture summary.",
    results: [{ value: "1", label: "Fixture metric", verification }],
    verification,
  },
];

describe("ServiceExplorer", () => {
  it("shows all 15 services, then filters by category with aria-pressed", () => {
    render(<ServiceExplorer services={services} categories={serviceCategories} />);
    const group = screen.getByRole("group", { name: "Filter services by category" });
    const all = within(group).getByRole("button", { name: /All services/ });
    expect(all).toHaveAttribute("aria-pressed", "true");
    expect(screen.getAllByRole("link")).toHaveLength(15);

    const performance = within(group).getByRole("button", { name: /Performance marketing/ });
    fireEvent.click(performance);
    expect(performance).toHaveAttribute("aria-pressed", "true");
    expect(all).toHaveAttribute("aria-pressed", "false");
    const expected = services.filter((s) => s.categoryId === "performance");
    const links = screen.getAllByRole("link");
    expect(links.map((l) => l.textContent)).toEqual(expected.map((s) => s.name));
    expect(links[0]).toHaveAttribute("href", `/services/${expected[0]?.slug}`);
    expect(
      screen.getByText(`Showing ${expected.length} services in Performance marketing`),
    ).toBeInTheDocument();
  });
});

describe("proof sections", () => {
  it("testimonials: an honest notice and no carousel without verified records", () => {
    render(<Testimonials items={[]} />);
    expect(
      screen.getByRole("heading", { name: "Client feedback, with permission only" }),
    ).toBeInTheDocument();
    expect(screen.queryByRole("region", { name: "Client testimonials" })).toBeNull();
  });

  it("testimonials: verified records render in a carousel with working controls", () => {
    render(<Testimonials items={fixtureTestimonials} />);
    const carousel = screen.getByRole("region", { name: "Client testimonials" });
    expect(carousel).toHaveAttribute("aria-roledescription", "carousel");
    expect(within(carousel).getAllByRole("group")).toHaveLength(2);
    expect(within(carousel).getByRole("button", { name: "Previous slide" })).toBeDisabled();
    expect(within(carousel).getByRole("button", { name: "Next slide" })).toBeInTheDocument();
    expect(screen.getByText("Fixture quote one.")).toBeInTheDocument();
  });

  it("featured work: an honest notice without verified case studies", () => {
    render(<FeaturedWork items={[]} />);
    expect(
      screen.getByRole("heading", { name: "Case studies are being prepared" }),
    ).toBeInTheDocument();
    expect(screen.queryByRole("region", { name: "Featured work" })).toBeNull();
  });

  it("featured work: verified case studies render in a carousel with their verified metrics", () => {
    render(<FeaturedWork items={fixtureCaseStudies} />);
    const carousel = screen.getByRole("region", { name: "Featured work" });
    expect(within(carousel).getByText("Fixture case study")).toBeInTheDocument();
    expect(within(carousel).getByText("Fixture metric")).toBeInTheDocument();
  });
});
