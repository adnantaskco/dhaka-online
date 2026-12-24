import { Product } from "@/data/catalog";

export interface CartItem {
  key: string;
  product: Product;
  color: string;
  size: string;
  quantity: number;
}

export type ShippingTier = "standard" | "express";

export const FREE_SHIPPING_THRESHOLD = 79;
export const PROMO_CODE = "LIGHT15";
const PROMO_RATE = 0.15;
const TAX_RATE = 0.05;

export const SHIPPING_OPTIONS: Record<
  ShippingTier,
  { label: string; price: number; window: string }
> = {
  standard: { label: "Standard", price: 4.99, window: "Dec 30 – Jan 4" },
  express: { label: "Express", price: 12.99, window: "Dec 28 – Dec 30" },
};

export function isPromoCode(code: string) {
  return code.trim().toUpperCase() === PROMO_CODE;
}

/** All amounts are in USD; format them with formatPrice. */
export function getCartTotals(
  items: CartItem[],
  shippingTier: ShippingTier,
  promoApplied: boolean
) {
  const subtotal = items.reduce(
    (sum, item) => sum + item.product.price * item.quantity,
    0
  );
  const discount = promoApplied ? subtotal * PROMO_RATE : 0;
  const afterDiscount = subtotal - discount;
  const freeStandard = afterDiscount >= FREE_SHIPPING_THRESHOLD;
  const standardCost = freeStandard ? 0 : SHIPPING_OPTIONS.standard.price;
  const shipping =
    items.length === 0
      ? 0
      : shippingTier === "express"
      ? SHIPPING_OPTIONS.express.price
      : standardCost;
  const tax = afterDiscount * TAX_RATE;

  return {
    subtotal,
    discount,
    afterDiscount,
    freeStandard,
    standardCost,
    shipping,
    tax,
    total: afterDiscount + shipping + tax,
  };
}
