"use client";

import { useState } from "react";
import { Product } from "@/data/catalog";
import { DEPARTMENTS } from "@/data/departments";
import { ProductCard } from "./ProductCard";
import { useShop } from "./ShopProvider";

interface OfferProductsProps {
  products: Product[];
  showFlashProgress: boolean;
}

/** The offer's products, with a button for each department that has any. */
export function OfferProducts({
  products,
  showFlashProgress,
}: OfferProductsProps) {
  const { currency, addToCart } = useShop();
  const [department, setDepartment] = useState("all");

  const options = [
    { slug: "all", label: "All", count: products.length },
    ...DEPARTMENTS.map(({ slug, label }) => ({
      slug,
      label,
      count: products.filter((p) => p.category === slug).length,
    })).filter(({ count }) => count > 0),
  ];
  const visible =
    department === "all"
      ? products
      : products.filter((p) => p.category === department);

  return (
    <section aria-label="Products on offer" className="mt-7">
      <div
        role="group"
        aria-label="Filter by department"
        className="no-scrollbar -mx-4 flex gap-2 overflow-x-auto px-4 py-1 sm:mx-0 sm:flex-wrap sm:px-0"
      >
        {options.map(({ slug, label, count }) => (
          <button
            key={slug}
            type="button"
            aria-pressed={department === slug}
            onClick={() => setDepartment(slug)}
            className={`shrink-0 cursor-pointer whitespace-nowrap rounded-full border px-4 py-2 text-[13px] font-semibold transition pointer-coarse:py-2.5 ${
              department === slug
                ? "border-[#141416] bg-[#141416] text-white"
                : "border-[#E0E0E4] bg-white text-[#222222] hover:border-[#141416]"
            }`}
          >
            {label} <span className="font-normal">({count})</span>
          </button>
        ))}
      </div>

      <div className="mt-6 grid grid-cols-2 gap-x-4 gap-y-8 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-6">
        {visible.map((product) => (
          <ProductCard
            key={product.id}
            product={product}
            currency={currency}
            onQuickAdd={addToCart}
            showFlashProgress={showFlashProgress}
          />
        ))}
      </div>
    </section>
  );
}
