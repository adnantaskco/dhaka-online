import Link from "next/link";
import { ChevronRight } from "lucide-react";
import { getProduct } from "@/data/catalog";
import { Container } from "./Container";
import { ProductRail } from "./ProductRail";

/** Change these ids to feature other products. */
const FEATURED_IDS = [
  "camel-wool-overcoat",
  "gabardine-trench-coat",
  "sunset-gradient-headphones",
  "cream-sculpt-bag",
  "timber-slit-table-lamp",
  "navy-waffle-polo",
  "gharara-three-piece",
  "chelsea-leather-boots",
  "slim-silver-laptop",
  "linen-textile-throw",
];

export const FEATURED = FEATURED_IDS.flatMap((id) => getProduct(id) ?? []);

export function FeaturedProductsSection() {
  return (
    <section
      id="featured-products"
      aria-label="Featured Products"
      className="py-8"
    >
      <Container>
        {/* Whole cards on screen: 2 on phones, 3 on tablets, 6 from lg up */}
        <ProductRail
          products={FEATURED}
          label="featured products"
          phoneArrows
          headerClassName="mb-4 flex flex-wrap items-center justify-between gap-x-3 gap-y-2"
          cardClassName="w-[calc((100%-1rem)/2)] sm:w-[calc((100%-2rem)/3)] lg:w-[calc((100%-5rem)/6)]"
          heading={
            <h2 className="whitespace-nowrap text-[22px] sm:text-[26px] font-extrabold uppercase tracking-[-0.015em] text-[#141416]">
              Featured Products
            </h2>
          }
          actions={
            <Link
              href="/category/all"
              aria-label="View all products"
              className="inline-flex items-center gap-0.5 whitespace-nowrap text-xs font-semibold text-[#555555] hover:text-[#D91F26]"
            >
              View all <ChevronRight className="h-3.5 w-3.5" />
            </Link>
          }
        />
      </Container>
    </section>
  );
}
