"use client";

import { usePathname } from "next/navigation";
import { ShoppingBag } from "lucide-react";
import { CurrencyCode, formatPrice } from "@/data/catalog";

interface SidebarCartProps {
  count: number;
  subtotal: number;
  currency: CurrencyCode;
  onOpen: () => void;
}

/** Tab fixed to the right edge that opens the cart drawer. */
export function SidebarCart({
  count,
  subtotal,
  currency,
  onOpen,
}: SidebarCartProps) {
  // Checkout already lists the cart
  if (usePathname() === "/checkout") return null;

  const items = `${count} ${count === 1 ? "item" : "items"}`;
  const price = formatPrice(subtotal, currency);

  return (
    <button
      type="button"
      onClick={onOpen}
      aria-label={`Open cart sidebar, ${items}, ${price}`}
      // Phones have little room, so the tab waits there until the cart has something
      className={`fixed right-0 top-1/2 z-30 w-[68px] -translate-y-1/2 cursor-pointer flex-col overflow-hidden rounded-l-lg text-center text-white shadow-lg transition hover:brightness-110 lg:w-20 ${
        count === 0 ? "hidden lg:flex" : "flex"
      }`}
    >
      <span className="flex flex-col items-center gap-1 bg-[#141416] px-1 py-2 text-[11px] font-semibold lg:py-2.5 lg:text-xs">
        <ShoppingBag className="h-4 w-4 lg:h-5 lg:w-5" />
        {items}
      </span>
      <span className="bg-[#D91F26] px-1 py-1.5 text-[11px] font-bold lg:text-xs">
        {price}
      </span>
    </button>
  );
}
