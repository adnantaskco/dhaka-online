"use client";

import { ReactNode, useCallback, useEffect, useRef, useState } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";

interface CircleRailProps {
  children: ReactNode;
  /** Puts the arrows level with the middle of the circles, e.g. "top-[62px]". */
  arrowClassName: string;
  railClassName: string;
}

/** A sideways-scrolling row of round tiles, with arrows from sm up. */
export function CircleRail({
  children,
  arrowClassName,
  railClassName,
}: CircleRailProps) {
  const scrollRef = useRef<HTMLDivElement>(null);
  const [canScrollLeft, setCanScrollLeft] = useState(false);
  const [canScrollRight, setCanScrollRight] = useState(true);

  const updateScrollState = useCallback(() => {
    const el = scrollRef.current;
    if (!el) return;
    setCanScrollLeft(el.scrollLeft > 4);
    setCanScrollRight(el.scrollLeft + el.clientWidth < el.scrollWidth - 4);
  }, []);

  useEffect(() => {
    updateScrollState();
    window.addEventListener("resize", updateScrollState);
    return () => window.removeEventListener("resize", updateScrollState);
  }, [updateScrollState]);

  const scrollByAmount = (direction: "left" | "right") => {
    const el = scrollRef.current;
    if (!el) return;
    const distance = Math.max(el.clientWidth * 0.72, 360);
    el.scrollBy({
      left: direction === "left" ? -distance : distance,
      behavior: "smooth",
    });
  };

  const arrowClass = (enabled: boolean) =>
    `hidden sm:flex absolute ${arrowClassName} -translate-y-1/2 z-10 h-10 w-10 items-center justify-center rounded-full border border-black/10 bg-white/95 text-[#141416] shadow-md backdrop-blur-sm transition-all duration-200 cursor-pointer hover:bg-white hover:scale-105 ${
      enabled ? "opacity-90 hover:opacity-100" : "opacity-0 pointer-events-none"
    }`;

  return (
    <div className="relative">
      <button
        type="button"
        onClick={() => scrollByAmount("left")}
        aria-label="Scroll categories left"
        disabled={!canScrollLeft}
        className={`left-0 -translate-x-2 ${arrowClass(canScrollLeft)}`}
      >
        <ChevronLeft className="h-5 w-5" />
      </button>

      <div
        ref={scrollRef}
        onScroll={updateScrollState}
        className={`flex items-start overflow-x-auto no-scrollbar scroll-smooth snap-x snap-mandatory ${railClassName}`}
      >
        {children}
      </div>

      <button
        type="button"
        onClick={() => scrollByAmount("right")}
        aria-label="Scroll categories right"
        disabled={!canScrollRight}
        className={`right-0 translate-x-2 ${arrowClass(canScrollRight)}`}
      >
        <ChevronRight className="h-5 w-5" />
      </button>
    </div>
  );
}
