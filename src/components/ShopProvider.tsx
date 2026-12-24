"use client";

import {
  createContext,
  Suspense,
  useContext,
  useState,
  ReactNode,
} from "react";
import { Check } from "lucide-react";
import { CurrencyCode, PRODUCTS, Product } from "@/data/catalog";
import { CartLine, updateCart, useCartState } from "@/lib/cartStore";
import { CartItem, ShippingTier, getCartTotals } from "@/lib/pricing";
import { CartDrawer } from "./CartDrawer";
import { SidebarCart } from "./SidebarCart";

interface ShopContextValue {
  currency: CurrencyCode;
  setCurrency: (c: CurrencyCode) => void;
  searchQuery: string;
  setSearchQuery: (q: string) => void;
  cart: CartItem[];
  cartCount: number;
  addToCart: (
    product: Product,
    color: string,
    size: string,
    quantity?: number
  ) => void;
  clearCart: () => void;
  shippingTier: ShippingTier;
  setShippingTier: (tier: ShippingTier) => void;
  promoApplied: boolean;
  setPromoApplied: (applied: boolean) => void;
  openCart: () => void;
  showToast: (message: string) => void;
}

const ShopContext = createContext<ShopContextValue | null>(null);

function lineKey(line: Omit<CartLine, "quantity">) {
  return `${line.productId}-${line.color}-${line.size}`;
}

export function ShopProvider({ children }: { children: ReactNode }) {
  const { lines, currency, shippingTier, promoApplied } = useCartState();
  const [searchQuery, setSearchQuery] = useState("");
  const [cartOpen, setCartOpen] = useState(false);
  const [toast, setToast] = useState<string | null>(null);

  const cart: CartItem[] = lines.flatMap((line) => {
    const product = PRODUCTS.find((p) => p.id === line.productId);
    return product
      ? [
          {
            key: lineKey(line),
            product,
            color: line.color,
            size: line.size,
            quantity: line.quantity,
          },
        ]
      : [];
  });

  function showToast(msg: string) {
    setToast(msg);
    setTimeout(() => {
      setToast((curr) => (curr === msg ? null : curr));
    }, 2200);
  }

  function addToCart(
    product: Product,
    color: string,
    size: string,
    quantity = 1
  ) {
    const line = { productId: product.id, color, size };
    const key = lineKey(line);
    updateCart(({ lines }) => ({
      lines: lines.some((l) => lineKey(l) === key)
        ? lines.map((l) =>
            lineKey(l) === key ? { ...l, quantity: l.quantity + quantity } : l
          )
        : [...lines, { ...line, quantity }],
    }));
    showToast(`Added ${product.name} to cart`);
  }

  function updateQty(key: string, delta: number) {
    updateCart(({ lines }) => ({
      lines: lines
        .map((l) =>
          lineKey(l) === key ? { ...l, quantity: l.quantity + delta } : l
        )
        .filter((l) => l.quantity > 0),
    }));
  }

  function removeFromCart(key: string) {
    updateCart(({ lines }) => ({
      lines: lines.filter((l) => lineKey(l) !== key),
    }));
  }

  function setShippingTier(tier: ShippingTier) {
    updateCart(() => ({ shippingTier: tier }));
  }

  function setPromoApplied(applied: boolean) {
    updateCart(() => ({ promoApplied: applied }));
  }

  const cartCount = cart.reduce((sum, item) => sum + item.quantity, 0);

  return (
    <ShopContext.Provider
      value={{
        currency,
        setCurrency: (code) => updateCart(() => ({ currency: code })),
        searchQuery,
        setSearchQuery,
        cart,
        cartCount,
        addToCart,
        clearCart: () =>
          updateCart(() => ({
            lines: [],
            promoApplied: false,
            shippingTier: "standard",
          })),
        shippingTier,
        setShippingTier,
        promoApplied,
        setPromoApplied,
        openCart: () => setCartOpen(true),
        showToast,
      }}
    >
      {children}

      {/* It reads the pathname, which isn't known while prerendering unknown slugs */}
      <Suspense fallback={null}>
        <SidebarCart
          count={cartCount}
          subtotal={getCartTotals(cart, shippingTier, promoApplied).subtotal}
          currency={currency}
          onOpen={() => setCartOpen(true)}
        />
      </Suspense>

      <CartDrawer
        open={cartOpen}
        onClose={() => setCartOpen(false)}
        items={cart}
        currency={currency}
        onUpdateQty={updateQty}
        onRemove={removeFromCart}
        shippingTier={shippingTier}
        onShippingTierChange={setShippingTier}
        promoApplied={promoApplied}
        onPromoAppliedChange={setPromoApplied}
      />

      {/* The open cart already shows the change, and a toast would cover Checkout */}
      {toast && !cartOpen && (
        <div className="fixed bottom-5 right-4 sm:right-5 z-50 flex max-w-[calc(100vw-2rem)] items-center gap-2 rounded-full bg-[#141416] px-4 py-2.5 text-xs font-semibold text-white shadow-xl">
          <Check className="h-3.5 w-3.5 shrink-0 text-[#34D399]" />
          <span className="truncate">{toast}</span>
        </div>
      )}
    </ShopContext.Provider>
  );
}

export function useShop() {
  const ctx = useContext(ShopContext);
  if (!ctx) throw new Error("useShop must be used within ShopProvider");
  return ctx;
}
