"use client";

import { useState, useMemo } from "react";
import Image from "next/image";
import {
  X,
  Star,
  Truck,
  ShieldCheck,
  Ruler,
  Check,
  RotateCcw,
  Sparkles,
} from "lucide-react";
import { Product, CurrencyCode, formatPrice } from "@/data/catalog";

interface ProductModalProps {
  product: Product | null;
  currency: CurrencyCode;
  onClose: () => void;
  onAddToCart: (product: Product, color: string, size: string) => void;
}

export function ProductModal({
  product,
  currency,
  onClose,
  onAddToCart,
}: ProductModalProps) {
  const [selectedColorIdx, setSelectedColorIdx] = useState(0);
  const [selectedSize, setSelectedSize] = useState<string>("");
  const [showSizeFinder, setShowSizeFinder] = useState(false);
  const [heightCm, setHeightCm] = useState(166);
  const [weightKg, setWeightKg] = useState(60);
  const [fitPref, setFitPref] = useState<"fitted" | "regular" | "relaxed">(
    "regular"
  );
  const [addedFlash, setAddedFlash] = useState(false);

  const recommendedSize = useMemo(() => {
    if (!product) return "";
    const bmi = weightKg / ((heightCm / 100) * (heightCm / 100));
    const offset = fitPref === "fitted" ? -1.2 : fitPref === "relaxed" ? 1.5 : 0;
    const score = bmi + offset;

    if (product.sizes.includes("US 2")) {
      if (score < 19.5) return "US 2";
      if (score < 21.5) return "US 4";
      if (score < 23.5) return "US 6";
      if (score < 26) return "US 8";
      if (score < 28.5) return "US 10";
      if (score < 31.5) return "US 12";
      return "Custom";
    }

    if (score < 19.5) return product.sizes.includes("XS") ? "XS" : product.sizes[0];
    if (score < 22) return product.sizes.includes("S") ? "S" : product.sizes[0];
    if (score < 24.8) return product.sizes.includes("M") ? "M" : product.sizes[1] ?? product.sizes[0];
    if (score < 27.8) return product.sizes.includes("L") ? "L" : product.sizes[2] ?? product.sizes[0];
    if (score < 31) return product.sizes.includes("XL") ? "XL" : product.sizes[product.sizes.length - 1];
    return product.sizes.includes("XXL")
      ? "XXL"
      : product.sizes.includes("Custom")
      ? "Custom"
      : product.sizes[product.sizes.length - 1];
  }, [product, heightCm, weightKg, fitPref]);

  if (!product) return null;

  const activeSize =
    selectedSize && product.sizes.includes(selectedSize)
      ? selectedSize
      : product.sizes[Math.min(1, product.sizes.length - 1)];
  const activeColor =
    product.swatches[selectedColorIdx]?.name ?? product.swatches[0]?.name ?? "";
  const discountPct = Math.round(
    ((product.originalPrice - product.price) / product.originalPrice) * 100
  );

  const handleAdd = () => {
    onAddToCart(product, activeColor, activeSize);
    setAddedFlash(true);
    setTimeout(() => {
      setAddedFlash(false);
    }, 1400);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6">
      <div
        className="absolute inset-0 bg-black/50 backdrop-blur-[2px]"
        onClick={onClose}
      />

      <div
        role="dialog"
        aria-modal="true"
        aria-label={product.name}
        className="relative z-10 flex max-h-[92dvh] w-full max-w-4xl overflow-hidden rounded-3xl bg-white shadow-2xl"
      >
        <button
          type="button"
          onClick={onClose}
          className="absolute right-4 top-4 z-20 flex h-9 w-9 items-center justify-center rounded-full bg-white/90 text-[#141416] shadow-sm transition hover:bg-[#F5F5F7] cursor-pointer"
          aria-label="Close product preview"
        >
          <X className="h-4 w-4" />
        </button>

        {/* Below md the whole sheet scrolls; from md only the detail column does */}
        <div className="grid w-full grid-cols-1 overflow-y-auto md:grid-cols-12 md:overflow-hidden">
        {/* Left Image Column */}
        <div className="relative md:col-span-5 bg-[#F4F4F6] aspect-[4/3] md:aspect-auto md:min-h-[540px]">
          <Image
            src={product.image}
            alt={product.name}
            fill
            sizes="(max-width: 768px) 100vw, 40vw"
            className="object-cover"
          />
          {discountPct > 0 && (
            <span className="absolute left-4 top-4 rounded-full bg-[#E61938] px-3 py-1 text-xs font-bold text-white shadow-xs">
              Save {discountPct}%
            </span>
          )}
        </div>

        {/* Right Detail & Interactive Controls */}
        <div className="md:col-span-7 flex flex-col md:max-h-[92dvh] md:overflow-y-auto p-5 sm:p-7">
          <div className="flex items-center gap-2 text-xs font-medium text-[#63636B]">
            <span>{product.categoryLabel}</span>
            <span>·</span>
            <span className="inline-flex items-center gap-1 font-semibold text-[#141416]">
              <Star className="h-3.5 w-3.5 fill-[#F59E0B] text-[#F59E0B]" />
              {product.rating.toFixed(1)} ({product.reviewCount} reviews)
            </span>
          </div>

          <h2 className="mt-2 pr-8 text-2xl font-bold tracking-tight text-[#141416]">
            {product.name}
          </h2>

          <div className="mt-3 flex flex-wrap items-baseline gap-x-3 gap-y-1.5">
            <span className="text-2xl font-extrabold text-[#141416]">
              {formatPrice(product.price, currency)}
            </span>
            <span className="text-sm text-[#868690] line-through">
              {formatPrice(product.originalPrice, currency)}
            </span>
            {product.freeShippingEligible && (
              <span className="rounded-full bg-[#0F766E]/10 px-2.5 py-0.5 text-[11px] font-semibold text-[#0F766E]">
                Free shipping eligible
              </span>
            )}
          </div>

          <p className="mt-3 text-sm leading-relaxed text-[#55555E]">
            {product.description}
          </p>

          {/* Color Swatches */}
          {product.swatches.length > 0 && (
          <div className="mt-5">
            <div className="flex items-center justify-between text-xs">
              <span className="font-semibold text-[#141416]">
                Color: <span className="font-normal text-[#63636B]">{activeColor}</span>
              </span>
            </div>
            <div className="mt-2 flex items-center gap-2.5">
              {product.swatches.map((sw, idx) => (
                <button
                  key={sw.name}
                  type="button"
                  onClick={() => setSelectedColorIdx(idx)}
                  className={`h-7 w-7 rounded-full border transition cursor-pointer ${
                    selectedColorIdx === idx
                      ? "ring-2 ring-[#141416] ring-offset-2 border-[#141416]"
                      : "border-black/15 hover:scale-105"
                  }`}
                  style={{ backgroundColor: sw.hex }}
                  title={sw.name}
                  aria-label={`Choose color ${sw.name}`}
                />
              ))}
            </div>
          </div>
          )}

          {/* Size Selector + Interactive Find My Size */}
          <div className="mt-5">
            <div className="flex items-center justify-between gap-2">
              <span className="text-xs font-semibold text-[#141416]">
                {product.hasSizeFinder ? "Size" : "Variant"}:{" "}
                <span className="font-normal text-[#63636B]">{activeSize}</span>
              </span>

              {product.hasSizeFinder && (
                <button
                  type="button"
                  onClick={() => setShowSizeFinder((s) => !s)}
                  className="inline-flex items-center gap-1.5 rounded-full bg-[#0F766E]/10 px-3 py-1 text-[11px] font-semibold text-[#0F766E] transition hover:bg-[#0F766E]/15 cursor-pointer"
                >
                  <Ruler className="h-3.5 w-3.5" />
                  <span>{showSizeFinder ? "Hide Size Finder" : "Find My Size"}</span>
                </button>
              )}
            </div>

            <div className="mt-2.5 flex flex-wrap gap-2">
              {product.sizes.map((size) => (
                <button
                  key={size}
                  type="button"
                  onClick={() => setSelectedSize(size)}
                  className={`min-w-[52px] rounded-xl border px-3.5 py-2 text-xs font-semibold transition cursor-pointer ${
                    activeSize === size
                      ? "border-[#141416] bg-[#141416] text-white"
                      : "border-[#E0E0E6] bg-white text-[#141416] hover:border-[#141416]"
                  }`}
                >
                  {size}
                </button>
              ))}
            </div>

            {/* Interactive Fit Calculator */}
            {product.hasSizeFinder && showSizeFinder && (
              <div className="mt-3 rounded-2xl border border-[#0F766E]/25 bg-[#F2F9F8] p-4 space-y-3">
                <div className="flex items-center justify-between">
                  <span className="inline-flex items-center gap-1.5 text-xs font-bold text-[#0F766E]">
                    <Sparkles className="h-3.5 w-3.5" />
                    Smart Fit Recommendation
                  </span>
                  <span className="text-[11px] font-medium text-[#0F766E]/80">
                    {product.fitScore.percent}% buyers say {product.fitScore.label}
                  </span>
                </div>

                <div className="grid grid-cols-2 gap-3 text-xs">
                  <label className="space-y-1">
                    <span className="flex justify-between font-medium text-[#141416]">
                      Height <strong>{heightCm} cm</strong>
                    </span>
                    <input
                      type="range"
                      min={148}
                      max={198}
                      value={heightCm}
                      onChange={(e) => setHeightCm(Number(e.target.value))}
                      className="w-full accent-[#0F766E]"
                    />
                  </label>
                  <label className="space-y-1">
                    <span className="flex justify-between font-medium text-[#141416]">
                      Weight <strong>{weightKg} kg</strong>
                    </span>
                    <input
                      type="range"
                      min={42}
                      max={115}
                      value={weightKg}
                      onChange={(e) => setWeightKg(Number(e.target.value))}
                      className="w-full accent-[#0F766E]"
                    />
                  </label>
                </div>

                <div className="flex flex-wrap items-center justify-between gap-2 pt-1">
                  <div className="flex rounded-full bg-white p-0.5 border border-[#0F766E]/15">
                    {(["fitted", "regular", "relaxed"] as const).map((pref) => (
                      <button
                        key={pref}
                        type="button"
                        onClick={() => setFitPref(pref)}
                        className={`rounded-full px-2.5 py-1 text-[11px] font-semibold capitalize transition cursor-pointer ${
                          fitPref === pref
                            ? "bg-[#0F766E] text-white"
                            : "text-[#55555E]"
                        }`}
                      >
                        {pref}
                      </button>
                    ))}
                  </div>

                  <button
                    type="button"
                    onClick={() => setSelectedSize(recommendedSize)}
                    className="inline-flex items-center gap-1.5 rounded-full bg-[#141416] px-3.5 py-1.5 text-xs font-bold text-white transition hover:bg-[#0F766E] cursor-pointer"
                  >
                    Recommended: {recommendedSize} — Apply
                  </button>
                </div>
              </div>
            )}
          </div>

          {/* Transparent Shipping Box */}
          <div className="mt-5 rounded-2xl border border-[#E8E8EC] bg-[#FAFAFC] p-3.5 text-xs space-y-2">
            <div className="flex items-center justify-between">
              <span className="inline-flex items-center gap-2 font-semibold text-[#141416]">
                <Truck className="h-4 w-4 text-[#0F766E]" />
                Standard Delivery ({product.deliveryWindow})
              </span>
              <span className="font-semibold text-[#0F766E]">
                {product.price >= 79 ? "Free" : formatPrice(4.99, currency)}
              </span>
            </div>
            <div className="flex items-center justify-between text-[#63636B]">
              <span className="inline-flex items-center gap-2">
                <ShieldCheck className="h-4 w-4 text-[#63636B]" />
                Express Tracked ({product.expressWindow})
              </span>
              <span>{formatPrice(12.99, currency)}</span>
            </div>
            <div className="flex items-center gap-2 border-t border-[#E8E8EC] pt-2 text-[11px] text-[#63636B]">
              <RotateCcw className="h-3.5 w-3.5 text-[#0F766E]" />
              <span>
                Upfront taxes & duties shown in bag · Free 30-day size exchanges
              </span>
            </div>
          </div>

          {/* Primary Actions */}
          <div className="mt-5 flex items-center gap-3">
            <button
              type="button"
              onClick={handleAdd}
              className={`flex flex-1 items-center justify-center gap-2 rounded-full px-6 py-3.5 text-sm font-bold text-white shadow-md transition cursor-pointer ${
                addedFlash
                  ? "bg-[#0F766E]"
                  : "bg-[#141416] hover:bg-[#E61938]"
              }`}
            >
              {addedFlash ? (
                <>
                  <Check className="h-4 w-4" /> Added to Bag
                </>
              ) : (
                <>Add to Bag — {formatPrice(product.price, currency)}</>
              )}
            </button>
          </div>

          {/* Highlights & Sample Verified Review */}
          <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 gap-4 border-t border-[#E8E8EC] pt-5">
            <div>
              <h3 className="text-xs font-bold uppercase tracking-wider text-[#63636B]">
                Highlights
              </h3>
              <ul className="mt-2.5 space-y-1.5 text-xs text-[#32323A]">
                {product.highlights.map((h) => (
                  <li key={h} className="flex items-start gap-2">
                    <Check className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#0F766E]" />
                    <span>{h}</span>
                  </li>
                ))}
              </ul>
            </div>

            {product.reviews[0] && (
              <div className="rounded-xl bg-[#F5F5F7] p-3.5">
                <div className="flex items-center justify-between">
                  <span className="text-[11px] font-bold text-[#141416]">
                    {product.reviews[0].author}
                  </span>
                  <span className="rounded-full bg-white px-2 py-0.5 text-[10px] font-semibold text-[#0F766E]">
                    {product.reviews[0].fit}
                  </span>
                </div>
                <p className="mt-1.5 text-xs leading-relaxed text-[#55555E]">
                  &ldquo;{product.reviews[0].comment}&rdquo;
                </p>
                <p className="mt-2 text-[10px] text-[#868690]">
                  Purchased {product.reviews[0].purchasedSize} ·{" "}
                  {product.reviews[0].location}
                </p>
              </div>
            )}
          </div>
        </div>
        </div>
      </div>
    </div>
  );
}
