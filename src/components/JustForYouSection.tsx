"use client";

import { useState } from "react";
import Link from "next/link";
import { PRODUCTS, Product, mixByCategory } from "@/data/catalog";
import { Container } from "./Container";
import { ProductCard } from "./ProductCard";
import { useShop } from "./ShopProvider";

// All three fill whole rows of 2, 3 and 6 cards
const INITIAL_COUNT = 12;
const STEP = 24;
const MAX_COUNT = 60;

// These already have their own sections on the home page, so they come last
const OWN_SECTION = ["cosmetics", "electronics"];
const isMarket = (p: Product) => p.tags.includes("just-for-you");
const CANDIDATES = PRODUCTS.filter((p) => !p.isFlashSale && !isMarket(p));
const PICKS = [
  ...PRODUCTS.filter(isMarket),
  ...mixByCategory(CANDIDATES.filter((p) => !OWN_SECTION.includes(p.category))),
  ...mixByCategory(CANDIDATES.filter((p) => OWN_SECTION.includes(p.category))),
].slice(0, MAX_COUNT);

export function JustForYouSection() {
  const { currency, addToCart } = useShop();
  const [count, setCount] = useState(INITIAL_COUNT);
  const canExpand = count < PICKS.length;
  const visible = PICKS.slice(0, count);
  const actionClass =
    "inline-flex min-w-[200px] items-center justify-center rounded-[2px] border border-[#141416] px-8 py-3 text-sm font-semibold text-[#141416] transition hover:bg-[#141416] hover:text-white cursor-pointer";

  return (
    <section
      id="just-for-you"
      aria-label="Just For You"
      className="pt-4 pb-14"
    >
      <Container>
        <h2 className="mb-6 text-center text-[24px] sm:text-[28px] font-extrabold tracking-[-0.02em] text-[#141416]">
          Just For You
        </h2>

        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-x-4 gap-y-8">
          {visible.map((product) => (
            <ProductCard
              key={product.id}
              product={product}
              currency={currency}
              onQuickAdd={addToCart}
            />
          ))}
        </div>

        <div className="mt-10 text-center">
          {canExpand ? (
            <button
              type="button"
              onClick={() => setCount((c) => c + STEP)}
              className={actionClass}
            >
              Show more
            </button>
          ) : (
            <Link href="/category/all" className={actionClass}>
              View all products
            </Link>
          )}
        </div>
      </Container>
    </section>
  );
}
