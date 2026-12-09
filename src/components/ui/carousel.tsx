"use client";

import { ChevronLeft, ChevronRight } from "lucide-react";
import {
  Children,
  useCallback,
  useEffect,
  useId,
  useRef,
  useState,
  type KeyboardEvent,
  type ReactNode,
} from "react";
import { cn } from "@/lib/cn";
import { IconButton } from "./button";

export interface CarouselProps {
  /** Accessible name for the carousel region, e.g. "Featured work". */
  label: string;
  children: ReactNode;
  /** Visible slides per view by breakpoint (CSS only; content stays in the DOM). */
  perView?: "1" | "2" | "3";
  className?: string;
}

const slideWidths = {
  "1": "basis-full",
  "2": "basis-[85%] md:basis-[calc((100%-1.5rem)/2)]",
  "3": "basis-[85%] md:basis-[calc((100%-1.5rem)/2)] lg:basis-[calc((100%-3rem)/3)]",
} as const;

/**
 * Accessible carousel: native horizontal scroll with snap points (works with
 * touch, trackpad and keyboard), previous/next buttons, a live position
 * announcement, and NO autoplay. Arrow keys move between slides when the
 * track has focus. Overflow stays inside the track; the page never scrolls sideways.
 */
export function Carousel({ label, children, perView = "1", className }: CarouselProps) {
  const trackRef = useRef<HTMLDivElement>(null);
  const slides = Children.toArray(children);
  const count = slides.length;
  const [index, setIndex] = useState(0);
  const [canPrev, setCanPrev] = useState(false);
  const [canNext, setCanNext] = useState(count > 1);
  const id = useId();

  const update = useCallback(() => {
    const track = trackRef.current;
    if (!track) return;
    const { scrollLeft, scrollWidth, clientWidth } = track;
    setCanPrev(scrollLeft > 4);
    setCanNext(scrollLeft + clientWidth < scrollWidth - 4);
    const items = Array.from(track.children) as HTMLElement[];
    const nearest = items.reduce(
      (best, el, i) => {
        const distance = Math.abs(el.offsetLeft - track.offsetLeft - scrollLeft);
        return distance < best.distance ? { i, distance } : best;
      },
      { i: 0, distance: Number.POSITIVE_INFINITY },
    );
    setIndex(nearest.i);
  }, []);

  useEffect(() => {
    const track = trackRef.current;
    if (!track) return;
    update();
    track.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    return () => {
      track.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
    };
  }, [update]);

  const goTo = useCallback((target: number) => {
    const track = trackRef.current;
    if (!track) return;
    const items = Array.from(track.children) as HTMLElement[];
    const clamped = Math.max(0, Math.min(items.length - 1, target));
    const el = items[clamped];
    if (!el) return;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    track.scrollTo({
      left: el.offsetLeft - track.offsetLeft,
      behavior: reduce ? "auto" : "smooth",
    });
  }, []);

  const onKeyDown = (event: KeyboardEvent<HTMLDivElement>) => {
    if (event.target !== event.currentTarget) return;
    if (event.key === "ArrowRight") {
      event.preventDefault();
      goTo(index + 1);
    } else if (event.key === "ArrowLeft") {
      event.preventDefault();
      goTo(index - 1);
    } else if (event.key === "Home") {
      event.preventDefault();
      goTo(0);
    } else if (event.key === "End") {
      event.preventDefault();
      goTo(count - 1);
    }
  };

  return (
    <section
      aria-roledescription="carousel"
      aria-label={label}
      className={cn("relative min-w-0", className)}
    >
      <div
        ref={trackRef}
        id={`${id}-track`}
        tabIndex={0}
        onKeyDown={onKeyDown}
        aria-label={`${label}: use left and right arrow keys to move between slides`}
        className="flex snap-x snap-mandatory gap-6 overflow-x-auto overscroll-x-contain scroll-smooth rounded-lg pb-2 [scrollbar-width:thin] motion-reduce:scroll-auto"
      >
        {slides.map((slide, i) => (
          <div
            key={i}
            role="group"
            aria-roledescription="slide"
            aria-label={`${i + 1} of ${count}`}
            className={cn("min-w-0 shrink-0 snap-start", slideWidths[perView])}
          >
            {slide}
          </div>
        ))}
      </div>
      <div className="mt-4 flex items-center justify-between gap-4">
        <p className="text-fg-muted text-caption" aria-live="polite" aria-atomic="true">
          Slide {index + 1} of {count}
        </p>
        <div className="flex gap-2">
          <IconButton
            label="Previous slide"
            icon={<ChevronLeft />}
            variant="secondary"
            aria-controls={`${id}-track`}
            disabled={!canPrev}
            onClick={() => goTo(index - 1)}
          />
          <IconButton
            label="Next slide"
            icon={<ChevronRight />}
            variant="secondary"
            aria-controls={`${id}-track`}
            disabled={!canNext}
            onClick={() => goTo(index + 1)}
          />
        </div>
      </div>
    </section>
  );
}
