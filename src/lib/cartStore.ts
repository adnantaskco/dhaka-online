import { useSyncExternalStore } from "react";
import { CURRENCIES, CurrencyCode } from "@/data/catalog";
import { ShippingTier } from "./pricing";

/** A cart line as saved in the browser. Prices are looked up, never stored. */
export interface CartLine {
  productId: string;
  color: string;
  size: string;
  quantity: number;
}

interface CartState {
  lines: CartLine[];
  currency: CurrencyCode;
  shippingTier: ShippingTier;
  promoApplied: boolean;
}

const STORAGE_KEY = "shop-cart-v1";
const INITIAL: CartState = {
  lines: [],
  currency: "USD",
  shippingTier: "standard",
  promoApplied: false,
};

let state: CartState | null = null;
const listeners = new Set<() => void>();

function parse(raw: string | null): CartState {
  if (!raw) return INITIAL;
  try {
    const data = JSON.parse(raw) as Partial<CartState> | null;
    const lines = Array.isArray(data?.lines) ? data.lines : [];
    return {
      lines: lines.filter(
        (l) =>
          typeof l?.productId === "string" &&
          typeof l.color === "string" &&
          typeof l.size === "string" &&
          Number.isInteger(l.quantity) &&
          l.quantity > 0
      ),
      currency:
        data?.currency && Object.hasOwn(CURRENCIES, data.currency)
          ? data.currency
          : INITIAL.currency,
      shippingTier: data?.shippingTier === "express" ? "express" : "standard",
      promoApplied: data?.promoApplied === true,
    };
  } catch {
    return INITIAL;
  }
}

function getSnapshot(): CartState {
  if (!state) {
    try {
      state = parse(localStorage.getItem(STORAGE_KEY));
    } catch {
      state = INITIAL; // storage blocked: keep the cart in memory only
    }
  }
  return state;
}

function subscribe(listener: () => void) {
  // Keeps other open tabs in step
  function onStorage(e: StorageEvent) {
    if (e.key !== STORAGE_KEY && e.key !== null) return;
    state = parse(e.newValue);
    listener();
  }
  listeners.add(listener);
  window.addEventListener("storage", onStorage);
  return () => {
    listeners.delete(listener);
    window.removeEventListener("storage", onStorage);
  };
}

export function updateCart(change: (prev: CartState) => Partial<CartState>) {
  const prev = getSnapshot();
  state = { ...prev, ...change(prev) };
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  } catch {
    // storage blocked or full: the in-memory cart still works
  }
  listeners.forEach((l) => l());
}

export function useCartState() {
  return useSyncExternalStore(subscribe, getSnapshot, () => INITIAL);
}

const noopSubscribe = () => () => {};

/** False on the server and during hydration, before the saved cart is known. */
export function useCartReady() {
  return useSyncExternalStore(
    noopSubscribe,
    () => true,
    () => false
  );
}
