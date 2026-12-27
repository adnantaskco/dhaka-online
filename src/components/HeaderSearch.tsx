"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { useRouter } from "next/navigation";
import { Search, X } from "lucide-react";
import { PRODUCTS, formatPrice, productHref } from "@/data/catalog";
import { useShop } from "./ShopProvider";

/** Search box with matching products below it. */
export function HeaderSearch({ className = "" }: { className?: string }) {
  const router = useRouter();
  const { currency, searchQuery, setSearchQuery } = useShop();
  const [searchFocused, setSearchFocused] = useState(false);
  const searchRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    function handleOutside(e: MouseEvent) {
      if (!searchRef.current?.contains(e.target as Node)) {
        setSearchFocused(false);
      }
    }
    document.addEventListener("mousedown", handleOutside);
    return () => document.removeEventListener("mousedown", handleOutside);
  }, []);

  const searchResults = searchQuery.trim()
    ? PRODUCTS.filter(
        (p) =>
          p.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
          p.categoryLabel.toLowerCase().includes(searchQuery.toLowerCase()) ||
          p.type.toLowerCase().includes(searchQuery.toLowerCase()) ||
          p.description.toLowerCase().includes(searchQuery.toLowerCase())
      ).slice(0, 5)
    : [];

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSearchFocused(false);
    const q = searchQuery.trim();
    router.push(q ? `/category/all?q=${encodeURIComponent(q)}` : "/category/all");
  };

  return (
    <div ref={searchRef} className={`relative ${className}`}>
      <form
        onSubmit={handleSearchSubmit}
        className="flex h-[42px] w-full items-stretch overflow-hidden rounded-[4px] border-[1.5px] border-[#141416] bg-white"
      >
        <input
          type="text"
          enterKeyHint="search"
          aria-label="Search products"
          value={searchQuery}
          onFocus={() => setSearchFocused(true)}
          onChange={(e) => setSearchQuery(e.target.value)}
          placeholder="Phones, fashion, beauty…"
          className="flex-1 min-w-0 bg-transparent px-3.5 text-[16px] md:text-[13.5px] text-[#141416] placeholder:text-[14px] md:placeholder:text-[13.5px] placeholder:text-[#63636B] focus:outline-none"
        />
        {searchQuery && (
          <button
            type="button"
            onClick={() => setSearchQuery("")}
            className="px-2 text-[#888888] hover:text-[#141416] cursor-pointer"
            aria-label="Clear search"
          >
            <X className="h-3.5 w-3.5" />
          </button>
        )}
        <button
          type="submit"
          className="flex w-[48px] shrink-0 items-center justify-center bg-[#141416] text-white transition hover:bg-[#D91F26] cursor-pointer"
          aria-label="Search"
        >
          <Search className="h-[19px] w-[19px] stroke-[2]" />
        </button>
      </form>

      {searchFocused && searchQuery.trim().length > 0 && (
        <div className="absolute left-0 right-0 mt-1 rounded-[2px] border border-[#E0E0E4] bg-white p-2 shadow-xl z-50">
          {searchResults.length > 0 ? (
            <div className="space-y-1">
              <div className="flex items-center justify-between px-2.5 py-1">
                <p className="text-[10px] font-bold uppercase tracking-wider text-[#63636B]">
                  Matching Products
                </p>
                <button
                  type="button"
                  onClick={handleSearchSubmit}
                  className="text-[11px] font-semibold text-[#D91F26] hover:underline cursor-pointer"
                >
                  View all results
                </button>
              </div>
              {searchResults.map((p) => (
                <Link
                  key={p.id}
                  href={productHref(p)}
                  onClick={() => setSearchFocused(false)}
                  className="flex w-full items-center gap-3 p-2 text-left transition hover:bg-[#F5F5F7] cursor-pointer"
                >
                  <div className="relative h-12 w-10 shrink-0 overflow-hidden bg-[#F5F5F7]">
                    <Image
                      src={p.image}
                      alt={p.name}
                      fill
                      sizes="40px"
                      className="object-cover"
                    />
                  </div>
                  <div className="min-w-0 flex-1">
                    <p className="truncate text-[13px] font-medium text-[#141416]">
                      {p.name}
                    </p>
                    <p className="text-[11px] text-[#63636B]">
                      {p.categoryLabel} · {p.type}
                    </p>
                  </div>
                  <span className="text-[13px] font-bold text-[#141416] shrink-0">
                    {formatPrice(p.price, currency)}
                  </span>
                </Link>
              ))}
            </div>
          ) : (
            <p className="px-4 py-5 text-center text-xs text-[#63636B]">
              No items found for &ldquo;{searchQuery}&rdquo;. Try
              &ldquo;phone&rdquo;, &ldquo;dress&rdquo;, or &ldquo;lamp&rdquo;.
            </p>
          )}
        </div>
      )}
    </div>
  );
}
