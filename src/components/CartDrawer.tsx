"use client";

import { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import {
  X,
  Plus,
  Minus,
  Trash2,
  Truck,
  ShieldCheck,
  Tag,
  ShoppingBag,
} from "lucide-react";
import { CurrencyCode, formatPrice } from "@/data/catalog";
import {
  CartItem,
  FREE_SHIPPING_THRESHOLD,
  PROMO_CODE,
  SHIPPING_OPTIONS,
  ShippingTier,
  getCartTotals,
  isPromoCode,
} from "@/lib/pricing";

interface CartDrawerProps {
  open: boolean;
  onClose: () => void;
  items: CartItem[];
  currency: CurrencyCode;
  onUpdateQty: (key: string, delta: number) => void;
  onRemove: (key: string) => void;
  shippingTier: ShippingTier;
  onShippingTierChange: (tier: ShippingTier) => void;
  promoApplied: boolean;
  onPromoAppliedChange: (applied: boolean) => void;
}

export function CartDrawer({
  open,
  onClose,
  items,
  currency,
  onUpdateQty,
  onRemove,
  shippingTier,
  onShippingTierChange,
  promoApplied,
  onPromoAppliedChange,
}: CartDrawerProps) {
  const [promoInput, setPromoInput] = useState("");
  const [promoError, setPromoError] = useState("");

  if (!open) return null;

  const {
    subtotal,
    discount,
    afterDiscount,
    freeStandard: unlockedFreeStandard,
    standardCost,
    shipping: shippingCost,
    tax: estimatedTax,
    total,
  } = getCartTotals(items, shippingTier, promoApplied);
  const progressPct = Math.min(
    100,
    (afterDiscount / FREE_SHIPPING_THRESHOLD) * 100
  );
  const remainingForFree = Math.max(0, FREE_SHIPPING_THRESHOLD - afterDiscount);

  const handleApplyPromo = (e: React.FormEvent) => {
    e.preventDefault();
    if (isPromoCode(promoInput)) {
      onPromoAppliedChange(true);
      setPromoError("");
    } else {
      setPromoError(`Try demo code ${PROMO_CODE} for 15% off.`);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex justify-end">
      <div
        className="absolute inset-0 bg-black/45 backdrop-blur-[2px]"
        onClick={onClose}
      />

      <aside
        role="dialog"
        aria-modal="true"
        aria-label="Shopping Bag"
        className="relative z-10 flex h-full w-full max-w-md flex-col bg-white shadow-2xl [@media(max-height:560px)]:overflow-y-auto"
      >
        {/* Header */}
        <div className="flex shrink-0 items-center justify-between border-b border-[#E8E8EC] bg-white px-4 sm:px-6 py-4 [@media(max-height:560px)]:sticky [@media(max-height:560px)]:top-0 [@media(max-height:560px)]:z-10">
          <div className="flex items-center gap-2">
            <ShoppingBag className="h-5 w-5 text-[#141416]" />
            <h2 className="text-base font-bold text-[#141416]">
              Your Bag ({items.reduce((s, i) => s + i.quantity, 0)})
            </h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="rounded-full p-2 text-[#63636B] transition hover:bg-[#F5F5F7] hover:text-[#141416] cursor-pointer"
            aria-label="Close shopping bag"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        {items.length === 0 ? (
          <div className="flex flex-1 flex-col items-center justify-center p-8 text-center">
            <div className="flex h-14 w-14 items-center justify-center rounded-full bg-[#F5F5F7] text-[#63636B]">
              <ShoppingBag className="h-6 w-6" />
            </div>
            <h3 className="mt-4 text-base font-bold text-[#141416]">
              Your bag is empty
            </h3>
            <p className="mt-1.5 text-xs text-[#63636B] max-w-[240px]">
              Add dresses, lighting fixtures, or daily essentials to preview the
              transparent checkout flow.
            </p>
            <button
              type="button"
              onClick={onClose}
              className="mt-5 rounded-full bg-[#141416] px-6 py-2.5 text-xs font-semibold text-white transition hover:bg-[#E61938] cursor-pointer"
            >
              Browse Curated Edit
            </button>
          </div>
        ) : (
          <>
            {/* Free Shipping Progress */}
            <div className="border-b border-[#E8E8EC] bg-[#FAFAFC] px-4 sm:px-6 py-3">
              <div className="flex items-center justify-between text-xs font-medium">
                <span className="inline-flex items-center gap-1.5 text-[#141416]">
                  <Truck className="h-3.5 w-3.5 text-[#0F766E]" />
                  {unlockedFreeStandard ? (
                    <span className="text-[#0F766E] font-semibold">
                      Free Standard Shipping unlocked!
                    </span>
                  ) : (
                    <span>
                      Add{" "}
                      <strong>{formatPrice(remainingForFree, currency)}</strong>{" "}
                      for free shipping
                    </span>
                  )}
                </span>
                <span className="text-[#63636B]">
                  {Math.round(progressPct)}%
                </span>
              </div>
              <div className="mt-2 h-1.5 w-full overflow-hidden rounded-full bg-[#E8E8EC]">
                <div
                  className="h-full rounded-full bg-[#0F766E] transition-all duration-500"
                  style={{ width: `${progressPct}%` }}
                />
              </div>
            </div>

            {/* Line Items */}
            <div className="flex-1 overflow-y-auto px-4 sm:px-6 py-4 space-y-4 [@media(max-height:560px)]:flex-none [@media(max-height:560px)]:overflow-visible">
              {items.map((item) => (
                <div
                  key={item.key}
                  className="flex gap-3.5 border-b border-[#F0F0F3] pb-4 last:border-b-0"
                >
                  <div className="relative h-24 w-[76px] shrink-0 overflow-hidden rounded-xl bg-[#F4F4F6]">
                    <Image
                      src={item.product.image}
                      alt={item.product.name}
                      fill
                      sizes="76px"
                      className="object-cover"
                    />
                  </div>

                  <div className="flex flex-1 flex-col justify-between min-w-0">
                    <div>
                      <div className="flex items-start justify-between gap-2">
                        <h4 className="text-sm font-semibold text-[#141416] line-clamp-1">
                          {item.product.name}
                        </h4>
                        <button
                          type="button"
                          onClick={() => onRemove(item.key)}
                          className="-m-2 p-2 text-[#868690] hover:text-[#E61938] transition cursor-pointer"
                          aria-label={`Remove ${item.product.name}`}
                        >
                          <Trash2 className="h-3.5 w-3.5" />
                        </button>
                      </div>
                      <p className="mt-0.5 text-[11px] text-[#63636B]">
                        {[item.color, item.size].filter(Boolean).join(" · ")}
                      </p>
                      <p className="mt-0.5 text-[10px] font-medium text-[#0F766E]">
                        Arrives {item.product.deliveryWindow}
                      </p>
                    </div>

                    <div className="flex items-center justify-between pt-2">
                      <div className="inline-flex items-center rounded-full border border-[#E0E0E6] bg-white">
                        <button
                          type="button"
                          onClick={() => onUpdateQty(item.key, -1)}
                          className="p-1.5 pointer-coarse:p-2.5 text-[#55555E] hover:text-[#141416] cursor-pointer"
                          aria-label="Decrease quantity"
                        >
                          <Minus className="h-3 w-3" />
                        </button>
                        <span className="min-w-[24px] text-center text-xs font-bold text-[#141416]">
                          {item.quantity}
                        </span>
                        <button
                          type="button"
                          onClick={() => onUpdateQty(item.key, 1)}
                          className="p-1.5 pointer-coarse:p-2.5 text-[#55555E] hover:text-[#141416] cursor-pointer"
                          aria-label="Increase quantity"
                        >
                          <Plus className="h-3 w-3" />
                        </button>
                      </div>

                      <span className="text-sm font-bold text-[#141416]">
                        {formatPrice(
                          item.product.price * item.quantity,
                          currency
                        )}
                      </span>
                    </div>
                  </div>
                </div>
              ))}

              {/* Upfront Shipping Tier Selector */}
              <div className="rounded-2xl bg-[#F5F5F7] p-3.5 space-y-2">
                <p className="text-[11px] font-bold uppercase tracking-wider text-[#63636B]">
                  Delivery Speed (No Hidden Fees)
                </p>
                <div className="grid grid-cols-2 gap-2">
                  <button
                    type="button"
                    onClick={() => onShippingTierChange("standard")}
                    className={`rounded-xl border p-2.5 text-left text-xs transition cursor-pointer ${
                      shippingTier === "standard"
                        ? "border-[#141416] bg-white shadow-xs"
                        : "border-transparent hover:bg-white/60"
                    }`}
                  >
                    <p className="font-bold text-[#141416]">Standard</p>
                    <p className="text-[10px] text-[#63636B]">
                      {SHIPPING_OPTIONS.standard.window}
                    </p>
                    <p className="mt-1 font-semibold text-[#0F766E]">
                      {standardCost === 0
                        ? "Free"
                        : formatPrice(standardCost, currency)}
                    </p>
                  </button>
                  <button
                    type="button"
                    onClick={() => onShippingTierChange("express")}
                    className={`rounded-xl border p-2.5 text-left text-xs transition cursor-pointer ${
                      shippingTier === "express"
                        ? "border-[#141416] bg-white shadow-xs"
                        : "border-transparent hover:bg-white/60"
                    }`}
                  >
                    <p className="font-bold text-[#141416]">Express</p>
                    <p className="text-[10px] text-[#63636B]">
                      {SHIPPING_OPTIONS.express.window}
                    </p>
                    <p className="mt-1 font-semibold text-[#141416]">
                      {formatPrice(SHIPPING_OPTIONS.express.price, currency)}
                    </p>
                  </button>
                </div>
              </div>
            </div>

            {/* Footer Totals & Promo */}
            <div className="border-t border-[#E8E8EC] bg-white px-4 sm:px-6 py-4 space-y-3">
              <form onSubmit={handleApplyPromo} className="flex gap-2">
                <div className="flex flex-1 items-center rounded-full border border-[#E0E0E6] bg-[#FAFAFC] px-3">
                  <Tag className="h-3.5 w-3.5 text-[#868690]" />
                  <input
                    type="text"
                    value={promoInput}
                    onChange={(e) => setPromoInput(e.target.value)}
                    placeholder="Promo code (LIGHT15)"
                    className="w-full min-w-0 bg-transparent px-2 py-2 text-xs text-[#141416] focus:outline-none"
                  />
                </div>
                <button
                  type="submit"
                  className="rounded-full border border-[#141416] px-4 py-2 text-xs font-semibold text-[#141416] transition hover:bg-[#141416] hover:text-white cursor-pointer"
                >
                  Apply
                </button>
              </form>
              {promoError && (
                <p className="text-[11px] text-[#E61938]">{promoError}</p>
              )}
              {promoApplied && (
                <p className="text-[11px] font-semibold text-[#0F766E]">
                  Code LIGHT15 applied — saving 15%!
                </p>
              )}

              <div className="space-y-1.5 text-xs">
                <div className="flex justify-between text-[#63636B]">
                  <span>Subtotal</span>
                  <span>{formatPrice(subtotal, currency)}</span>
                </div>
                {promoApplied && (
                  <div className="flex justify-between text-[#0F766E] font-medium">
                    <span>Promo (LIGHT15)</span>
                    <span>-{formatPrice(discount, currency)}</span>
                  </div>
                )}
                <div className="flex justify-between text-[#63636B]">
                  <span>Shipping</span>
                  <span>
                    {shippingCost === 0
                      ? "Free"
                      : formatPrice(shippingCost, currency)}
                  </span>
                </div>
                <div className="flex justify-between text-[#63636B]">
                  <span>Estimated Duties & Tax</span>
                  <span>{formatPrice(estimatedTax, currency)}</span>
                </div>
                <div className="flex justify-between border-t border-[#E8E8EC] pt-2 text-sm font-extrabold text-[#141416]">
                  <span>Total (All-Inclusive)</span>
                  <span>{formatPrice(total, currency)}</span>
                </div>
              </div>

              <Link
                href="/checkout"
                onClick={onClose}
                className="block w-full rounded-full bg-[#141416] py-3.5 text-center text-sm font-bold text-white shadow-md transition hover:bg-[#E61938]"
              >
                Checkout
              </Link>

              <p className="flex items-center justify-center gap-1.5 text-[10px] text-[#868690]">
                <ShieldCheck className="h-3.5 w-3.5 text-[#0F766E]" />
                <span>Protected by 30-day Buyer Guarantee · Apple Pay / PayPal / Card</span>
              </p>
            </div>
          </>
        )}
      </aside>
    </div>
  );
}
