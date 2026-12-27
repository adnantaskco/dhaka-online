"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { ChevronRight, SlidersHorizontal, X } from "lucide-react";
import {
  CategoryCircleItem,
  CategoryPageConfig,
  PRODUCTS,
  Product,
  formatPrice,
  getCategoryConfig,
} from "@/data/catalog";
import { DEPARTMENTS } from "@/data/departments";
import {
  FacetKey,
  Filters,
  NO_FILTERS,
  countFilters,
  filterProducts,
  getFacets,
} from "@/lib/productFilters";
import { CategoryFilters } from "./CategoryFilters";
import { CircleRail } from "./CircleRail";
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

/** Fills whole rows of 2, 4 and 5 cards. */
const PAGE_SIZE = 20;

const discount = (p: Product) => (p.originalPrice - p.price) / p.originalPrice;
const isNew = (p: Product) => Number(p.tags.includes("new"));

const SORTS = {
  popular: {
    label: "Most Popular",
    compare: (a: Product, b: Product) => b.reviewCount - a.reviewCount,
  },
  new: {
    label: "New Arrivals",
    compare: (a: Product, b: Product) => isNew(b) - isNew(a),
  },
  "price-asc": {
    label: "Price: Low to High",
    compare: (a: Product, b: Product) => a.price - b.price,
  },
  "price-desc": {
    label: "Price: High to Low",
    compare: (a: Product, b: Product) => b.price - a.price,
  },
  rating: {
    label: "Top Rated",
    compare: (a: Product, b: Product) => b.rating - a.rating,
  },
  discount: {
    label: "Biggest Discount",
    compare: (a: Product, b: Product) => discount(b) - discount(a),
  },
};
type SortMode = keyof typeof SORTS;

function getBaseProducts(config: CategoryPageConfig, query: string) {
  const q = query.toLowerCase();
  return PRODUCTS.filter(
    (p) =>
      config.matcher(p) &&
      [p.name, p.categoryLabel, p.type, p.material, p.description].some(
        (text) => text.toLowerCase().includes(q)
      )
  );
}

/** One circle for every product type on the page, so none is left out. */
function getCircles(
  config: CategoryPageConfig,
  products: Product[]
): CategoryCircleItem[] {
  const types = [...new Set(products.map((p) => p.type))];
  const seen = new Set<string>();
  const configured = config.circles.filter(({ subFilter, targetSlug }) => {
    if (targetSlug) return true;
    if (!subFilter || seen.has(subFilter) || !types.includes(subFilter)) {
      return false;
    }
    seen.add(subFilter);
    return true;
  });
  // Pages made up of links to other categories need no types
  if (configured.length > 0 && seen.size === 0) return configured;

  const others = types
    .filter((type) => !seen.has(type))
    .map((type) => ({
      label: type,
      image: products.find((p) => p.type === type)!.image,
      subFilter: type,
    }));
  return [...configured, ...others];
}

function CircleTile({
  circle,
  selected = false,
}: {
  circle: CategoryCircleItem;
  selected?: boolean;
}) {
  return (
    <>
      <span
        className={`relative block h-[84px] w-[84px] overflow-hidden rounded-full bg-[#F4F4F5] transition duration-300 sm:h-[100px] sm:w-[100px] ${
          selected
            ? "ring-2 ring-[#D91F26] ring-offset-2"
            : "ring-1 ring-black/[0.07] group-hover:shadow-md"
        }`}
      >
        <Image
          src={circle.image}
          alt=""
          fill
          sizes="100px"
          className="object-cover transition duration-500 group-hover:scale-105"
        />
      </span>
      <span
        className={`mt-2.5 line-clamp-2 text-[12.5px] leading-tight sm:text-[13px] ${
          selected
            ? "font-semibold text-[#D91F26]"
            : "text-[#222222] group-hover:text-[#D91F26]"
        }`}
      >
        {circle.label}
      </span>
    </>
  );
}

export function CategoryListingClient({
  slug,
  initialSub,
  initialQuery,
}: CategoryListingClientProps) {
  const { currency, addToCart } = useShop();
  const config = getCategoryConfig(slug);
  const query = initialQuery?.trim() ?? "";

  const [filters, setFilters] = useState<Filters>(() => ({
    ...NO_FILTERS,
    selected: {
      ...NO_FILTERS.selected,
      type: initialSub ? [initialSub] : [],
    },
  }));
  const [sortBy, setSortBy] = useState<SortMode>("popular");
  const [visibleCount, setVisibleCount] = useState(PAGE_SIZE);
  const [mobileFiltersOpen, setMobileFiltersOpen] = useState(false);

  useEffect(() => {
    if (!mobileFiltersOpen) return;
    function onKeyDown(e: KeyboardEvent) {
      if (e.key === "Escape") setMobileFiltersOpen(false);
    }
    document.addEventListener("keydown", onKeyDown);
    return () => document.removeEventListener("keydown", onKeyDown);
  }, [mobileFiltersOpen]);

  const baseProducts = getBaseProducts(config, query);
  const facets = getFacets(baseProducts, filters);
  const results = filterProducts(baseProducts, filters).sort(
    SORTS[sortBy].compare
  );
  const visible = results.slice(0, visibleCount);
  const circles = query ? [] : getCircles(config, baseProducts);
  const filterCount = countFilters(filters);
  const title = query ? `Results for “${query}”` : config.title;
  const countLabel = `${results.length} ${
    results.length === 1 ? "product" : "products"
  }`;

  function changeFilters(next: Filters) {
    setFilters(next);
    setVisibleCount(PAGE_SIZE);
  }

  function setFacet(key: FacetKey, values: string[]) {
    changeFilters({
      ...filters,
      selected: { ...filters.selected, [key]: values },
    });
  }

  function toggle(key: FacetKey, value: string) {
    const current = filters.selected[key];
    setFacet(
      key,
      current.includes(value)
        ? current.filter((v) => v !== value)
        : [...current, value]
    );
  }

  const setPrice = (minPrice: number | null, maxPrice: number | null) =>
    changeFilters({ ...filters, minPrice, maxPrice });
  const clearFilters = () => changeFilters(NO_FILTERS);

  const { minPrice, maxPrice, selected } = filters;
  const chips = (Object.keys(selected) as FacetKey[]).flatMap((key) =>
    selected[key].map((value) => ({
      id: `${key}-${value}`,
      label: key === "size" ? `Size: ${value}` : value,
      remove: () => toggle(key, value),
    }))
  );
  if (minPrice !== null || maxPrice !== null) {
    const min = minPrice !== null && formatPrice(minPrice, currency);
    const max = maxPrice !== null && formatPrice(maxPrice, currency);
    chips.push({
      id: "price",
      label: min && max ? `${min} – ${max}` : min ? `From ${min}` : `Up to ${max}`,
      remove: () => setPrice(null, null),
    });
  }

  const filterPanel = (
    <CategoryFilters
      facets={facets}
      filters={filters}
      onToggle={toggle}
      onPriceChange={setPrice}
      onClear={clearFilters}
    />
  );
  const darkButton =
    "inline-flex items-center justify-center rounded-[2px] bg-[#141416] px-6 py-3 text-[13px] font-semibold text-white transition hover:bg-[#D91F26] cursor-pointer";
  const circleClass =
    "group flex w-[88px] shrink-0 snap-start flex-col items-center pt-1 text-center sm:w-[108px]";

  return (
    <div className="min-h-screen flex flex-col bg-white text-[#141416]">
      <Header activeSlug={slug} />

      <main className="flex-1 pt-5 pb-16">
        <Container>
          <nav
            aria-label="Breadcrumb"
            className="flex flex-wrap items-center gap-1.5 text-[12.5px] text-[#63636B]"
          >
            <Link href="/" className="hover:text-[#D91F26]">
              Home
            </Link>
            <ChevronRight className="h-3 w-3" aria-hidden="true" />
            <span>{query ? "Search" : config.parentBreadcrumb}</span>
            <ChevronRight className="h-3 w-3" aria-hidden="true" />
            <span aria-current="page" className="font-medium text-[#141416]">
              {query || config.title}
            </span>
          </nav>

          <h1 className="mt-2.5 break-words text-[24px] font-extrabold leading-tight tracking-[-0.02em] sm:text-[30px]">
            {title}
          </h1>
          {!query && (
            <p className="mt-1.5 max-w-2xl text-[13.5px] leading-relaxed text-[#63636B]">
              {config.description}
            </p>
          )}

          {circles.length > 1 && (
            <section aria-label="Browse by type" className="mt-5">
              <CircleRail
                arrowClassName="top-[54px]"
                railClassName="gap-3 px-1 pb-1 sm:gap-5"
              >
                {circles.map((circle) => {
                  const { subFilter, targetSlug, label } = circle;
                  if (targetSlug || !subFilter) {
                    return (
                      <Link
                        key={label}
                        href={`/category/${targetSlug}`}
                        className={circleClass}
                      >
                        <CircleTile circle={circle} />
                      </Link>
                    );
                  }
                  const isSelected = selected.type.includes(subFilter);
                  const isOnly = isSelected && selected.type.length === 1;
                  return (
                    <button
                      key={label}
                      type="button"
                      aria-pressed={isSelected}
                      onClick={() => setFacet("type", isOnly ? [] : [subFilter])}
                      className={`${circleClass} cursor-pointer`}
                    >
                      <CircleTile circle={circle} selected={isSelected} />
                    </button>
                  );
                })}
              </CircleRail>
            </section>
          )}

          {/* Count, filters on phones, and sorting. Sorting lines up with the
              products, clear of the cart tab on the right edge. */}
          <div className="mt-6 flex flex-wrap items-center gap-3 border-y border-[#EAEAEA] py-3 lg:gap-7">
            <p role="status" className="w-full text-[13.5px] font-semibold lg:w-[225px]">
              {countLabel}
            </p>
            <button
              type="button"
              onClick={() => setMobileFiltersOpen(true)}
              className="inline-flex h-10 flex-1 cursor-pointer items-center justify-center gap-2 rounded-[2px] border border-[#D4D4D8] px-3 text-[13px] font-semibold lg:hidden"
            >
              <SlidersHorizontal className="h-4 w-4" />
              Filters
              {filterCount > 0 && (
                <span className="flex h-5 min-w-5 items-center justify-center rounded-full bg-[#D91F26] px-1 text-[11px] font-bold text-white">
                  {filterCount}
                </span>
              )}
            </button>
            <label className="inline-flex min-w-0 items-center gap-2 text-[13px] text-[#63636B] max-lg:flex-1">
              <span className="whitespace-nowrap max-lg:sr-only">Sort by</span>
              <select
                value={sortBy}
                onChange={(e) => {
                  setSortBy(e.target.value as SortMode);
                  setVisibleCount(PAGE_SIZE);
                }}
                className="h-10 w-full min-w-0 cursor-pointer rounded-[2px] border border-[#D4D4D8] bg-white px-2.5 text-[13px] font-semibold text-[#141416] focus:border-[#141416] focus:outline-none"
              >
                {Object.entries(SORTS).map(([value, { label }]) => (
                  <option key={value} value={value}>
                    {label}
                  </option>
                ))}
              </select>
            </label>
          </div>

          <div
            className={`mt-6 grid items-start gap-7 ${
              baseProducts.length > 0 ? "lg:grid-cols-[225px_minmax(0,1fr)]" : ""
            }`}
          >
            {baseProducts.length > 0 && (
              <aside
                aria-label="Filters"
                className="sticky top-[128px] hidden max-h-[calc(100vh-144px)] overflow-y-auto pr-3 [scrollbar-width:thin] lg:block"
              >
                {filterPanel}
              </aside>
            )}

            <div className="min-w-0">
              {chips.length > 0 && (
                <div className="mb-5 flex flex-wrap items-center gap-2">
                  {chips.map((chip) => (
                    <button
                      key={chip.id}
                      type="button"
                      onClick={chip.remove}
                      aria-label={`Remove filter ${chip.label}`}
                      className="inline-flex cursor-pointer items-center gap-1.5 rounded-full bg-[#F4F4F6] px-3 py-1.5 pointer-coarse:py-2 text-[12px] font-medium text-[#222222] transition hover:bg-[#E8E8EC]"
                    >
                      {chip.label}
                      <X className="h-3 w-3" />
                    </button>
                  ))}
                  <button
                    type="button"
                    onClick={clearFilters}
                    className="cursor-pointer px-1.5 py-1.5 text-[12px] font-semibold text-[#D91F26] hover:underline"
                  >
                    Clear all
                  </button>
                </div>
              )}

              {results.length > 0 ? (
                <>
                  <div className="grid grid-cols-2 gap-x-4 gap-y-8 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5">
                    {visible.map((product) => (
                      <ProductCard
                        key={product.id}
                        product={product}
                        currency={currency}
                        onQuickAdd={addToCart}
                      />
                    ))}
                  </div>

                  {results.length > PAGE_SIZE && (
                    <div className="mt-12 flex flex-col items-center gap-4">
                      <p className="text-[13px] text-[#63636B]">
                        Showing {visible.length} of {results.length}
                      </p>
                      <div className="h-1 w-52 overflow-hidden rounded-full bg-[#ECECF0]">
                        <div
                          className="h-full rounded-full bg-[#141416] transition-all"
                          style={{
                            width: `${(visible.length / results.length) * 100}%`,
                          }}
                        />
                      </div>
                      {visible.length < results.length && (
                        <button
                          type="button"
                          onClick={() => setVisibleCount((c) => c + PAGE_SIZE)}
                          className={darkButton}
                        >
                          Load more
                        </button>
                      )}
                    </div>
                  )}
                </>
              ) : filterCount > 0 && baseProducts.length > 0 ? (
                <div className="bg-[#FAFAFC] px-5 py-20 text-center">
                  <p className="text-[17px] font-bold">
                    No products match these filters
                  </p>
                  <p className="mt-1.5 text-[13.5px] text-[#63636B]">
                    Remove a filter to see more products.
                  </p>
                  <button
                    type="button"
                    onClick={clearFilters}
                    className={`mt-5 ${darkButton}`}
                  >
                    Clear all filters
                  </button>
                </div>
              ) : (
                <div className="bg-[#FAFAFC] px-5 py-16 text-center">
                  <p className="text-[17px] font-bold">No products found</p>
                  <p className="mt-1.5 text-[13.5px] text-[#63636B]">
                    Check the spelling, or browse a department.
                  </p>
                  <div className="mx-auto mt-6 flex max-w-2xl flex-wrap justify-center gap-2">
                    {DEPARTMENTS.map(({ slug: id, label, icon: Icon }) => (
                      <Link
                        key={id}
                        href={`/category/${id}`}
                        className="inline-flex items-center gap-2 rounded-full border border-[#E0E0E4] bg-white px-4 py-2.5 text-[13px] font-medium transition hover:border-[#D91F26] hover:text-[#D91F26]"
                      >
                        <Icon className="h-4 w-4 stroke-[1.7]" />
                        {label}
                      </Link>
                    ))}
                  </div>
                </div>
              )}
            </div>
          </div>
        </Container>
      </main>

      {/* Phone and tablet filters */}
      {mobileFiltersOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Filters"
          className="fixed inset-0 z-50 flex justify-end lg:hidden"
        >
          <div
            className="absolute inset-0 bg-black/45"
            onClick={() => setMobileFiltersOpen(false)}
          />
          <div className="relative z-10 flex h-full w-[340px] max-w-[88vw] flex-col bg-white shadow-2xl">
            <div className="flex justify-end px-3 pt-2">
              <button
                type="button"
                autoFocus
                onClick={() => setMobileFiltersOpen(false)}
                aria-label="Close filters"
                className="cursor-pointer p-2"
              >
                <X className="h-5 w-5" />
              </button>
            </div>
            <div className="min-h-0 flex-1 overflow-y-auto overscroll-contain px-5 pb-5">
              {filterPanel}
            </div>
            <div className="border-t border-[#EAEAEA] p-4">
              <button
                type="button"
                onClick={() => setMobileFiltersOpen(false)}
                className={`w-full ${darkButton}`}
              >
                Show {countLabel}
              </button>
            </div>
          </div>
        </div>
      )}

      <Footer />
    </div>
  );
}
