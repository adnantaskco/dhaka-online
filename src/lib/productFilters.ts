import type { Product } from "@/data/catalog";

export type FacetKey = "type" | "gender" | "material" | "color" | "size";

export interface Filters {
  selected: Record<FacetKey, string[]>;
  /** Price limits in USD, like the product prices. */
  minPrice: number | null;
  maxPrice: number | null;
}

export interface FacetOption {
  value: string;
  /** Products left if this were chosen along with the other filters. */
  count: number;
}

export interface Facet {
  key: FacetKey;
  title: string;
  options: FacetOption[];
}

export const NO_FILTERS: Filters = {
  selected: { type: [], gender: [], material: [], color: [], size: [] },
  minPrice: null,
  maxPrice: null,
};

const FACETS: {
  key: FacetKey;
  title: string;
  values: (product: Product) => string[];
}[] = [
  { key: "type", title: "Type", values: (p) => [p.type] },
  { key: "gender", title: "For", values: (p) => [p.gender] },
  {
    key: "color",
    title: "Color",
    values: (p) => p.swatches.map((s) => s.name),
  },
  { key: "size", title: "Size", values: (p) => p.sizes },
  {
    key: "material",
    title: "Material",
    values: (p) => (p.material ? [p.material] : []),
  },
];

/** Prices converted from taka are not exact, so allow for rounding. */
const PRICE_TOLERANCE = 0.005;

/**
 * Some links use a word that isn't a product type, e.g. ?sub=Storage. Those
 * search the name and tags instead.
 */
function matchesLooseType(product: Product, value: string) {
  const text = value.toLowerCase();
  return product.name.toLowerCase().includes(text) || product.tags.includes(text);
}

export function filterProducts(
  products: Product[],
  { selected, minPrice, maxPrice }: Filters,
  ignore?: FacetKey
): Product[] {
  const types = new Set(products.map((p) => p.type));
  return products.filter((p) => {
    if (minPrice !== null && p.price < minPrice - PRICE_TOLERANCE) return false;
    if (maxPrice !== null && p.price > maxPrice + PRICE_TOLERANCE) return false;
    return FACETS.every(({ key, values }) => {
      if (key === ignore || selected[key].length === 0) return true;
      const own = values(p);
      return selected[key].some(
        (value) =>
          own.includes(value) ||
          (key === "type" && !types.has(value) && matchesLooseType(p, value))
      );
    });
  });
}

/** The filters worth showing: those with at least two options to choose from. */
export function getFacets(products: Product[], filters: Filters): Facet[] {
  return FACETS.map(({ key, title, values }) => {
    const others = filterProducts(products, filters, key);
    const all = [...new Set(products.flatMap(values))];
    return {
      key,
      title,
      options: all.map((value) => ({
        value,
        count: others.filter((p) => values(p).includes(value)).length,
      })),
    };
  }).filter((facet) => facet.options.length > 1);
}

export function countFilters({ selected, minPrice, maxPrice }: Filters) {
  const chosen = Object.values(selected).flat().length;
  return chosen + (minPrice !== null || maxPrice !== null ? 1 : 0);
}
