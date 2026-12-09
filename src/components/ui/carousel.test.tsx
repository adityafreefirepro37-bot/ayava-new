import { fireEvent, render, screen } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";
import { Carousel } from "./carousel";

function renderCarousel() {
  render(
    <Carousel label="Featured work">
      <p>One</p>
      <p>Two</p>
      <p>Three</p>
    </Carousel>,
  );
}

describe("Carousel", () => {
  it("is a labelled carousel region with labelled slides", () => {
    renderCarousel();
    expect(screen.getByRole("region", { name: "Featured work" })).toHaveAttribute(
      "aria-roledescription",
      "carousel",
    );
    const slides = screen.getAllByRole("group");
    expect(slides).toHaveLength(3);
    expect(slides[0]).toHaveAccessibleName("1 of 3");
    expect(slides[0]).toHaveAttribute("aria-roledescription", "slide");
  });

  it("announces the position and starts with previous disabled", () => {
    renderCarousel();
    expect(screen.getByText("Slide 1 of 3")).toHaveAttribute("aria-live", "polite");
    expect(screen.getByRole("button", { name: "Previous slide" })).toBeDisabled();
  });

  it("moves with the arrow keys when the track has focus", () => {
    const scrollTo = vi.spyOn(Element.prototype, "scrollTo");
    renderCarousel();
    const track = screen.getByLabelText(/use left and right arrow keys/);
    expect(track).toHaveAttribute("tabindex", "0");
    fireEvent.keyDown(track, { key: "ArrowRight" });
    fireEvent.keyDown(track, { key: "End" });
    expect(scrollTo).toHaveBeenCalledTimes(2);
  });

  it("has no autoplay controls or timers", () => {
    vi.useFakeTimers();
    const scrollTo = vi.spyOn(Element.prototype, "scrollTo");
    renderCarousel();
    vi.advanceTimersByTime(30_000);
    expect(scrollTo).not.toHaveBeenCalled();
    vi.useRealTimers();
  });
});
