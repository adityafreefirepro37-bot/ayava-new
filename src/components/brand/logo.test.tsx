import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { Logo } from "./logo";

describe("Logo", () => {
  it("has the company name as its accessible name by default", () => {
    render(<Logo />);
    expect(screen.getByRole("img", { name: "Ayava Creatives" })).toBeInTheDocument();
  });

  it("is hidden from assistive tech when alt is empty", () => {
    const { container } = render(<Logo alt="" />);
    expect(screen.queryByRole("img")).toBeNull();
    expect(container.querySelector("[data-logo]")).toHaveAttribute("aria-hidden", "true");
  });

  it("draws the original files, choosing by surface", () => {
    const { container } = render(<Logo />);
    const hrefs = [...container.querySelectorAll("image")].map((i) => i.getAttribute("href"));
    expect(hrefs).toEqual([
      "/_test/ayava-wordmark-white-on-black.jpg",
      "/_test/ayava-wordmark-black-on-white.jpg",
    ]);
  });

  it("uses only the on-black file for the stacked logo", () => {
    const { container } = render(<Logo variant="stacked" />);
    const hrefs = [...container.querySelectorAll("image")].map((i) => i.getAttribute("href"));
    expect(hrefs).toEqual(["/_test/ayava-logo-full-on-black.jpg"]);
  });

  it("keeps filter ids unique per instance", () => {
    const { container } = render(
      <>
        <Logo variant="stacked" />
        <Logo variant="stacked" />
      </>,
    );
    const ids = [...container.querySelectorAll("filter")].map((f) => f.id);
    expect(new Set(ids).size).toBe(ids.length);
  });
});
