"use client";

import Link from "next/link";
import { ChevronRight } from "lucide-react";
import { PRODUCTS } from "@/data/catalog";
import { Container } from "./Container";
import { ProductCard } from "./ProductCard";
import { useShop } from "./ShopProvider";

const MAX_ITEMS = 10;
const COSMETICS = PRODUCTS.filter((p) => p.category === "cosmetics").slice(
  0,
  MAX_ITEMS
);

export function CosmeticsSection() {
  const { currency, addToCart } = useShop();

  return (
    <section
      id="cosmetics"
      aria-label="Cosmetics"
      className="py-8"
    >
      <Container>
        <div className="mb-4 flex items-end justify-between">
          <h2 className="text-[22px] sm:text-[26px] font-extrabold uppercase tracking-[-0.015em] text-[#141416]">
            Cosmetics
          </h2>
          <Link
            href="/category/cosmetics"
            className="text-xs font-semibold text-[#555555] hover:text-[#D91F26] inline-flex items-center gap-0.5"
          >
            View all <ChevronRight className="h-3.5 w-3.5" />
          </Link>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-x-4 gap-y-8">
          {COSMETICS.map((product, idx) => (
            <div
              key={product.id}
              // Three columns: drop the tenth card so the last row stays full
              className={idx === MAX_ITEMS - 1 ? "sm:max-lg:hidden" : ""}
            >
              <ProductCard
                product={product}
                currency={currency}
                onQuickAdd={addToCart}
              />
            </div>
          ))}
        </div>
      </Container>
    </section>
  );
}
