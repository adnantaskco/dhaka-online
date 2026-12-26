import Link from "next/link";
import { ChevronRight } from "lucide-react";
import { PRODUCTS } from "@/data/catalog";
import { Container } from "./Container";
import { ProductRail } from "./ProductRail";

const COSMETICS = PRODUCTS.filter((p) => p.category === "cosmetics").slice(
  0,
  10
);

export function CosmeticsSection() {
  return (
    <section
      id="cosmetics"
      aria-label="Cosmetics"
      className="py-8"
    >
      <Container>
        {/* Whole cards on screen: 2 on phones, 3 on tablets, 6 from lg up */}
        <ProductRail
          products={COSMETICS}
          label="cosmetics"
          phoneArrows
          headerClassName="mb-4 flex items-center justify-between gap-3"
          cardClassName="w-[calc((100%-1rem)/2)] sm:w-[calc((100%-2rem)/3)] lg:w-[calc((100%-5rem)/6)]"
          heading={
            <h2 className="text-[22px] sm:text-[26px] font-extrabold uppercase tracking-[-0.015em] text-[#141416]">
              Cosmetics
            </h2>
          }
          actions={
            <Link
              href="/category/cosmetics"
              className="text-xs font-semibold text-[#555555] hover:text-[#D91F26] inline-flex items-center gap-0.5"
            >
              View all <ChevronRight className="h-3.5 w-3.5" />
            </Link>
          }
        />
      </Container>
    </section>
  );
}
