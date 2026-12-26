"use client";

import { useRef, useState, useEffect, useCallback } from "react";
import Link from "next/link";
import Image from "next/image";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { TOP_CATEGORY_TILES } from "@/data/catalog";
import { Container } from "./Container";

export function CategoryStrip() {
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

  return (
    <section
      id="categories"
      aria-label="Shop by Category"
      className="pt-6 pb-8"
    >
      <Container>
        <div className="relative group/rail">
          {/* Left scroll button */}
          <button
            type="button"
            onClick={() => scrollByAmount("left")}
            aria-label="Scroll categories left"
            disabled={!canScrollLeft}
            className={`hidden sm:flex absolute left-0 top-[52px] sm:top-[62px] lg:top-[69px] -translate-y-1/2 -translate-x-2 z-10 h-10 w-10 items-center justify-center rounded-full border border-black/10 bg-white/95 text-[#141416] shadow-md backdrop-blur-sm transition-all duration-200 cursor-pointer hover:bg-white hover:scale-105 ${
              canScrollLeft
                ? "opacity-90 hover:opacity-100"
                : "opacity-0 pointer-events-none"
            }`}
          >
            <ChevronLeft className="h-5 w-5" />
          </button>

          {/* Horizontally scrollable category rail */}
          <div
            ref={scrollRef}
            onScroll={updateScrollState}
            className="flex items-start gap-4 sm:gap-6 lg:gap-7 overflow-x-auto no-scrollbar scroll-smooth snap-x snap-mandatory pb-2"
          >
            {TOP_CATEGORY_TILES.map((tile) => (
              <Link
                key={tile.id}
                href={`/category/${tile.slug}`}
                className="group flex w-[104px] sm:w-[124px] lg:w-[138px] shrink-0 snap-start flex-col items-center text-center focus:outline-none"
              >
                <span className="relative block h-[104px] w-[104px] sm:h-[124px] sm:w-[124px] lg:h-[138px] lg:w-[138px] overflow-hidden rounded-full bg-[#F5F5F7] ring-1 ring-black/[0.07] transition-all duration-300 group-hover:shadow-md group-hover:-translate-y-0.5 group-hover:ring-black/15">
                  <Image
                    src={tile.image}
                    alt={tile.label}
                    fill
                    sizes="(max-width: 640px) 104px, (max-width: 1024px) 124px, 138px"
                    className="object-cover transition duration-500 ease-out group-hover:scale-[1.06]"
                  />
                </span>

                <span className="mt-2.5 line-clamp-2 max-w-[136px] text-[13px] sm:text-[14px] leading-[1.28] tracking-[-0.01em] font-normal text-[#141416] transition-colors group-hover:text-[#D91F26]">
                  {tile.label}
                </span>
              </Link>
            ))}
          </div>

          {/* Right scroll button */}
          <button
            type="button"
            onClick={() => scrollByAmount("right")}
            aria-label="Scroll categories right"
            disabled={!canScrollRight}
            className={`hidden sm:flex absolute right-0 top-[52px] sm:top-[62px] lg:top-[69px] -translate-y-1/2 translate-x-2 z-10 h-10 w-10 items-center justify-center rounded-full border border-black/10 bg-white/95 text-[#141416] shadow-md backdrop-blur-sm transition-all duration-200 cursor-pointer hover:bg-white hover:scale-105 ${
              canScrollRight
                ? "opacity-90 hover:opacity-100"
                : "opacity-0 pointer-events-none"
            }`}
          >
            <ChevronRight className="h-5 w-5" />
          </button>
        </div>
      </Container>
    </section>
  );
}
