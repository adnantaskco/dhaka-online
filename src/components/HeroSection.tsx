"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import Image from "next/image";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { Container } from "./Container";

const HERO_SLIDES = [
  {
    id: "dress-edit",
    titleLine1: "The Evening",
    titleLine2: "Dress Edit",
    subtitle: "From sculpted satin slips to tailored ivory layers.",
    cta: "Shop the Edit",
    href: "/category/wedding",
    image: "/images/hero-editorial.jpg",
    scrim:
      "bg-gradient-to-r from-[#F4EBE0]/95 via-[#F4EBE0]/75 to-transparent sm:via-[#F4EBE0]/35",
    titleColor: "text-[#5E111B]",
    subColor: "text-[#2E2522]",
    btnBg: "bg-[#5E111B] hover:bg-[#420B12] text-white",
    imgPosition: "object-[75%_18%]",
  },
  {
    id: "bridal",
    titleLine1: "Bridal &",
    titleLine2: "Occasion Wear",
    subtitle: "Made-to-measure gowns with complimentary custom fit.",
    cta: "Shop Bridal Edit",
    href: "/category/wedding",
    image: "/images/banner-wedding.jpg",
    scrim:
      "bg-gradient-to-r from-[#F7F2EC]/95 via-[#F7F2EC]/70 to-transparent sm:via-[#F7F2EC]/30",
    titleColor: "text-[#4D2E20]",
    subColor: "text-[#3B2E26]",
    btnBg: "bg-[#4D2E20] hover:bg-[#331E14] text-white",
    imgPosition: "object-center",
  },
  {
    id: "lighting",
    titleLine1: "Light &",
    titleLine2: "Lighting Edit",
    subtitle: "Sculptural brass chandeliers & cordless ambient lamps.",
    cta: "Shop Lighting",
    href: "/category/lighting",
    image: "/images/banner-lighting.jpg",
    scrim:
      "bg-gradient-to-r from-[#1A1612]/80 via-[#1A1612]/45 to-transparent sm:via-[#1A1612]/20",
    titleColor: "text-white",
    subColor: "text-white/90",
    btnBg: "bg-white hover:bg-[#F5F5F7] text-[#141416]",
    imgPosition: "object-center",
  },
  {
    id: "carnival",
    titleLine1: "Carnival &",
    titleLine2: "Party Style",
    subtitle: "Statement evening silhouettes ready for every celebration.",
    cta: "Shop Party Wear",
    href: "/category/carnival",
    image: "/images/banner-party.jpg",
    scrim:
      "bg-gradient-to-r from-[#161412]/82 via-[#161412]/48 to-transparent sm:via-[#161412]/20",
    titleColor: "text-white",
    subColor: "text-white/90",
    btnBg: "bg-[#D91F26] hover:bg-[#B8181E] text-white",
    imgPosition: "object-[55%_20%]",
  },
];

const HERO_SIDE_CARDS = {
  left: [
    {
      id: "valentines",
      title: "Valentine's Day",
      image: "/images/prod-handbag.jpg",
      imgPosition: "object-[50%_70%]",
      tint: "bg-[#E99AA8]/20",
      href: "/category/accessories",
    },
    {
      id: "carnival",
      title: "Carnival",
      image: "/images/banner-party.jpg",
      imgPosition: "object-[50%_20%]",
      tint: "bg-black/10",
      href: "/category/carnival",
    },
  ],
  right: [
    {
      id: "mens-basics",
      title: "Men's Basics",
      image: "/images/prod-men-jacket.jpg",
      imgPosition: "object-[50%_22%]",
      href: "/category/men",
    },
    {
      id: "womens-basics",
      title: "Women's Basics",
      image: "/images/prod-women-blazer.jpg",
      imgPosition: "object-[50%_18%]",
      href: "/category/women",
    },
  ],
};

export function HeroSection() {
  const [heroIdx, setHeroIdx] = useState(0);

  useEffect(() => {
    const t = setInterval(() => {
      setHeroIdx((i) => (i + 1) % HERO_SLIDES.length);
    }, 8000);
    return () => clearInterval(t);
  }, []);

  const currentHero = HERO_SLIDES[heroIdx];

  return (
    <section
      aria-label="Featured Promotions"
      className="pt-4 pb-5"
    >
      <Container>
        <div className="grid grid-cols-1 lg:grid-cols-[22%_1fr_22%] gap-3 lg:h-[450px] xl:h-[480px]">
          {/* Left Stacked Promo Cards */}
          <div className="grid grid-cols-2 lg:grid-cols-1 lg:grid-rows-2 gap-3 h-[170px] sm:h-[200px] lg:h-full">
            {HERO_SIDE_CARDS.left.map((card) => (
              <Link
                key={card.id}
                href={card.href}
                className="group relative h-full w-full overflow-hidden bg-[#F2E9E9] text-left block"
              >
                <Image
                  src={card.image}
                  alt={card.title}
                  fill
                  sizes="(max-width: 1024px) 50vw, 22vw"
                  className={`object-cover ${card.imgPosition} transition duration-700 ease-out group-hover:scale-105`}
                />
                <div className={`absolute inset-0 ${card.tint}`} />
                <span className="absolute left-0 top-1/2 -translate-y-1/2 w-[78%] max-w-[230px] bg-black/55 px-3.5 sm:px-4 py-2 text-[15px] sm:text-[17px] font-bold tracking-tight text-white backdrop-blur-[2px] transition group-hover:bg-[#D91F26]/90">
                  {card.title}
                </span>
              </Link>
            ))}
          </div>

          {/* Center Carousel Banner */}
          <div className="group relative order-first lg:order-none min-h-[340px] sm:min-h-[410px] lg:min-h-0 lg:h-full overflow-hidden bg-[#F3ECE3]">
            <Image
              key={currentHero.image}
              src={currentHero.image}
              alt={`${currentHero.titleLine1} ${currentHero.titleLine2}`}
              fill
              priority
              sizes="(max-width: 1024px) 100vw, 56vw"
              className={`object-cover ${currentHero.imgPosition} transition duration-700 ease-out`}
            />

            <div className={`absolute inset-0 ${currentHero.scrim}`} />

            <div className="relative z-10 flex h-full flex-col justify-center max-w-sm sm:max-w-md px-6 sm:px-10 lg:px-12 py-10">
              <h1
                className={`font-serif italic text-[38px] sm:text-[46px] xl:text-[52px] font-medium leading-[1.03] tracking-[-0.02em] ${currentHero.titleColor}`}
              >
                <span className="block">{currentHero.titleLine1}</span>
                <span className="block">{currentHero.titleLine2}</span>
              </h1>

              <p
                className={`mt-4 max-w-[270px] text-[14px] sm:text-[15px] leading-[1.45] font-normal ${currentHero.subColor}`}
              >
                {currentHero.subtitle}
              </p>

              <div className="mt-6">
                <Link
                  href={currentHero.href}
                  className={`inline-flex items-center justify-center rounded-[2px] px-6 py-2.5 text-[14px] font-medium tracking-tight shadow-sm transition ${currentHero.btnBg}`}
                >
                  {currentHero.cta}
                </Link>
              </div>
            </div>

            <button
              type="button"
              onClick={() =>
                setHeroIdx(
                  (i) => (i - 1 + HERO_SLIDES.length) % HERO_SLIDES.length
                )
              }
              className="absolute left-3 bottom-2 lg:bottom-auto lg:top-1/2 lg:-translate-y-1/2 z-10 flex h-9 w-9 items-center justify-center rounded-full bg-black/30 text-white opacity-0 pointer-coarse:opacity-100 focus-visible:opacity-100 backdrop-blur-[2px] transition hover:bg-black/55 group-hover:opacity-100 cursor-pointer"
              aria-label="Previous slide"
            >
              <ChevronLeft className="h-5 w-5" />
            </button>
            <button
              type="button"
              onClick={() => setHeroIdx((i) => (i + 1) % HERO_SLIDES.length)}
              className="absolute right-3 bottom-2 lg:bottom-auto lg:top-1/2 lg:-translate-y-1/2 z-10 flex h-9 w-9 items-center justify-center rounded-full bg-black/30 text-white opacity-0 pointer-coarse:opacity-100 focus-visible:opacity-100 backdrop-blur-[2px] transition hover:bg-black/55 group-hover:opacity-100 cursor-pointer"
              aria-label="Next slide"
            >
              <ChevronRight className="h-5 w-5" />
            </button>

            <div
              className="absolute bottom-3.5 left-1/2 -translate-x-1/2 z-10 flex items-center gap-2"
              role="tablist"
              aria-label="Hero slides"
            >
              {HERO_SLIDES.map((slide, idx) => (
                <button
                  key={slide.id}
                  type="button"
                  role="tab"
                  aria-selected={idx === heroIdx}
                  aria-label={`Show slide ${idx + 1}: ${slide.titleLine1} ${slide.titleLine2}`}
                  onClick={() => setHeroIdx(idx)}
                  className={`relative h-[7px] w-[7px] rounded-full before:absolute before:-inset-x-1 before:-inset-y-3 before:content-[''] transition-all cursor-pointer ${
                    idx === heroIdx
                      ? "bg-white scale-125 shadow-sm"
                      : "bg-white/50 hover:bg-white/80"
                  }`}
                />
              ))}
            </div>
          </div>

          {/* Right Stacked Promo Cards */}
          <div className="grid grid-cols-2 lg:grid-cols-1 lg:grid-rows-2 gap-3 h-[170px] sm:h-[200px] lg:h-full">
            {HERO_SIDE_CARDS.right.map((card) => (
              <Link
                key={card.id}
                href={card.href}
                className="group relative h-full w-full overflow-hidden bg-[#E9E6E1] text-center block"
              >
                <Image
                  src={card.image}
                  alt={card.title}
                  fill
                  sizes="(max-width: 1024px) 50vw, 22vw"
                  className={`object-cover ${card.imgPosition} transition duration-700 ease-out group-hover:scale-105`}
                />
                <div className="absolute inset-0 bg-black/15 transition group-hover:bg-black/25" />
                <span className="absolute inset-0 flex items-center justify-center px-3 text-[16px] sm:text-[18px] font-bold tracking-tight text-white drop-shadow-[0_1px_4px_rgba(0,0,0,0.45)]">
                  {card.title}
                </span>
              </Link>
            ))}
          </div>
        </div>
      </Container>
    </section>
  );
}
