import {
  Dumbbell,
  Gem,
  Lamp,
  LucideIcon,
  MonitorSmartphone,
  Shirt,
  ShoppingBag,
  Sparkles,
  Venus,
} from "lucide-react";
import { PRODUCTS, Product } from "./catalog";

export interface Department {
  /** Both the product category and its page, /category/<slug>. */
  slug: Product["category"];
  label: string;
  icon: LucideIcon;
  /** Product types that are in stock, so no link leads to an empty page. */
  types: string[];
  preview: Product[];
}

const LIST: Pick<Department, "slug" | "label" | "icon">[] = [
  { slug: "electronics", label: "Electronics", icon: MonitorSmartphone },
  { slug: "men", label: "Men's Fashion", icon: Shirt },
  { slug: "women", label: "Women's Fashion", icon: Venus },
  { slug: "cosmetics", label: "Beauty", icon: Sparkles },
  { slug: "lighting", label: "Home & Living", icon: Lamp },
  { slug: "accessories", label: "Shoes & Bags", icon: ShoppingBag },
  { slug: "sports", label: "Sports", icon: Dumbbell },
  { slug: "wedding", label: "Wedding", icon: Gem },
];

export const DEPARTMENTS: Department[] = LIST.map((department) => {
  const products = PRODUCTS.filter((p) => p.category === department.slug);
  const types = [...new Set(products.map((p) => p.type))];
  return {
    ...department,
    types,
    // One product of each type, to show how varied the department is
    preview: types
      .flatMap((type) => products.find((p) => p.type === type) ?? [])
      .slice(0, 4),
  };
});

/** Collections that cut across departments. */
export const COLLECTIONS = [
  { slug: "new-arrivals", label: "New Arrivals" },
  { slug: "best-sellers", label: "Best Sellers" },
  { slug: "home-decor", label: "Home Decor" },
  { slug: "winter-style", label: "Winter Style" },
  { slug: "vintage-costumes", label: "Vintage Costumes" },
  { slug: "carnival", label: "Carnival" },
];
