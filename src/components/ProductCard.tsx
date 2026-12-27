"use client";

import Link from "next/link";
import Image from "next/image";
import { Star } from "lucide-react";
import { Product, CurrencyCode, formatPrice, productHref } from "@/data/catalog";

interface ProductCardProps {
  product: Product;
  currency: CurrencyCode;
  onQuickAdd: (product: Product, color: string, size: string) => void;
  showFlashProgress?: boolean;
}

export function ProductCard({
  product,
  currency,
  onQuickAdd,
  showFlashProgress = false,
}: ProductCardProps) {
  const defaultColor = product.swatches[0]?.name ?? "";
  const defaultSize = product.sizes[Math.min(1, product.sizes.length - 1)];

  return (
    <article className="group flex flex-col">
      {/* Clean Sharp-Corner Product Image */}
      <div className="relative aspect-[3/4] w-full overflow-hidden bg-[#F4F4F5]">
        <Link
          href={productHref(product)}
          className="relative block h-full w-full"
          aria-hidden="true"
          tabIndex={-1}
        >
          <Image
            src={product.image}
            alt={product.name}
            fill
            sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 20vw"
            className="object-cover object-center transition duration-500 ease-out group-hover:scale-[1.03]"
          />
        </Link>
      </div>

      {/* Title Row */}
      <Link
        href={productHref(product)}
        className="mt-2.5 truncate text-left text-[13.5px] sm:text-[14px] font-normal leading-snug text-[#222222] transition hover:text-[#D91F26]"
        title={product.name}
      >
        {product.name}
      </Link>

      {/* Price + Strikethrough + Outlined Cart-Plus Pill */}
      <div className="mt-1.5 flex items-center justify-between gap-2">
        <div className="flex min-w-0 flex-wrap items-baseline gap-x-1.5">
          <span className="text-[15px] sm:text-[16px] font-bold tracking-tight text-[#141416]">
            {formatPrice(product.price, currency)}
          </span>
          {product.originalPrice > product.price && (
            <span className="text-[12px] text-[#888888] line-through truncate">
              {formatPrice(product.originalPrice, currency)}
            </span>
          )}
        </div>

        <button
          type="button"
          onClick={() => onQuickAdd(product, defaultColor, defaultSize)}
          className="inline-flex h-[28px] pointer-coarse:h-9 shrink-0 items-center justify-center rounded-full border border-[#333333] bg-white px-3 text-[#222222] transition hover:bg-[#141416] hover:text-white cursor-pointer"
          aria-label={`Add ${product.name} to cart`}
          title="Add to cart"
        >
          <svg
            width="18"
            height="16"
            viewBox="0 0 24 22"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.9"
            strokeLinecap="round"
            strokeLinejoin="round"
            aria-hidden="true"
          >
            <path d="M2 2h3l2.2 10.5a2 2 0 0 0 2 1.6h8.7a2 2 0 0 0 2-1.6L21.5 5H6" />
            <circle cx="10" cy="18.5" r="1.4" fill="currentColor" stroke="none" />
            <circle cx="18" cy="18.5" r="1.4" fill="currentColor" stroke="none" />
            <path d="M13.5 7v4.5M11.25 9.25h4.5" strokeWidth="1.8" />
          </svg>
        </button>
      </div>

      {/* 5 Gold Stars + Rating */}
      {product.reviewCount > 0 && (
        <div className="mt-1.5 flex items-center gap-1.5">
          <div className="flex items-center gap-[1px]" aria-hidden="true">
            {[1, 2, 3, 4, 5].map((star) => (
              <Star
                key={star}
                className={`h-[13.5px] w-[13.5px] ${
                  star <= Math.round(product.rating)
                    ? "fill-[#F7B519] text-[#F7B519]"
                    : "fill-[#E5E5E5] text-[#E5E5E5]"
                }`}
              />
            ))}
          </div>
          <span className="text-[13px] font-normal text-[#777777] leading-none">
            {product.rating.toFixed(1)}
          </span>
        </div>
      )}

      {/* Optional Flash Deal Progress Bar */}
      {/* {showFlashProgress && product.claimedPercent && (
        <div className="mt-2.5">
          <div className="h-1 w-full overflow-hidden rounded-full bg-[#ECECF0]">
            <div
              className="h-full rounded-full bg-[#D91F26]"
              style={{ width: `${product.claimedPercent}%` }}
            />
          </div>
        </div>
      )} */}
    </article>
  );
}
