import type { Product } from "./catalog";

type Row = [
  id: string,
  name: string,
  category: Product["category"],
  type: string,
  gender: Product["gender"],
  /** Selling price in taka. */
  taka: number,
  /** Discount in percent; 0 when there is none. */
  off: number,
  /** 0 when there are no reviews. */
  rating: number,
  reviewCount: number
];

const LABELS: Record<Product["category"], string> = {
  wedding: "Wedding & Events",
  women: "Women",
  men: "Men",
  lighting: "Home & Living",
  accessories: "Shoes & Accessories",
  cosmetics: "Cosmetics",
  electronics: "Electronics",
  sports: "Sports & Outdoors",
};

const ROWS: Row[] = [
  ["cetaphil-moisturizing-cream", "Cetaphil Moisturizing Cream 50g", "cosmetics", "Skincare", "Unisex", 1135, 43, 0, 0],
  ["black-double-layer-jacket", "Black Jacket for Men 2026", "men", "Outerwear", "Men's", 999, 60, 4, 4],
  ["cow-lunch-spice-box", "Cow Shape Lunch & Spice Box", "lighting", "Kitchen & Dining", "Home", 114, 77, 5, 1],
  ["styrian-lifestyle-bra", "Styrian Fashion Lifestyle Bra", "women", "Innerwear", "Women's", 351, 40, 4, 9],
  ["foldable-eyebrow-razor-set", "Foldable Eyebrow Razor Set, 3 Pcs", "cosmetics", "Brushes & Tools", "Women's", 73, 39, 5, 325],
  ["adjustable-hand-grip-60kg", "Adjustable Hand Grip 5-60Kg", "sports", "Hand Grips", "Unisex", 137, 76, 5, 12],
  ["kisonli-u2500bt-speaker", "Kisonli U2500BT 2.1 Bluetooth Speaker", "electronics", "Speakers", "Unisex", 1237, 31, 5, 25],
  ["ac-net-cotton-bra", "AC Net Soft Cotton Bra", "women", "Innerwear", "Women's", 65, 79, 4.5, 59],
  ["digital-hanging-scale-black", "Digital Portable Weight Scale 50 Kg, Black", "lighting", "Scales", "Home", 306, 63, 5, 7],
  ["gharara-three-piece", "Exclusive Readymade Gharara Three Piece", "women", "Three Piece", "Women's", 747, 38, 5, 14],
  ["cosmetics-combo-5-in-1", "5 in 1 Cosmetics Combo", "cosmetics", "Face", "Women's", 255, 48, 4.5, 76],
  ["dual-lens-ptz-camera", "6MP Dual Lens Outdoor WiFi PTZ Camera", "electronics", "Cameras", "Unisex", 2300, 48, 5, 120],
  ["acs-hand-grip-strengthener", "ACS Adjustable Hand Grip Strengthener", "sports", "Hand Grips", "Unisex", 219, 60, 5, 8],
  ["multicolor-check-lungi", "Multi Color Check Lungi for Men", "men", "Lungi", "Men's", 183, 39, 4.5, 624],
  ["laikou-bb-cream", "Laikou BB Cream 50gm", "cosmetics", "Face", "Women's", 244, 3, 5, 125],
  ["adjustable-hand-gripe-6-60kg", "Adjustable Hand Gripe 6-60Kg", "sports", "Hand Grips", "Unisex", 187, 13, 4.5, 14],
  ["cat-stn-28-headset", "CAT STN-28 Over Ear Headset", "electronics", "Headphones", "Unisex", 442, 76, 5, 175],
  ["silicone-finger-exerciser", "Silicone Hand Grip Finger Exerciser", "sports", "Hand Grips", "Unisex", 108, 64, 3, 6],
  ["quick-release-sun-shade", "Quick Release Camera Sun Shade Cover", "electronics", "Camera Accessories", "Unisex", 354, 55, 5, 1],
  ["lotto-red-slides", "Lotto Red Slides for Men", "accessories", "Men's Shoes", "Men's", 579, 35, 5, 8],
  ["high-performance-desktop-pc", "High-Performance Desktop PC with Intel", "electronics", "Desktop PCs", "Unisex", 19999, 0, 5, 127],
  ["silicone-finger-resistance-band", "Silicone Finger Exerciser Resistance Band", "sports", "Hand Grips", "Unisex", 116, 71, 4.5, 2],
  ["brazil-world-cup-jersey", "Brazil World Cup Jersey 2026", "sports", "Jerseys", "Men's", 370, 0, 4.5, 49],
  ["sup-game-box-400", "Sup Game Box 400 in One", "electronics", "Gaming", "Unisex", 756, 24, 5, 30],
  ["frog-lure-fishing-bait", "Frog Lure Fishing Bait, Double Hook", "sports", "Fishing", "Unisex", 150, 40, 5, 163],
  ["sf-400-kitchen-scale", "SF-400 Digital Kitchen Scale 10kg", "lighting", "Scales", "Home", 351, 45, 4, 11],
  ["winter-fashion-overcoat", "Best Quality Winter Overcoat", "women", "Outerwear", "Women's", 870, 37, 5, 14],
  ["thermal-winter-tights", "Women's Fleece Lined Winter Tights", "women", "Winter Wear", "Women's", 575, 67, 4.5, 14],
  ["girls-off-white-sneaker", "Girls Off White Sneaker", "accessories", "Women's Shoes", "Women's", 1493, 44, 5, 8],
  ["lcd-kitchen-scale", "Electronic Kitchen Scale with LCD, 10 Kg", "lighting", "Scales", "Home", 343, 60, 5, 2],
  ["xtra-r24-4g-phone", "XTRA R24 4G VoLTE Cloud Phone", "electronics", "Phones", "Unisex", 2444, 4, 4.5, 8],
  ["ghost-face-full-mask", "Halloween Ghost Face Full Mask", "accessories", "Masks", "Unisex", 399, 40, 2, 9],
  ["hanging-scale-50kg", "50 Kg Digital Hanging Weight Scale", "lighting", "Scales", "Home", 299, 40, 5, 4],
  ["xbox-phone-clip", "Mobile Phone Clip for Xbox One S/Slim", "electronics", "Gaming", "Unisex", 498, 58, 0, 0],
  ["crystal-protective-case", "PC+TPU Clear Crystal Protective Case", "electronics", "Gaming", "Unisex", 773, 58, 5, 3],
  ["gradient-side-keycaps", "2026 Gradient Side Shine Through Keycaps", "electronics", "Keyboards & Mice", "Unisex", 1133, 48, 4, 3],
  ["arm-blaster-bicep-pro", "Arm Blaster Bicep Pro", "sports", "Gym Gear", "Unisex", 1421, 33, 5, 3],
  ["georgette-embroidery-dress", "Georgette Embroidery Readymade Dress", "women", "Three Piece", "Women's", 2738, 40, 3, 2],
  ["raspberry-pi-touch-screen", "2.4 Inch Touch Screen for Raspberry Pi", "electronics", "Computer Parts", "Unisex", 1598, 54, 5, 1],
  ["digital-kitchen-scale-10kg", "Digital Electronic Kitchen Scale 10kg", "lighting", "Scales", "Home", 350, 46, 4, 8],
];

/** Products for "Just For You". Prices are stored in USD like the rest. */
export function buildMarketProducts(takaPerUsd: number): Product[] {
  return ROWS.map(
    ([id, name, category, type, gender, taka, off, rating, reviewCount]) => ({
      id,
      name,
      category,
      categoryLabel: LABELS[category],
      type,
      gender,
      material: "",
      tags: ["just-for-you", category],
      image: `/images/market/${id}.jpg`,
      price: taka / takaPerUsd,
      originalPrice: taka / (1 - off / 100) / takaPerUsd,
      rating,
      reviewCount,
      deliveryWindow: "Dec 30 – Jan 4",
      expressWindow: "Dec 28 – Dec 30",
      freeShippingEligible: false,
      swatches: [],
      sizes: ["Standard"],
      hasSizeFinder: false,
      fitScore: { label: "As Described", percent: 95 },
      description: `${name}.`,
      highlights: [],
      reviews: [],
    })
  );
}
