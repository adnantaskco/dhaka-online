"use client";

import { ReactNode, useEffect, useRef, useState } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { Product } from "@/data/catalog";
import { ProductCard } from "./ProductCard";
import { useShop } from "./ShopProvider";

interface ProductRailProps {
  products: Product[];
  /** Used in the arrow labels, e.g. "Next flash deals". */
  label: string;
  heading: ReactNode;
  /** Shown before the arrows. */
  actions: ReactNode;
  headerClassName: string;
  railClassName?: string;
  /** Sets how many cards fit on screen. */
  cardClassName: string;
  /** Show the arrows on phones too, where no cut-off card hints at more. */
  phoneArrows?: boolean;
  showFlashProgress?: boolean;
}

/** Space between cards in px; matches gap-4 on the rail. */
const GAP = 16;
/** Wheel distance that moves one card; one mouse notch is about 100. */
const WHEEL_NOTCH = 80;

function cardStep(rail: HTMLElement) {
  const card = rail.firstElementChild;
  return (card?.getBoundingClientRect().width ?? rail.clientWidth) + GAP;
}

/** A heading with arrows above a row of cards that scrolls sideways. */
export function ProductRail({
  products,
  label,
  heading,
  actions,
  headerClassName,
  railClassName = "",
  cardClassName,
  phoneArrows = false,
  showFlashProgress = false,
}: ProductRailProps) {
  const { currency, addToCart } = useShop();
  const railRef = useRef<HTMLDivElement>(null);
  const [atStart, setAtStart] = useState(true);
  const [atEnd, setAtEnd] = useState(false);

  function updateRailEdges() {
    const rail = railRef.current;
    if (!rail) return;
    setAtStart(rail.scrollLeft <= 4);
    setAtEnd(rail.scrollLeft + rail.clientWidth >= rail.scrollWidth - 4);
  }

  /** Moves by the number of whole cards that fit on screen. */
  function scrollRail(direction: 1 | -1) {
    const rail = railRef.current;
    if (!rail) return;
    const step = cardStep(rail);
    const cards = Math.max(1, Math.floor((rail.clientWidth + GAP + 1) / step));
    rail.scrollBy({ left: direction * cards * step, behavior: "smooth" });
  }

  // The mouse wheel moves the rail one card at a time. At either end the wheel
  // goes back to scrolling the page. React's onWheel can't call preventDefault.
  useEffect(() => {
    const rail = railRef.current;
    if (!rail) return;
    let travelled = 0;
    let target: number | null = null;
    let idle: ReturnType<typeof setTimeout>;

    function onWheel(e: WheelEvent) {
      if (!rail || e.ctrlKey || e.shiftKey) return;
      if (Math.abs(e.deltaX) >= Math.abs(e.deltaY)) return;
      const max = rail.scrollWidth - rail.clientWidth;
      const from = target ?? rail.scrollLeft;
      if (e.deltaY > 0 ? from >= max - 4 : from <= 4) return;

      e.preventDefault();
      clearTimeout(idle);
      idle = setTimeout(() => {
        travelled = 0;
        target = null;
      }, 400);

      // Some browsers report lines instead of pixels
      travelled += e.deltaMode === 0 ? e.deltaY : e.deltaY * 33;
      if (Math.abs(travelled) < WHEEL_NOTCH) return;
      const step = cardStep(rail);
      const card = Math.round(from / step) + Math.sign(travelled);
      travelled = 0;
      target = Math.min(max, Math.max(0, card * step));
      rail.scrollTo({ left: target, behavior: "smooth" });
    }

    rail.addEventListener("wheel", onWheel, { passive: false });
    return () => {
      clearTimeout(idle);
      rail.removeEventListener("wheel", onWheel);
    };
  }, []);

  // Dragging with the mouse; touch screens already scroll natively
  const drag = useRef({ active: false, moved: false, startX: 0, startLeft: 0 });

  function onPointerDown(e: React.PointerEvent<HTMLDivElement>) {
    drag.current.moved = false;
    if (e.pointerType !== "mouse" || e.button !== 0) return;
    drag.current = {
      active: true,
      moved: false,
      startX: e.clientX,
      startLeft: e.currentTarget.scrollLeft,
    };
  }

  function onPointerMove(e: React.PointerEvent<HTMLDivElement>) {
    const d = drag.current;
    if (!d.active) return;
    if (e.buttons === 0) return endDrag(e);
    const distance = e.clientX - d.startX;
    const rail = e.currentTarget;
    if (!d.moved) {
      if (Math.abs(distance) < 6) return;
      d.moved = true;
      rail.setPointerCapture(e.pointerId);
      rail.style.scrollSnapType = "none";
    }
    rail.scrollLeft = d.startLeft - distance;
  }

  function endDrag(e: React.PointerEvent<HTMLDivElement>) {
    const d = drag.current;
    if (!d.active) return;
    d.active = false;
    if (!d.moved) return;
    const rail = e.currentTarget;
    const step = cardStep(rail);
    rail.style.scrollSnapType = "";
    rail.scrollTo({
      left: Math.round(rail.scrollLeft / step) * step,
      behavior: "smooth",
    });
  }

  return (
    <>
      <div className={headerClassName}>
        {heading}
        <div className="flex flex-wrap items-center gap-x-2 gap-y-3 min-[375px]:gap-x-4">
          {actions}
          <div
            className={`${phoneArrows ? "flex" : "hidden sm:flex"} items-center gap-2`}
          >
            <button
              type="button"
              onClick={() => scrollRail(-1)}
              disabled={atStart}
              aria-label={`Previous ${label}`}
              className="flex h-8 w-8 min-[375px]:h-9 min-[375px]:w-9 items-center justify-center rounded-full border border-[#D4D4D8] bg-white text-[#141416] transition enabled:cursor-pointer enabled:hover:bg-[#141416] enabled:hover:text-white disabled:opacity-35"
            >
              <ChevronLeft className="h-4 w-4" />
            </button>
            <button
              type="button"
              onClick={() => scrollRail(1)}
              disabled={atEnd}
              aria-label={`Next ${label}`}
              className="flex h-8 w-8 min-[375px]:h-9 min-[375px]:w-9 items-center justify-center rounded-full border border-[#D4D4D8] bg-white text-[#141416] transition enabled:cursor-pointer enabled:hover:bg-[#141416] enabled:hover:text-white disabled:opacity-35"
            >
              <ChevronRight className="h-4 w-4" />
            </button>
          </div>
        </div>
      </div>

      <div
        ref={railRef}
        onScroll={updateRailEdges}
        onPointerDown={onPointerDown}
        onPointerMove={onPointerMove}
        onPointerUp={endDrag}
        onPointerCancel={endDrag}
        onDragStart={(e) => e.preventDefault()}
        onClickCapture={(e) => {
          // Letting go after a drag must not open the product
          if (!drag.current.moved) return;
          drag.current.moved = false;
          e.preventDefault();
          e.stopPropagation();
        }}
        className={`no-scrollbar flex select-none snap-x snap-proximity gap-4 overflow-x-auto overscroll-x-contain ${railClassName}`}
      >
        {products.map((product) => (
          <div
            key={product.id}
            className={`shrink-0 snap-start ${cardClassName}`}
          >
            <ProductCard
              product={product}
              currency={currency}
              onQuickAdd={addToCart}
              showFlashProgress={showFlashProgress}
            />
          </div>
        ))}
      </div>
    </>
  );
}
