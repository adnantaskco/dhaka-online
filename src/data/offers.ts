import { PRODUCTS, Product, mixByCategory } from "./catalog";

export interface Offer {
  title: string;
  /** Small text above the title. */
  eyebrow: string;
  headline: string;
  description: string;
  products: Product[];
  /** Pictures on the banner; keep them to products that are in the offer. */
  bannerProducts: Product[];
  /** Colours of the banner. */
  theme: "blue" | "navy";
  /** Shows the countdown and the "claimed" bars on the cards. */
  isFlash: boolean;
}

function biggestDiscount(products: Product[]) {
  return Math.floor(
    Math.max(...products.map((p) => (1 - p.price / p.originalPrice) * 100))
  );
}

const pick = (products: Product[], ids: string[]) =>
  ids.flatMap((id) => products.find((p) => p.id === id) ?? []);

const flashProducts = mixByCategory(PRODUCTS.filter((p) => p.isFlashSale));
const halfPriceProducts = mixByCategory(
  PRODUCTS.filter((p) => p.price <= p.originalPrice / 2)
);

export const FLASH_SALE: Offer = {
  title: "Flash Sale",
  eyebrow: "Today's deals",
  headline: `Up to ${biggestDiscount(flashProducts)}% off`,
  description: "Fashion, home, beauty and electronics at flash prices.",
  products: flashProducts,
  bannerProducts: pick(flashProducts, [
    "crimson-wireless-headphones",
    "burgundy-crossbody",
    "gloss-nail-lacquer-set",
  ]),
  theme: "blue",
  isFlash: true,
};

export const SPECIAL_OFFERS: Offer = {
  title: "Special Offers",
  eyebrow: "Half price or less",
  headline: `50% to ${biggestDiscount(halfPriceProducts)}% off`,
  description: "Every product here is at least half off its regular price.",
  products: halfPriceProducts,
  bannerProducts: pick(halfPriceProducts, [
    "camel-wool-overcoat",
    "ivory-satin-heels",
    "cream-sculpt-bag",
  ]),
  theme: "navy",
  isFlash: false,
};
