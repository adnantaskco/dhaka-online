"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import Image from "next/image";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { Container } from "./Container";

const HERO_SLIDES = [
  {
    id: "womens-fashion",
    alt: "Women's Fashion Up To 25% Off",
    href: "/category/women",
    image: "/images/fashion.jpg",
    imgClass: "object-cover object-center",
    bgClass: "bg-[#F4F0EE]",
  },
  {
    id: "kitchen-cookware",
    alt: "Kitchen & Cookware Essentials",
    href: "/category/home-decor?sub=Kitchen%20%26%20Dining",
    image: "/images/kitchen.jpg",
    imgClass: "object-cover object-left",
    bgClass: "bg-[#3B281B]",
  },
  {
    id: "home-interior",
    alt: "Home Decor & Living",
    href: "/category/home-decor",
    image: "/images/interior.jpg",
    imgClass: "object-cover object-center",
    bgClass: "bg-[#E2E4E6]",
  },
  {
    id: "summer-sale",
    alt: "Summer Sale Up To 70% Off",
    href: "/flash-sale",
    image: "/images/summer.jpg",
    imgClass: "object-cover object-center",
    bgClass: "bg-[#DFF0FA]",
  },
];

const HERO_SIDE_CARDS = {
  left: [
    {
      id: "bags",
      alt: "Bags & Handbags",
      image: "/images/prod-handbag.jpg",
      imgClass: "object-cover object-[50%_70%]",
      bgClass: "bg-[#F2E9E9]",
      href: "/category/accessories?sub=Bags",
    },
    {
      id: "smartwatches-bogo",
      alt: "Smartwatches Buy One Get One 50% Off",
      image: "/images/hero-watches-bogo-v2.jpg",
      imgClass: "object-contain object-center",
      bgClass: "bg-[#FBEFF2]",
      href: "/flash-sale",
    },
  ],
  right: [
    {
      id: "belts",
      alt: "Leather Belts & Men's Accessories",
      image: "/images/balt.jpg",
      imgClass: "object-contain object-center",
      bgClass: "bg-[#ECECEC]",
      href: "/category/accessories",
    },
    {
      id: "sunglasses",
      alt: "Sunglasses & Eyewear",
      image: "/images/sunglass.jpg",
      imgClass: "object-cover object-center",
      bgClass: "bg-[#EDE0D3]",
      href: "/category/accessories?sub=Accessories",
    },
  ],
};

export function HeroSection() {
  const [heroIdx, setHeroIdx] = useState(0);

  useEffect(() => {
    const t = setInterval(() => {
      setHeroIdx((i) => (i + 1) % HERO_SLIDES.length);
    }, 5000);
    return () => clearInterval(t);
  }, []);

  const currentHero = HERO_SLIDES[heroIdx];

  return (
    <section aria-label="Featured Promotions" className="pt-4 pb-5">
      <Container>
        <div className="grid grid-cols-1 lg:grid-cols-[22%_1fr_22%] gap-3 lg:h-[450px] xl:h-[480px]">
          {/* Left Stacked Images */}
          <div className="grid grid-cols-2 lg:grid-cols-1 lg:grid-rows-2 gap-3 h-[170px] sm:h-[200px] lg:h-full">
            {HERO_SIDE_CARDS.left.map((card) => (
              <Link
                key={card.id}
                href={card.href}
                aria-label={card.alt}
                className={`group relative h-full w-full overflow-hidden ${card.bgClass} block`}
              >
                <Image
                  src={card.image}
                  alt={card.alt}
                  fill
                  loading="eager"
                  sizes="(max-width: 1024px) 50vw, 22vw"
                  className={`${card.imgClass} transition duration-700 ease-out group-hover:scale-105`}
                />
              </Link>
            ))}
          </div>

          {/* Center Image Carousel */}
          <div
            className={`group relative order-first lg:order-none aspect-[1.9] lg:aspect-auto lg:h-full overflow-hidden ${currentHero.bgClass}`}
          >
            <Link
              href={currentHero.href}
              aria-label={currentHero.alt}
              className="absolute inset-0 block"
            >
              {/* Below lg the whole banner is shown; a blurred copy fills any
                  gap beside images that are narrower than the box. */}
              <Image
                key={`${currentHero.image}-backdrop`}
                src={currentHero.image}
                alt=""
                aria-hidden
                fill
                sizes="(max-width: 1024px) 100vw, 56vw"
                className="scale-110 object-cover blur-xl lg:hidden"
              />
              <Image
                key={currentHero.image}
                src={currentHero.image}
                alt={currentHero.alt}
                fill
                priority
                sizes="(max-width: 1024px) 100vw, 56vw"
                className={`${currentHero.imgClass} max-lg:object-contain transition duration-700 ease-out group-hover:scale-[1.02]`}
              />
            </Link>

            <button
              type="button"
              onClick={() =>
                setHeroIdx(
                  (i) => (i - 1 + HERO_SLIDES.length) % HERO_SLIDES.length
                )
              }
              className="absolute left-0.5 sm:left-3 top-1/2 -translate-y-1/2 z-10 flex h-7 w-7 sm:h-9 sm:w-9 before:absolute before:-inset-2 before:content-[''] sm:before:hidden items-center justify-center rounded-full bg-black/35 text-white backdrop-blur-[2px] transition hover:bg-black/60 opacity-90 hover:opacity-100 cursor-pointer"
              aria-label="Previous slide"
            >
              <ChevronLeft className="h-4 w-4 sm:h-5 sm:w-5" />
            </button>

            <button
              type="button"
              onClick={() => setHeroIdx((i) => (i + 1) % HERO_SLIDES.length)}
              className="absolute right-0.5 sm:right-3 top-1/2 -translate-y-1/2 z-10 flex h-7 w-7 sm:h-9 sm:w-9 before:absolute before:-inset-2 before:content-[''] sm:before:hidden items-center justify-center rounded-full bg-black/35 text-white backdrop-blur-[2px] transition hover:bg-black/60 opacity-90 hover:opacity-100 cursor-pointer"
              aria-label="Next slide"
            >
              <ChevronRight className="h-4 w-4 sm:h-5 sm:w-5" />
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
                  aria-label={`Show slide ${idx + 1}: ${slide.alt}`}
                  onClick={() => setHeroIdx(idx)}
                  className={`relative h-[8px] w-[8px] rounded-full before:absolute before:-inset-x-1 before:-inset-y-3 before:content-[''] transition-all cursor-pointer ${
                    idx === heroIdx
                      ? "bg-white scale-125 shadow-sm"
                      : "bg-white/55 hover:bg-white/85"
                  }`}
                />
              ))}
            </div>
          </div>

          {/* Right Stacked Images */}
          <div className="grid grid-cols-2 lg:grid-cols-1 lg:grid-rows-2 gap-3 h-[170px] sm:h-[200px] lg:h-full">
            {HERO_SIDE_CARDS.right.map((card) => (
              <Link
                key={card.id}
                href={card.href}
                aria-label={card.alt}
                className={`group relative h-full w-full overflow-hidden ${card.bgClass} block`}
              >
                <Image
                  src={card.image}
                  alt={card.alt}
                  fill
                  loading="eager"
                  sizes="(max-width: 1024px) 50vw, 22vw"
                  className={`${card.imgClass} transition duration-700 ease-out group-hover:scale-105`}
                />
              </Link>
            ))}
          </div>
        </div>
      </Container>
    </section>
  );
}
