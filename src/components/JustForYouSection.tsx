"use client";

import { useState } from "react";
import Link from "next/link";
import { PRODUCTS, Product } from "@/data/catalog";
import { Container } from "./Container";
import { ProductCard } from "./ProductCard";
import { useShop } from "./ShopProvider";

const INITIAL_COUNT = 10;

/** Takes one product per category in turn, so the grid stays varied. */
function mixByCategory(products: Product[]): Product[] {
  const groups = new Map<string, Product[]>();
  for (const p of products) {
    groups.set(p.category, [...(groups.get(p.category) ?? []), p]);
  }
  const lists = [...groups.values()];
  const longest = Math.max(0, ...lists.map((l) => l.length));
  return Array.from({ length: longest }, (_, i) =>
    lists.flatMap((l) => l[i] ?? [])
  ).flat();
}

// These already have their own sections on the home page
const OWN_SECTION = ["cosmetics", "electronics"];
const PICKS = mixByCategory(
  PRODUCTS.filter((p) => !p.isFlashSale && !OWN_SECTION.includes(p.category))
);

export function JustForYouSection() {
  const { currency, addToCart } = useShop();
  const [expanded, setExpanded] = useState(false);
  const canExpand = !expanded && PICKS.length > INITIAL_COUNT;
  const visible = canExpand ? PICKS.slice(0, INITIAL_COUNT) : PICKS;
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

        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-x-4 gap-y-8">
          {visible.map((product, idx) => (
            <div
              key={product.id}
              // Three columns: drop the tenth card so the last row stays full
              className={
                canExpand && idx === INITIAL_COUNT - 1 ? "sm:max-lg:hidden" : ""
              }
            >
              <ProductCard
                product={product}
                currency={currency}
                onQuickAdd={addToCart}
              />
            </div>
          ))}
        </div>

        <div className="mt-10 text-center">
          {canExpand ? (
            <button
              type="button"
              onClick={() => setExpanded(true)}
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
