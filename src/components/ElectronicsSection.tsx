"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { ChevronLeft, ChevronRight, Pause, Play } from "lucide-react";
import { PRODUCTS } from "@/data/catalog";
import { Container } from "./Container";
import { ProductCard } from "./ProductCard";
import { useShop } from "./ShopProvider";

const SLIDE_MS = 3500;
const RESUME_AFTER_TOUCH_MS = 5000;
const ELECTRONICS = PRODUCTS.filter(
  (p) => p.category === "electronics"
).slice(0, 8);

/** Moves the rail one card, wrapping around at either end. */
function slide(rail: HTMLElement, direction: 1 | -1) {
  const [first, second] = rail.children as unknown as HTMLElement[];
  if (!first || !second) return;
  const step = second.offsetLeft - first.offsetLeft;
  const max = rail.scrollWidth - rail.clientWidth;
  const atEdge =
    direction === 1 ? rail.scrollLeft >= max - 4 : rail.scrollLeft <= 4;
  const next = (Math.round(rail.scrollLeft / step) + direction) * step;
  const left = atEdge ? (direction === 1 ? 0 : max) : next;
  rail.scrollTo({ left, behavior: "smooth" });
}

export function ElectronicsSection() {
  const { currency, addToCart } = useShop();
  const railRef = useRef<HTMLDivElement>(null);
  const lastTouchRef = useRef(0);
  const [playing, setPlaying] = useState(true);

  useEffect(() => {
    if (!playing) return;
    const canHover = window.matchMedia("(hover: hover)");
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");

    const timer = setInterval(() => {
      const rail = railRef.current;
      if (!rail || document.hidden || reducedMotion.matches) return;
      // Hold still while someone is using the rail or a dialog is open
      const inUse =
        (canHover.matches && rail.matches(":hover")) ||
        rail.querySelector(":focus-visible") ||
        Date.now() - lastTouchRef.current < RESUME_AFTER_TOUCH_MS ||
        document.querySelector('[aria-modal="true"]');
      if (!inUse) slide(rail, 1);
    }, SLIDE_MS);
    return () => clearInterval(timer);
  }, [playing]);

  function markTouch() {
    lastTouchRef.current = Date.now();
  }

  function handleArrow(direction: 1 | -1) {
    if (railRef.current) slide(railRef.current, direction);
  }

  const controlClass =
    "flex h-9 w-9 items-center justify-center rounded-full border border-[#D4D4D8] bg-white text-[#141416] transition hover:bg-[#141416] hover:text-white cursor-pointer";

  return (
    <section
      id="electronics"
      aria-label="Electronics"
      className="py-8"
    >
      <Container>
        <div className="mb-4 flex items-center justify-between gap-3">
          <h2 className="text-[22px] sm:text-[26px] font-extrabold uppercase tracking-[-0.015em] text-[#141416]">
            Electronics
          </h2>
          <div className="flex items-center gap-2">
            <Link
              href="/category/electronics"
              className="mr-1 inline-flex items-center gap-0.5 text-xs font-semibold text-[#555555] hover:text-[#D91F26]"
            >
              View all <ChevronRight className="h-3.5 w-3.5" />
            </Link>
            <button
              type="button"
              onClick={() => setPlaying((p) => !p)}
              aria-label={playing ? "Pause carousel" : "Play carousel"}
              className={controlClass}
            >
              {playing ? (
                <Pause className="h-3.5 w-3.5" />
              ) : (
                <Play className="h-3.5 w-3.5" />
              )}
            </button>
            <button
              type="button"
              onClick={() => handleArrow(-1)}
              aria-label="Previous electronics"
              className={`${controlClass} max-sm:hidden`}
            >
              <ChevronLeft className="h-4 w-4" />
            </button>
            <button
              type="button"
              onClick={() => handleArrow(1)}
              aria-label="Next electronics"
              className={`${controlClass} max-sm:hidden`}
            >
              <ChevronRight className="h-4 w-4" />
            </button>
          </div>
        </div>

        <div className="grid gap-4 lg:grid-cols-[26%_minmax(0,1fr)]">
          <Link
            href="/category/electronics?sub=Headphones"
            className="group relative block min-h-[220px] sm:min-h-[260px] overflow-hidden bg-[#1C1C1E] text-white"
          >
            <Image
              src="/images/ele-banner.jpg"
              alt=""
              fill
              sizes="(max-width: 1024px) 100vw, 50vw"
              className="object-cover object-[62%_30%] transition duration-700 ease-out group-hover:scale-[1.04]"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/30 to-transparent" />
            <div className="absolute inset-x-0 bottom-0 p-5 xl:p-6">
              <h3 className="text-2xl xl:text-[28px] font-bold leading-tight tracking-tight">
                Hear every detail
              </h3>
              <p className="mt-1.5 max-w-[280px] text-[13px] leading-relaxed text-white/80">
                Over-ear headphones for work, travel and home.
              </p>
              <span className="mt-4 inline-flex items-center gap-0.5 rounded-full bg-white px-4 py-2 text-xs font-bold text-[#141416] transition group-hover:bg-[#D91F26] group-hover:text-white">
                Shop headphones
                <ChevronRight className="h-3.5 w-3.5 stroke-[2.6]" />
              </span>
            </div>
          </Link>

          <div
            ref={railRef}
            onTouchStart={markTouch}
            onTouchEnd={markTouch}
            className="no-scrollbar relative flex snap-x snap-mandatory gap-4 overflow-x-auto overscroll-x-contain"
          >
            {ELECTRONICS.map((product) => (
              <div
                key={product.id}
                className="w-[calc((100%-1rem)/2)] shrink-0 snap-start sm:w-[calc((100%-2rem)/3)] md:w-[calc((100%-3rem)/4)]"
              >
                <ProductCard
                  product={product}
                  currency={currency}
                  onQuickAdd={addToCart}
                />
              </div>
            ))}
          </div>
        </div>
      </Container>
    </section>
  );
}
