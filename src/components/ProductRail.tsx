"use client";

import { Product } from "@/data/catalog";
import { ProductCard } from "./ProductCard";
import { Rail, RailProps } from "./Rail";
import { useShop } from "./ShopProvider";

interface ProductRailProps extends Omit<RailProps, "children"> {
  products: Product[];
  /** Sets how many cards fit on screen. */
  cardClassName: string;
  showFlashProgress?: boolean;
}

/** A sideways-scrolling row of product cards. */
export function ProductRail({
  products,
  cardClassName,
  showFlashProgress = false,
  ...rail
}: ProductRailProps) {
  const { currency, addToCart } = useShop();

  return (
    <Rail {...rail}>
      {products.map((product) => (
        <div key={product.id} className={`shrink-0 snap-start ${cardClassName}`}>
          <ProductCard
            product={product}
            currency={currency}
            onQuickAdd={addToCart}
            showFlashProgress={showFlashProgress}
          />
        </div>
      ))}
    </Rail>
  );
}
