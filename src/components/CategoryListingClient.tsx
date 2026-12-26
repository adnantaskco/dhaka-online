"use client";

import { useState, useMemo } from "react";
import Link from "next/link";
import Image from "next/image";
import { SlidersHorizontal, X } from "lucide-react";
import { PRODUCTS, getCategoryConfig, Product } from "@/data/catalog";
import { Container } from "./Container";
import { Header } from "./Header";
import { Footer } from "./Footer";
import { ProductCard } from "./ProductCard";
import { useShop } from "./ShopProvider";

interface CategoryListingClientProps {
  slug: string;
  initialSub?: string;
  initialQuery?: string;
}

type SortMode =
  | "popular"
  | "new"
  | "price-asc"
  | "price-desc"
  | "rating"
  | "discount";

const COLOR_HEX_MAP: Record<string, string> = {
  Black: "#1B1B1E",
  White: "#FFFFFF",
  Ivory: "#F5F0E6",
  Champagne: "#DEC8B0",
  Burgundy: "#7A1C24",
  Crimson: "#B91C36",
  Brown: "#7C5237",
  Navy: "#1F2E4D",
  Emerald: "#1B4D3E",
  Olive: "#626652",
};

export function CategoryListingClient({
  slug,
  initialSub,
  initialQuery,
}: CategoryListingClientProps) {
  const {
    currency,
    addToCart,
  } = useShop();

  const config = getCategoryConfig(slug);

  const [selectedTypes, setSelectedTypes] = useState<string[]>(
    initialSub ? [initialSub] : []
  );
  const [selectedGenders, setSelectedGenders] = useState<string[]>([]);
  const [selectedMaterials, setSelectedMaterials] = useState<string[]>([]);
  const [selectedColors, setSelectedColors] = useState<string[]>([]);
  const [selectedSizes, setSelectedSizes] = useState<string[]>([]);
  const [minPriceInput, setMinPriceInput] = useState("");
  const [maxPriceInput, setMaxPriceInput] = useState("");
  const [appliedMin, setAppliedMin] = useState<number | null>(null);
  const [appliedMax, setAppliedMax] = useState<number | null>(null);
  const [sortBy, setSortBy] = useState<SortMode>("popular");
  const [mobileFiltersOpen, setMobileFiltersOpen] = useState(false);

  // Base products belonging to this dynamic route slug
  const baseProducts = useMemo<Product[]>(() => {
    let list = PRODUCTS.filter(config.matcher);
    if (initialQuery?.trim()) {
      const q = initialQuery.toLowerCase();
      list = list.filter(
        (p) =>
          p.name.toLowerCase().includes(q) ||
          p.categoryLabel.toLowerCase().includes(q) ||
          p.type.toLowerCase().includes(q) ||
          p.material.toLowerCase().includes(q) ||
          p.description.toLowerCase().includes(q)
      );
    }
    return list;
  }, [config, initialQuery]);

  // Dynamic filter facets derived from the category's real products
  const facetTypes = useMemo(
    () => Array.from(new Set(baseProducts.map((p) => p.type))),
    [baseProducts]
  );
  const facetGenders = useMemo(
    () => Array.from(new Set(baseProducts.map((p) => p.gender))),
    [baseProducts]
  );
  const facetMaterials = useMemo(
    () => Array.from(new Set(baseProducts.map((p) => p.material).filter(Boolean))),
    [baseProducts]
  );
  const facetColors = useMemo(
    () =>
      Array.from(
        new Set(baseProducts.flatMap((p) => p.swatches.map((s) => s.name)))
      ),
    [baseProducts]
  );
  const facetSizes = useMemo(
    () => Array.from(new Set(baseProducts.flatMap((p) => p.sizes))),
    [baseProducts]
  );

  function toggleValue(
    value: string,
    list: string[],
    setter: (next: string[]) => void
  ) {
    setter(
      list.includes(value) ? list.filter((v) => v !== value) : [...list, value]
    );
  }

  function applyPriceRange(e: React.FormEvent) {
    e.preventDefault();
    const min = minPriceInput.trim() === "" ? null : Number(minPriceInput);
    const max = maxPriceInput.trim() === "" ? null : Number(maxPriceInput);
    setAppliedMin(min !== null && !Number.isNaN(min) ? min : null);
    setAppliedMax(max !== null && !Number.isNaN(max) ? max : null);
  }

  function clearAllFilters() {
    setSelectedTypes([]);
    setSelectedGenders([]);
    setSelectedMaterials([]);
    setSelectedColors([]);
    setSelectedSizes([]);
    setMinPriceInput("");
    setMaxPriceInput("");
    setAppliedMin(null);
    setAppliedMax(null);
  }

  const hasActiveFilters =
    selectedTypes.length > 0 ||
    selectedGenders.length > 0 ||
    selectedMaterials.length > 0 ||
    selectedColors.length > 0 ||
    selectedSizes.length > 0 ||
    appliedMin !== null ||
    appliedMax !== null;

  const filteredProducts = useMemo(() => {
    let list = [...baseProducts];

    if (selectedTypes.length > 0) {
      list = list.filter((p) =>
        selectedTypes.some(
          (t) =>
            p.type.toLowerCase() === t.toLowerCase() ||
            p.name.toLowerCase().includes(t.toLowerCase()) ||
            p.tags.includes(t.toLowerCase())
        )
      );
    }
    if (selectedGenders.length > 0) {
      list = list.filter((p) => selectedGenders.includes(p.gender));
    }
    if (selectedMaterials.length > 0) {
      list = list.filter((p) => selectedMaterials.includes(p.material));
    }
    if (selectedColors.length > 0) {
      list = list.filter((p) =>
        p.swatches.some((s) => selectedColors.includes(s.name))
      );
    }
    if (selectedSizes.length > 0) {
      list = list.filter((p) =>
        p.sizes.some((sz) => selectedSizes.includes(sz))
      );
    }
    if (appliedMin !== null) {
      list = list.filter((p) => p.price >= appliedMin);
    }
    if (appliedMax !== null) {
      list = list.filter((p) => p.price <= appliedMax);
    }

    if (sortBy === "popular") {
      list.sort((a, b) => b.reviewCount - a.reviewCount);
    } else if (sortBy === "new") {
      list.sort(
        (a, b) =>
          (b.tags.includes("new") ? 1 : 0) - (a.tags.includes("new") ? 1 : 0)
      );
    } else if (sortBy === "price-asc") {
      list.sort((a, b) => a.price - b.price);
    } else if (sortBy === "price-desc") {
      list.sort((a, b) => b.price - a.price);
    } else if (sortBy === "rating") {
      list.sort((a, b) => b.rating - a.rating);
    } else if (sortBy === "discount") {
      list.sort(
        (a, b) =>
          (b.originalPrice - b.price) / b.originalPrice -
          (a.originalPrice - a.price) / a.originalPrice
      );
    }

    return list;
  }, [
    baseProducts,
    selectedTypes,
    selectedGenders,
    selectedMaterials,
    selectedColors,
    selectedSizes,
    appliedMin,
    appliedMax,
    sortBy,
  ]);

  const filterSidebarContent = (
    <div className="space-y-6 text-[13px] text-[#333333]">
      <div className="flex items-center justify-between border-b border-[#EAEAEA] pb-2.5">
        <h2 className="text-[14px] font-bold text-[#141416]">Filters</h2>
        {hasActiveFilters && (
          <button
            type="button"
            onClick={clearAllFilters}
            className="text-[11px] font-semibold text-[#D91F26] hover:underline cursor-pointer"
          >
            Clear all
          </button>
        )}
      </div>

      {/* Category / Subcategory Links */}
      {facetTypes.length > 0 && (
        <div className="border-b border-[#F0F0F0] pb-5">
          <h3 className="mb-2.5 text-[13px] font-bold text-[#141416]">
            Types
          </h3>
          <div className="space-y-2">
            {facetTypes.map((t) => (
              <label
                key={t}
                className="flex items-center gap-2 pointer-coarse:py-1 cursor-pointer hover:text-[#D91F26]"
              >
                <input
                  type="checkbox"
                  checked={selectedTypes.includes(t)}
                  onChange={() =>
                    toggleValue(t, selectedTypes, setSelectedTypes)
                  }
                  className="h-3.5 w-3.5 rounded-[2px] border-[#CCCCCC] accent-[#141416]"
                />
                <span>{t}</span>
              </label>
            ))}
          </div>
        </div>
      )}

      {/* Gender */}
      {facetGenders.length > 0 && (
        <div className="border-b border-[#F0F0F0] pb-5">
          <h3 className="mb-2.5 text-[13px] font-bold text-[#141416]">
            Gender
          </h3>
          <div className="space-y-2">
            {facetGenders.map((g) => (
              <label
                key={g}
                className="flex items-center gap-2 pointer-coarse:py-1 cursor-pointer hover:text-[#D91F26]"
              >
                <input
                  type="checkbox"
                  checked={selectedGenders.includes(g)}
                  onChange={() =>
                    toggleValue(g, selectedGenders, setSelectedGenders)
                  }
                  className="h-3.5 w-3.5 rounded-[2px] border-[#CCCCCC] accent-[#141416]"
                />
                <span>{g}</span>
              </label>
            ))}
          </div>
        </div>
      )}

      {/* Price Min - Max Go */}
      <div className="border-b border-[#F0F0F0] pb-5">
        <h3 className="mb-2.5 text-[13px] font-bold text-[#141416]">Price</h3>
        <form onSubmit={applyPriceRange} className="flex items-center gap-1.5">
          <input
            type="number"
            min={0}
            value={minPriceInput}
            onChange={(e) => setMinPriceInput(e.target.value)}
            placeholder="$ Min"
            className="w-full min-w-0 rounded-[2px] border border-[#D4D4D8] px-2 py-1.5 text-xs focus:border-[#141416] focus:outline-none"
          />
          <span className="text-[#999999]">–</span>
          <input
            type="number"
            min={0}
            value={maxPriceInput}
            onChange={(e) => setMaxPriceInput(e.target.value)}
            placeholder="$ Max"
            className="w-full min-w-0 rounded-[2px] border border-[#D4D4D8] px-2 py-1.5 text-xs focus:border-[#141416] focus:outline-none"
          />
          <button
            type="submit"
            className="shrink-0 rounded-[2px] px-2 py-1.5 text-xs font-semibold text-[#141416] hover:text-[#D91F26] cursor-pointer"
          >
            Go
          </button>
        </form>
      </div>

      {/* Material */}
      {facetMaterials.length > 0 && (
        <div className="border-b border-[#F0F0F0] pb-5">
          <h3 className="mb-2.5 text-[13px] font-bold text-[#141416]">
            Material
          </h3>
          <div className="space-y-2">
            {facetMaterials.map((m) => (
              <label
                key={m}
                className="flex items-center gap-2 pointer-coarse:py-1 cursor-pointer hover:text-[#D91F26]"
              >
                <input
                  type="checkbox"
                  checked={selectedMaterials.includes(m)}
                  onChange={() =>
                    toggleValue(m, selectedMaterials, setSelectedMaterials)
                  }
                  className="h-3.5 w-3.5 rounded-[2px] border-[#CCCCCC] accent-[#141416]"
                />
                <span>{m}</span>
              </label>
            ))}
          </div>
        </div>
      )}

      {/* Color */}
      {facetColors.length > 0 && (
        <div className="border-b border-[#F0F0F0] pb-5">
          <h3 className="mb-2.5 text-[13px] font-bold text-[#141416]">
            Color
          </h3>
          <div className="space-y-2">
            {facetColors.map((c) => (
              <label
                key={c}
                className="flex items-center gap-2 pointer-coarse:py-1 cursor-pointer hover:text-[#D91F26]"
              >
                <input
                  type="checkbox"
                  checked={selectedColors.includes(c)}
                  onChange={() =>
                    toggleValue(c, selectedColors, setSelectedColors)
                  }
                  className="h-3.5 w-3.5 rounded-[2px] border-[#CCCCCC] accent-[#141416]"
                />
                <span
                  className="h-3 w-3 rounded-full border border-black/15 shrink-0"
                  style={{ backgroundColor: COLOR_HEX_MAP[c] ?? "#CCCCCC" }}
                />
                <span>{c}</span>
              </label>
            ))}
          </div>
        </div>
      )}

      {/* Size Pill Grid */}
      {facetSizes.length > 0 && (
        <div>
          <h3 className="mb-2.5 text-[13px] font-bold text-[#141416]">Size</h3>
          <div className="flex flex-wrap gap-1.5">
            {facetSizes.map((sz) => {
              const active = selectedSizes.includes(sz);
              return (
                <button
                  key={sz}
                  type="button"
                  onClick={() =>
                    toggleValue(sz, selectedSizes, setSelectedSizes)
                  }
                  className={`rounded-[2px] border px-2.5 py-1 pointer-coarse:px-3 pointer-coarse:py-2 text-[11px] font-medium transition cursor-pointer ${
                    active
                      ? "border-[#141416] bg-[#141416] text-white"
                      : "border-[#DCDCE0] bg-white text-[#333333] hover:border-[#141416]"
                  }`}
                >
                  {sz}
                </button>
              );
            })}
          </div>
        </div>
      )}
    </div>
  );

  return (
    <div className="min-h-screen flex flex-col bg-white text-[#141416]">
      <Header activeSlug={slug} />

      <main className="flex-1 pt-6 pb-16">
        <Container>
          {/* 1. Top Circular Subcategory Row (matches screenshot) */}
          <section
            aria-label="Subcategories"
            className={`flex items-start gap-4 overflow-x-auto no-scrollbar pb-4 mb-5 lg:grid lg:overflow-visible ${
              config.circles.length > 6
                ? "lg:grid-cols-8 lg:gap-4"
                : "lg:grid-cols-6 lg:gap-5"
            }`}
          >
            {config.circles.map((circle) => {
              const isSelected = Boolean(
                circle.subFilter &&
                  selectedTypes.includes(circle.subFilter)
              );

              if (circle.targetSlug) {
                return (
                  <Link
                    key={circle.label}
                    href={`/category/${circle.targetSlug}`}
                    className="group flex shrink-0 flex-col items-center text-center lg:w-full"
                  >
                    <span className="relative block h-[92px] w-[92px] sm:h-[112px] sm:w-[112px] lg:aspect-square lg:h-auto lg:w-full lg:max-w-[120px] overflow-hidden rounded-full bg-[#F4F4F5] transition duration-300 group-hover:shadow-md group-hover:-translate-y-0.5">
                      <Image
                        src={circle.image}
                        alt={circle.label}
                        fill
                        sizes="120px"
                        className="object-cover transition duration-500 group-hover:scale-105"
                      />
                    </span>
                    <span className="mt-2.5 max-w-[130px] text-[12.5px] sm:text-[13px] text-[#222222] group-hover:text-[#D91F26] leading-tight">
                      {circle.label}
                    </span>
                  </Link>
                );
              }

              return (
                <button
                  key={circle.label}
                  type="button"
                  onClick={() => {
                    if (!circle.subFilter) {
                      clearAllFilters();
                      return;
                    }
                    setSelectedTypes((prev) =>
                      prev.length === 1 && prev[0] === circle.subFilter
                        ? []
                        : [circle.subFilter!]
                    );
                  }}
                  className="group flex shrink-0 flex-col items-center text-center cursor-pointer lg:w-full"
                >
                  <span
                    className={`relative block h-[92px] w-[92px] sm:h-[112px] sm:w-[112px] lg:aspect-square lg:h-auto lg:w-full lg:max-w-[120px] overflow-hidden rounded-full bg-[#F4F4F5] transition duration-300 ${
                      isSelected
                        ? "ring-2 ring-[#D91F26] ring-offset-2"
                        : "group-hover:shadow-md group-hover:-translate-y-0.5"
                    }`}
                  >
                    <Image
                      src={circle.image}
                      alt={circle.label}
                      fill
                      sizes="120px"
                      className="object-cover transition duration-500 group-hover:scale-105"
                    />
                  </span>
                  <span
                    className={`mt-2.5 max-w-[130px] text-[12.5px] sm:text-[13px] leading-tight ${
                      isSelected
                        ? "font-semibold text-[#D91F26]"
                        : "text-[#222222] group-hover:text-[#D91F26]"
                    }`}
                  >
                    {circle.label}
                  </span>
                </button>
              );
            })}
          </section>

          {/* 2. Breadcrumb + Sort Bar */}
          <div className="mb-5 flex flex-wrap items-center justify-between gap-3 border-b border-[#EFEFEF] pb-3.5">
            <div className="space-y-1">
              <nav
                aria-label="Breadcrumb"
                className="flex items-center gap-1.5 text-[12px] text-[#777777]"
              >
                <Link href="/" className="hover:text-[#141416]">
                  Home
                </Link>
                <span>/</span>
                <span>{config.parentBreadcrumb}</span>
                <span>/</span>
                <span className="font-medium text-[#141416]">
                  {initialQuery ? `Search: "${initialQuery}"` : config.title}
                </span>
              </nav>
              <p className="text-[12px] text-[#666666]">
                {filteredProducts.length} products found
              </p>
            </div>

            <div className="flex items-center gap-2.5">
              <button
                type="button"
                onClick={() => setMobileFiltersOpen(true)}
                className="lg:hidden inline-flex items-center gap-1.5 rounded-[2px] border border-[#D4D4D8] px-3 py-1.5 text-xs font-semibold text-[#141416]"
              >
                <SlidersHorizontal className="h-3.5 w-3.5" />
                <span>Filters</span>
              </button>

              <label className="inline-flex items-center gap-2 text-[12.5px] text-[#555555]">
                <span className="max-[400px]:sr-only">Sort by:</span>
                <select
                  value={sortBy}
                  onChange={(e) => setSortBy(e.target.value as SortMode)}
                  className="rounded-[2px] border border-[#D4D4D8] bg-white px-3 py-1.5 text-[12.5px] font-medium text-[#141416] focus:border-[#141416] focus:outline-none cursor-pointer"
                >
                  <option value="popular">Most Popular</option>
                  <option value="new">New Arrivals</option>
                  <option value="price-asc">Price: Low to High</option>
                  <option value="price-desc">Price: High to Low</option>
                  <option value="rating">Top Rated</option>
                  <option value="discount">Biggest Discount</option>
                </select>
              </label>
            </div>
          </div>

          {/* 3. Main 2-Column Layout: Left Sidebar Filters + Right 5-Col Product Grid */}
          <div className="grid grid-cols-1 lg:grid-cols-[215px_1fr] xl:grid-cols-[225px_1fr] gap-7 items-start">
            {/* Desktop Left Sidebar */}
            <aside className="hidden lg:block sticky top-[128px] max-h-[calc(100vh-144px)] overflow-y-auto pr-2">
              {filterSidebarContent}
            </aside>

            {/* Right Product Grid Area */}
            <div>
              {hasActiveFilters && (
                <div className="mb-4 flex flex-wrap items-center gap-2">
                  {[
                    ...selectedTypes.map((v) => ({
                      label: v,
                      onRemove: () =>
                        setSelectedTypes((p) => p.filter((x) => x !== v)),
                    })),
                    ...selectedGenders.map((v) => ({
                      label: v,
                      onRemove: () =>
                        setSelectedGenders((p) => p.filter((x) => x !== v)),
                    })),
                    ...selectedMaterials.map((v) => ({
                      label: v,
                      onRemove: () =>
                        setSelectedMaterials((p) => p.filter((x) => x !== v)),
                    })),
                    ...selectedColors.map((v) => ({
                      label: v,
                      onRemove: () =>
                        setSelectedColors((p) => p.filter((x) => x !== v)),
                    })),
                    ...selectedSizes.map((v) => ({
                      label: `Size: ${v}`,
                      onRemove: () =>
                        setSelectedSizes((p) => p.filter((x) => x !== v)),
                    })),
                    ...(appliedMin !== null || appliedMax !== null
                      ? [
                          {
                            label: `Price: $${appliedMin ?? 0}–$${appliedMax ?? "∞"}`,
                            onRemove: () => {
                              setAppliedMin(null);
                              setAppliedMax(null);
                              setMinPriceInput("");
                              setMaxPriceInput("");
                            },
                          },
                        ]
                      : []),
                  ].map((chip) => (
                    <button
                      key={chip.label}
                      type="button"
                      onClick={chip.onRemove}
                      className="inline-flex items-center gap-1 rounded-full bg-[#F4F4F6] px-3 py-1 text-[11px] font-medium text-[#222222] hover:bg-[#E8E8EC] cursor-pointer"
                    >
                      <span>{chip.label}</span>
                      <X className="h-3 w-3" />
                    </button>
                  ))}
                </div>
              )}

              {filteredProducts.length === 0 ? (
                <div className="rounded-lg border border-dashed border-[#D8D8E0] bg-[#FAFAFC] py-20 text-center">
                  <p className="text-base font-bold text-[#141416]">
                    No products match these filters
                  </p>
                  <p className="mt-1 text-sm text-[#666666]">
                    Try removing one or more filters to see more results.
                  </p>
                  <button
                    type="button"
                    onClick={clearAllFilters}
                    className="mt-4 rounded-[2px] bg-[#141416] px-5 py-2.5 text-xs font-semibold text-white cursor-pointer"
                  >
                    Clear All Filters
                  </button>
                </div>
              ) : (
                <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-x-4 gap-y-8">
                  {filteredProducts.map((product) => (
                    <ProductCard
                      key={product.id}
                      product={product}
                      currency={currency}
                      onQuickAdd={addToCart}
                    />
                  ))}
                </div>
              )}
            </div>
          </div>
        </Container>
      </main>

      {/* Mobile Filters Drawer */}
      {mobileFiltersOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Filters"
          className="fixed inset-0 z-50 flex lg:hidden"
        >
          <div
            className="absolute inset-0 bg-black/45"
            onClick={() => setMobileFiltersOpen(false)}
          />
          <div className="relative z-10 h-full w-72 max-w-[85vw] overflow-y-auto bg-white px-5 pb-5 shadow-2xl">
            <div className="sticky top-0 z-10 -mx-5 mb-1 flex justify-end bg-white px-3 py-2">
              <button
                type="button"
                onClick={() => setMobileFiltersOpen(false)}
                aria-label="Close filters"
                className="p-2"
              >
                <X className="h-5 w-5" />
              </button>
            </div>
            {filterSidebarContent}
          </div>
        </div>
      )}

      <Footer />
    </div>
  );
}
