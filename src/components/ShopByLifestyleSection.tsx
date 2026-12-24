"use client";

import Image from "next/image";
import { ArrowRight } from "lucide-react";
import { CategoryId } from "@/data/catalog";
import { Container } from "./Container";

const LIFESTYLE_TILES: {
  id: CategoryId;
  title: string;
  caption: string;
  image: string;
}[] = [
  {
    id: "wedding",
    title: "Wedding & Events",
    caption: "Custom-fit gowns from $48",
    image: "/images/prod-bridal-lace.jpg",
  },
  {
    id: "women",
    title: "Tailored Women",
    caption: "Blazers, trenches & satin",
    image: "/images/prod-women-blazer.jpg",
  },
  {
    id: "lighting",
    title: "Lighting & Home",
    caption: "Brass pendants & cordless lamps",
    image: "/images/prod-pendant-light.jpg",
  },
  {
    id: "accessories",
    title: "Shoes & Bags",
    caption: "Event-ready finishing touches",
    image: "/images/prod-handbag.jpg",
  },
];

interface ShopByLifestyleSectionProps {
  onSelectCategory: (category: CategoryId) => void;
}

export function ShopByLifestyleSection({
  onSelectCategory,
}: ShopByLifestyleSectionProps) {
  return (
    <section
      aria-label="Shop by Lifestyle"
      className="py-12"
    >
      <Container>
        <div className="flex items-end justify-between gap-4 mb-6">
          <div>
            <p className="text-[11px] font-bold uppercase tracking-wider text-[#E61938]">
              Streamlined Discovery
            </p>
            <h2 className="mt-1 text-2xl sm:text-3xl font-bold tracking-tight text-[#141416]">
              Shop by Lifestyle
            </h2>
          </div>
          <button
            type="button"
            onClick={() => onSelectCategory("all")}
            className="hidden sm:inline-flex items-center gap-1.5 text-sm font-semibold text-[#141416] hover:text-[#E61938] transition cursor-pointer"
          >
            View all categories <ArrowRight className="h-4 w-4" />
          </button>
        </div>

        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-5">
          {LIFESTYLE_TILES.map((tile) => (
            <button
              key={tile.id}
              type="button"
              onClick={() => onSelectCategory(tile.id)}
              className="group relative aspect-[4/5] overflow-hidden rounded-2xl bg-[#F4F4F6] text-left cursor-pointer"
            >
              <Image
                src={tile.image}
                alt={tile.title}
                fill
                sizes="(max-width: 640px) 50vw, 25vw"
                className="object-cover transition duration-700 ease-out group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/15 to-transparent" />
              <div className="absolute inset-x-0 bottom-0 p-4 sm:p-5 text-white">
                <h3 className="text-base sm:text-lg font-bold leading-snug">
                  {tile.title}
                </h3>
                <p className="mt-0.5 text-xs text-white/80">{tile.caption}</p>
              </div>
            </button>
          ))}
        </div>
      </Container>
    </section>
  );
}
