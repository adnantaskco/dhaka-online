"use client";

import { FormEvent, ReactNode, useState } from "react";
import { ChevronDown } from "lucide-react";
import { CURRENCIES } from "@/data/catalog";
import {
  Facet,
  FacetKey,
  FacetOption,
  Filters,
  countFilters,
} from "@/lib/productFilters";
import { useShop } from "./ShopProvider";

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

/** Longer lists start folded, with a button for the rest. */
const MAX_OPTIONS = 8;

function Group({ title, children }: { title: string; children: ReactNode }) {
  return (
    <details open className="group/facet border-b border-[#EAEAEA] py-4">
      <summary className="flex cursor-pointer list-none items-center justify-between text-[13.5px] font-bold text-[#141416] [&::-webkit-details-marker]:hidden">
        {title}
        <ChevronDown className="h-4 w-4 text-[#63636B] transition-transform group-open/facet:rotate-180 motion-reduce:transition-none" />
      </summary>
      <div className="pt-3">{children}</div>
    </details>
  );
}

function CheckboxList({
  facetKey,
  options,
  selected,
  onToggle,
}: {
  facetKey: FacetKey;
  options: FacetOption[];
  selected: string[];
  onToggle: (value: string) => void;
}) {
  const [showAll, setShowAll] = useState(false);
  // A chosen option stays in view even when the list is folded
  const visible = options.filter(
    (o, i) => showAll || i < MAX_OPTIONS || selected.includes(o.value)
  );

  return (
    <>
      <ul className="space-y-0.5">
        {visible.map(({ value, count }) => {
          const checked = selected.includes(value);
          return (
            <li key={value}>
              <label
                className={`flex items-center gap-2.5 py-1 pointer-coarse:py-2 ${
                  count === 0 && !checked
                    ? "text-[#A1A1AA]"
                    : "cursor-pointer hover:text-[#D91F26]"
                }`}
              >
                <input
                  type="checkbox"
                  checked={checked}
                  disabled={count === 0 && !checked}
                  onChange={() => onToggle(value)}
                  className="h-4 w-4 shrink-0 accent-[#D91F26]"
                />
                {facetKey === "color" && (
                  <span
                    className="h-3.5 w-3.5 shrink-0 rounded-full border border-black/15"
                    style={{ backgroundColor: COLOR_HEX_MAP[value] ?? "#CCCCCC" }}
                  />
                )}
                <span className="min-w-0 flex-1">{value}</span>
                <span className="text-[12px] text-[#71717A]">{count}</span>
              </label>
            </li>
          );
        })}
      </ul>
      {options.length > MAX_OPTIONS && (
        <button
          type="button"
          onClick={() => setShowAll((v) => !v)}
          className="mt-2 cursor-pointer py-1 text-[12px] font-semibold text-[#D91F26] hover:underline"
        >
          {showAll ? "Show less" : `Show all ${options.length}`}
        </button>
      )}
    </>
  );
}

interface CategoryFiltersProps {
  facets: Facet[];
  filters: Filters;
  onToggle: (key: FacetKey, value: string) => void;
  onPriceChange: (min: number | null, max: number | null) => void;
  onClear: () => void;
}

export function CategoryFilters({
  facets,
  filters,
  onToggle,
  onPriceChange,
  onClear,
}: CategoryFiltersProps) {
  const { currency } = useShop();
  const { symbol, rate } = CURRENCIES[currency];
  const { minPrice, maxPrice, selected } = filters;

  function applyPrice(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const data = new FormData(e.currentTarget);
    const [min, max] = ["min", "max"].map((name) => {
      const text = String(data.get(name)).trim();
      return text === "" ? null : Number(text) / rate;
    });
    // "50 to 10" clearly means 10 to 50
    if (min !== null && max !== null && min > max) onPriceChange(max, min);
    else onPriceChange(min, max);
  }

  const toLocal = (usd: number | null) =>
    usd === null ? "" : String(Math.round(usd * rate * 100) / 100);
  const priceInputClass =
    "w-full min-w-0 rounded-[2px] border border-[#D4D4D8] px-2 py-2 text-[12.5px] focus:border-[#141416] focus:outline-none";

  const price = (
    <Group key="price" title={`Price (${symbol})`}>
      <form
        // Shows the limits again in the new currency, and empties when cleared
        key={`${currency} ${minPrice} ${maxPrice}`}
        onSubmit={applyPrice}
        className="flex items-center gap-1.5"
      >
        <input
          type="number"
          name="min"
          min={0}
          step="any"
          defaultValue={toLocal(minPrice)}
          placeholder="Min"
          aria-label={`Lowest price in ${currency}`}
          className={priceInputClass}
        />
        <span className="text-[#71717A]">–</span>
        <input
          type="number"
          name="max"
          min={0}
          step="any"
          defaultValue={toLocal(maxPrice)}
          placeholder="Max"
          aria-label={`Highest price in ${currency}`}
          className={priceInputClass}
        />
        <button
          type="submit"
          className="shrink-0 cursor-pointer rounded-[2px] bg-[#141416] px-3 py-2 text-[12.5px] font-semibold text-white transition hover:bg-[#D91F26]"
        >
          Go
        </button>
      </form>
    </Group>
  );

  const [first, ...rest] = facets.map(({ key, title, options }) => (
    <Group key={key} title={title}>
      {key === "size" ? (
        <div className="flex flex-wrap gap-1.5">
          {options.map(({ value, count }) => {
            const active = selected.size.includes(value);
            return (
              <button
                key={value}
                type="button"
                aria-pressed={active}
                disabled={count === 0 && !active}
                onClick={() => onToggle("size", value)}
                className={`rounded-[2px] border px-2.5 py-1.5 pointer-coarse:px-3 pointer-coarse:py-2 text-[12px] font-medium transition enabled:cursor-pointer disabled:text-[#A1A1AA] ${
                  active
                    ? "border-[#141416] bg-[#141416] text-white"
                    : "border-[#DCDCE0] bg-white text-[#333333] enabled:hover:border-[#141416]"
                }`}
              >
                {value}
              </button>
            );
          })}
        </div>
      ) : (
        <CheckboxList
          facetKey={key}
          options={options}
          selected={selected[key]}
          onToggle={(value) => onToggle(key, value)}
        />
      )}
    </Group>
  ));

  return (
    <div className="text-[13px] text-[#333333]">
      <div className="flex items-center justify-between border-b border-[#EAEAEA] pb-3">
        <h2 className="text-[15px] font-bold text-[#141416]">Filters</h2>
        {countFilters(filters) > 0 && (
          <button
            type="button"
            onClick={onClear}
            className="cursor-pointer text-[12px] font-semibold text-[#D91F26] hover:underline"
          >
            Clear all
          </button>
        )}
      </div>
      {first}
      {price}
      {rest}
    </div>
  );
}
