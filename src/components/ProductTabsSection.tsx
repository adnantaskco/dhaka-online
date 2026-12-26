"use client";

import { KeyboardEvent, useRef, useState } from "react";
import Link from "next/link";
import { PRODUCTS, Product, mixByCategory } from "@/data/catalog";
import { Container } from "./Container";
import { FEATURED } from "./FeaturedProductsSection";
import { ProductCard } from "./ProductCard";
import { useShop } from "./ShopProvider";

/** Fills whole rows of 2, 3 and 6 cards. */
const PER_TAB = 12;

function firstUnique(products: Product[]) {
  return [...new Set(products)].slice(0, PER_TAB);
}

const newArrivals = firstUnique(
  mixByCategory(PRODUCTS.filter((p) => p.tags.includes("new")))
);
const topSellers = firstUnique(
  PRODUCTS.filter((p) => p.tags.includes("best-seller")).sort(
    (a, b) => b.reviewCount - a.reviewCount
  )
);
const byRating = [...PRODUCTS].sort((a, b) => b.rating - a.rating);
const featured = firstUnique([
  ...FEATURED,
  ...mixByCategory(byRating.filter((p) => !p.isFlashSale)),
]);
// Products the other tabs don't show, so this tab adds something new
const shownElsewhere = new Set([...newArrivals, ...topSellers, ...featured]);
const forYou = firstUnique(
  mixByCategory(PRODUCTS.filter((p) => !shownElsewhere.has(p)))
);

const TABS = [
  { id: "for-you", label: "For You", href: "/category/all", products: forYou },
  {
    id: "new-arrival",
    label: "New Arrival",
    href: "/category/new-arrivals",
    products: newArrivals,
  },
  {
    id: "featured",
    label: "Featured",
    href: "/category/all",
    products: featured,
  },
  {
    id: "top-sellers",
    label: "Top Sellers",
    href: "/category/best-sellers",
    products: topSellers,
  },
];

export function ProductTabsSection() {
  const { currency, addToCart } = useShop();
  const [activeIndex, setActiveIndex] = useState(0);
  const tabRefs = useRef<(HTMLButtonElement | null)[]>([]);
  const active = TABS[activeIndex];

  function onKeyDown(e: KeyboardEvent) {
    const last = TABS.length - 1;
    const next = {
      ArrowRight: activeIndex === last ? 0 : activeIndex + 1,
      ArrowLeft: activeIndex === 0 ? last : activeIndex - 1,
      Home: 0,
      End: last,
    }[e.key];
    if (next === undefined) return;
    e.preventDefault();
    setActiveIndex(next);
    tabRefs.current[next]?.focus();
  }

  return (
    <section id="product-tabs" aria-label="Our products" className="py-8">
      <Container>
        <div
          role="tablist"
          aria-label="Product lists"
          onKeyDown={onKeyDown}
          className="mb-6 flex justify-between border-b border-[#E8E8EC] sm:justify-center sm:gap-10"
        >
          {TABS.map((tab, index) => {
            const isActive = index === activeIndex;
            return (
              <button
                key={tab.id}
                ref={(el) => {
                  tabRefs.current[index] = el;
                }}
                type="button"
                role="tab"
                id={`tab-${tab.id}`}
                aria-selected={isActive}
                aria-controls="product-tabs-panel"
                tabIndex={isActive ? 0 : -1}
                onClick={() => setActiveIndex(index)}
                className={`-mb-px whitespace-nowrap border-b-2 pb-3 pt-2 text-[13px] min-[375px]:text-[14.5px] sm:text-[18px] font-bold tracking-tight transition cursor-pointer ${
                  isActive
                    ? "border-[#D91F26] text-[#D91F26]"
                    : "border-transparent text-[#63636B] hover:text-[#141416]"
                }`}
              >
                {tab.label}
              </button>
            );
          })}
        </div>

        <div
          role="tabpanel"
          id="product-tabs-panel"
          aria-labelledby={`tab-${active.id}`}
        >
          <div className="grid grid-cols-2 gap-x-4 gap-y-8 sm:grid-cols-3 lg:grid-cols-6">
            {active.products.map((product) => (
              <ProductCard
                key={product.id}
                product={product}
                currency={currency}
                onQuickAdd={addToCart}
              />
            ))}
          </div>

          <div className="mt-8 text-center">
            <Link
              href={active.href}
              className="inline-flex min-w-[200px] items-center justify-center rounded-[2px] border border-[#141416] px-8 py-3 text-sm font-semibold text-[#141416] transition hover:bg-[#141416] hover:text-white"
            >
              View all
            </Link>
          </div>
        </div>
      </Container>
    </section>
  );
}
