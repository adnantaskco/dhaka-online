"use client";

import { useState, useEffect, useRef } from "react";
import Link from "next/link";
import { Clock, ChevronLeft, ChevronRight } from "lucide-react";
import { PRODUCTS } from "@/data/catalog";
import { Container } from "./Container";
import { ProductCard } from "./ProductCard";
import { useShop } from "./ShopProvider";

export function FlashDealsSection() {
  const { currency, addToCart } = useShop();
  const [secondsLeft, setSecondsLeft] = useState(6 * 3600 + 42 * 60 + 18);

  useEffect(() => {
    const timer = setInterval(() => {
      setSecondsLeft((s) => (s > 0 ? s - 1 : 6 * 3600));
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  const railRef = useRef<HTMLDivElement>(null);
  const [atStart, setAtStart] = useState(true);
  const [atEnd, setAtEnd] = useState(false);

  function updateRailEdges() {
    const rail = railRef.current;
    if (!rail) return;
    setAtStart(rail.scrollLeft <= 4);
    setAtEnd(rail.scrollLeft + rail.clientWidth >= rail.scrollWidth - 4);
  }

  function scrollRail(direction: 1 | -1) {
    const rail = railRef.current;
    rail?.scrollBy({
      left: direction * rail.clientWidth * 0.8,
      behavior: "smooth",
    });
  }

  const flashProducts = PRODUCTS.filter((p) => p.isFlashSale).slice(0, 5);
  const hours = String(Math.floor(secondsLeft / 3600)).padStart(2, "0");
  const minutes = String(Math.floor((secondsLeft % 3600) / 60)).padStart(
    2,
    "0"
  );
  const seconds = String(secondsLeft % 60).padStart(2, "0");

  return (
    <section
      id="flash-deals"
      className="scroll-mt-28 bg-[#FAFAFC] border-y border-[#E8E8EC] py-12"
    >
      <Container>
        <div className="flex flex-wrap items-end justify-between gap-4 mb-7">
          <div>
            <div className="inline-flex items-center gap-2 text-[11px] font-bold uppercase tracking-wider text-[#E61938]">
              <span className="h-2 w-2 rounded-full bg-[#E61938] animate-pulse" />
              <span>Limited-Time Offers</span>
            </div>
            <h2 className="mt-1 text-2xl sm:text-3xl font-bold tracking-tight text-[#141416]">
              Today&apos;s Flash Deals
            </h2>
          </div>

          <div className="flex flex-wrap items-center gap-4">
            <div className="inline-flex items-center gap-3 rounded-full border border-[#E8E8EC] bg-white px-4 py-2 shadow-xs">
              <Clock className="h-4 w-4 text-[#E61938]" />
              <span className="text-xs font-medium text-[#63636B]">Ends in</span>
              <div className="flex items-center gap-1 font-mono text-xs font-bold text-[#141416]">
                <span className="rounded bg-[#141416] px-1.5 py-0.5 text-white">
                  {hours}
                </span>
                <span>:</span>
                <span className="rounded bg-[#141416] px-1.5 py-0.5 text-white">
                  {minutes}
                </span>
                <span>:</span>
                <span className="rounded bg-[#E61938] px-1.5 py-0.5 text-white">
                  {seconds}
                </span>
              </div>
            </div>

            <Link
              href="/category/flash-sale"
              className="inline-flex items-center gap-0.5 text-xs font-semibold text-[#141416] hover:text-[#D91F26]"
            >
              View all <ChevronRight className="h-3.5 w-3.5" />
            </Link>

            <div className="hidden sm:flex items-center gap-2">
              <button
                type="button"
                onClick={() => scrollRail(-1)}
                disabled={atStart}
                aria-label="Previous flash deals"
                className="flex h-9 w-9 items-center justify-center rounded-full border border-[#D4D4D8] bg-white text-[#141416] transition enabled:cursor-pointer enabled:hover:bg-[#141416] enabled:hover:text-white disabled:opacity-35"
              >
                <ChevronLeft className="h-4 w-4" />
              </button>
              <button
                type="button"
                onClick={() => scrollRail(1)}
                disabled={atEnd}
                aria-label="Next flash deals"
                className="flex h-9 w-9 items-center justify-center rounded-full border border-[#D4D4D8] bg-white text-[#141416] transition enabled:cursor-pointer enabled:hover:bg-[#141416] enabled:hover:text-white disabled:opacity-35"
              >
                <ChevronRight className="h-4 w-4" />
              </button>
            </div>
          </div>
        </div>

        {/* Horizontal rail; below lg, negative margins let cards run to the screen edge */}
        <div
          ref={railRef}
          onScroll={updateRailEdges}
          className="no-scrollbar -mx-4 flex snap-x snap-proximity scroll-px-4 gap-4 overflow-x-auto overscroll-x-contain px-4 sm:-mx-6 sm:scroll-px-6 sm:px-6 lg:mx-0 lg:scroll-px-0 lg:px-0"
        >
          {flashProducts.map((product) => (
            <div
              key={product.id}
              className="w-[40vw] max-w-[220px] shrink-0 snap-start sm:w-[220px] lg:w-[240px] lg:max-w-none xl:w-[300px]"
            >
              <ProductCard
                product={product}
                currency={currency}
                onQuickAdd={addToCart}
                showFlashProgress
              />
            </div>
          ))}
        </div>
      </Container>
    </section>
  );
}
