"use client";

import {
  CATEGORIES,
  CategoryId,
  CurrencyCode,
  Product,
  TopCategoryTile,
} from "@/data/catalog";
import { Container } from "./Container";
import { ProductCard } from "./ProductCard";

export type SortOption = "featured" | "price-asc" | "rating" | "discount";

interface CuratedCollectionSectionProps {
  products: Product[];
  currency: CurrencyCode;
  activeCategory: CategoryId;
  activeTile: TopCategoryTile | null;
  activeSubcategory: string | null;
  sortBy: SortOption;
  onSortChange: (sort: SortOption) => void;
  onSelectCategory: (cat: CategoryId) => void;
  onSelectSubcategory: (sub: string | null) => void;
  onResetFilters: () => void;
  onQuickAdd: (product: Product, color: string, size: string) => void;
}

export function CuratedCollectionSection({
  products,
  currency,
  activeCategory,
  activeTile,
  activeSubcategory,
  sortBy,
  onSortChange,
  onSelectCategory,
  onSelectSubcategory,
  onResetFilters,
  onQuickAdd,
}: CuratedCollectionSectionProps) {
  return (
    <section
      id="curated-collection"
      className="scroll-mt-28 py-6 pb-16"
    >
      <Container>
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-5 mb-7">
          <div>
            <p className="text-[11px] font-bold uppercase tracking-wider text-[#63636B]">
              Direct-to-Consumer Edit
            </p>
            <h2 className="mt-1 text-2xl sm:text-3xl font-bold tracking-tight text-[#141416]">
              Curated Best Sellers
            </h2>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <select
              value={sortBy}
              onChange={(e) => onSortChange(e.target.value as SortOption)}
              aria-label="Sort products"
              className="rounded-full border border-[#E0E0E6] bg-white px-4 py-2 text-xs font-semibold text-[#141416] focus:border-[#141416] focus:outline-none cursor-pointer"
            >
              <option value="featured">Sort: Featured</option>
              <option value="price-asc">Price: Low to High</option>
              <option value="rating">Top Rated</option>
              <option value="discount">Biggest Discount</option>
            </select>
          </div>
        </div>

        {/* Category Filter Pills */}
        <div className="flex items-center gap-2 overflow-x-auto no-scrollbar pb-4 mb-3 border-b border-[#F0F0F3]">
          {CATEGORIES.map((cat) => (
            <button
              key={cat.id}
              type="button"
              onClick={() => onSelectCategory(cat.id)}
              className={`shrink-0 rounded-full px-4 py-2 text-xs font-semibold transition cursor-pointer ${
                activeCategory === cat.id
                  ? "bg-[#141416] text-white"
                  : "bg-[#F5F5F7] text-[#55555E] hover:bg-[#EAEAEF] hover:text-[#141416]"
              }`}
            >
              {cat.label}
            </button>
          ))}
        </div>

        {/* Interactive Subcategory Bar for Selected Circular Category */}
        {activeTile && (
          <div className="mb-6 flex flex-wrap items-center gap-2 rounded-2xl border border-[#EFEFF3] bg-[#FAFAFC] px-4 py-2.5">
            <span className="mr-1 text-[11px] font-bold uppercase tracking-wider text-[#63636B]">
              {activeTile.label}:
            </span>
            <button
              type="button"
              onClick={() => onSelectSubcategory(null)}
              className={`rounded-full px-3 py-1 text-[11px] font-semibold transition cursor-pointer ${
                !activeSubcategory
                  ? "bg-[#D91F26] text-white"
                  : "bg-white text-[#45454E] border border-[#E5E5EA] hover:border-[#141416]"
              }`}
            >
              All
            </button>
            {activeTile.subcategories.map((sub) => (
              <button
                key={sub}
                type="button"
                onClick={() => onSelectSubcategory(sub)}
                className={`rounded-full px-3 py-1 text-[11px] font-semibold transition cursor-pointer ${
                  activeSubcategory === sub
                    ? "bg-[#D91F26] text-white"
                    : "bg-white text-[#45454E] border border-[#E5E5EA] hover:border-[#141416]"
                }`}
              >
                {sub}
              </button>
            ))}
          </div>
        )}

        {products.length === 0 ? (
          <div className="rounded-2xl border border-dashed border-[#D8D8E0] bg-[#FAFAFC] py-16 text-center">
            <p className="text-base font-bold text-[#141416]">
              No items match this filter
            </p>
            <p className="mt-1 text-sm text-[#63636B]">
              Try clearing your search or switching back to All Curated.
            </p>
            <button
              type="button"
              onClick={onResetFilters}
              className="mt-4 rounded-full bg-[#141416] px-5 py-2.5 text-xs font-semibold text-white cursor-pointer"
            >
              Reset Filters
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-x-5 gap-y-10">
            {products.map((product) => (
              <ProductCard
                key={product.id}
                product={product}
                currency={currency}
                onQuickAdd={onQuickAdd}
              />
            ))}
          </div>
        )}
      </Container>
    </section>
  );
}
