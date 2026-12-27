"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import Image from "next/image";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { Container } from "./Container";

interface StyleCardItem {
  id: string;
  label: string;
  image: string;
  objectPosition: string;
  href: string;
}

const LEFT_CAROUSEL_SLIDES: StyleCardItem[] = [
  {
    id: "watches",
    label: "WATCHES",
    image: "/images/life-watch.jpg",
    objectPosition: "object-[48%_50%]",
    href: "/category/accessories",
  },
  {
    id: "headphones",
    label: "HEADPHONES",
    image: "/images/life-headphone.jpg",
    objectPosition: "object-[50%_65%]",
    href: "/category/electronics?sub=Headphones",
  },
  {
    id: "bags",
    label: "BAGS",
    image: "/images/sa-bags.jpg",
    objectPosition: "object-[50%_60%]",
    href: "/category/accessories?sub=Bags",
  },
];

const MIDDLE_CARDS: StyleCardItem[] = [
  {
    id: "mobiles",
    label: "MOBILES",
    image: "/images/life-mobile.jpg",
    objectPosition: "object-center",
    href: "/category/electronics?sub=Phones",
  },
  {
    id: "laptops",
    label: "LAPTOPS",
    image: "/images/life-laptop.jpg",
    objectPosition: "object-[50%_55%]",
    href: "/category/electronics?sub=Laptops",
  },
];

const RIGHT_CARDS: StyleCardItem[] = [
  {
    id: "speakers",
    label: "SPEAKERS",
    image: "/images/life-speaker.jpg",
    objectPosition: "object-center",
    href: "/category/electronics?sub=Speakers",
  },
  {
    id: "gaming",
    label: "GAMING",
    image: "/images/life-gaming.jpg",
    objectPosition: "object-center",
    href: "/category/electronics?sub=Gaming",
  },
];

function StyleTile({ item, sizes }: { item: StyleCardItem; sizes: string }) {
  return (
    <Link
      href={item.href}
      className="group relative block h-full w-full overflow-hidden bg-[#ECEAE6] text-left"
    >
      <Image
        src={item.image}
        alt={item.label}
        fill
        sizes={sizes}
        className={`object-cover ${item.objectPosition} transition duration-700 ease-out group-hover:scale-[1.04]`}
      />
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/22 via-transparent to-transparent" />

      <span className="absolute bottom-4 left-4 inline-flex items-center gap-0.5 rounded-full bg-white px-4 py-1.5 text-[12px] sm:text-[13px] font-bold uppercase tracking-[0.02em] text-[#141416] shadow-sm transition group-hover:bg-[#141416] group-hover:text-white">
        <span>{item.label}</span>
        <ChevronRight className="h-3.5 w-3.5 stroke-[2.6]" />
      </span>
    </Link>
  );
}

export function LifeStylesSection() {
  const [slideIdx, setSlideIdx] = useState(0);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    if (paused) return;
    const timer = setInterval(() => {
      setSlideIdx((i) => (i + 1) % LEFT_CAROUSEL_SLIDES.length);
    }, 4500);
    return () => clearInterval(timer);
  }, [paused]);

  const activeSlide = LEFT_CAROUSEL_SLIDES[slideIdx];

  return (
    <section
      id="life-styles"
      aria-label="Lifestyle"
      className="py-8"
    >
      <Container>
        <div className="mb-4 flex items-end justify-between">
          <h2 className="text-[22px] sm:text-[26px] font-extrabold uppercase tracking-[-0.015em] text-[#141416]">
            Life&apos;s Styles
          </h2>
          <Link
            href="/category/all"
            className="text-xs font-semibold text-[#555555] hover:text-[#D91F26] inline-flex items-center gap-0.5"
          >
            View all <ChevronRight className="h-3.5 w-3.5" />
          </Link>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-[1.05fr_1fr_1fr] gap-3.5 lg:h-[420px] xl:h-[450px]">
          {/* Left Tall Banner Carousel */}
          <div
            className="group relative h-[340px] sm:h-[420px] lg:h-full overflow-hidden bg-[#ECEAE6]"
            onMouseEnter={() => setPaused(true)}
            onMouseLeave={() => setPaused(false)}
          >
            <Link
              href={activeSlide.href}
              className="relative block h-full w-full text-left"
            >
              <Image
                key={activeSlide.id}
                src={activeSlide.image}
                alt={activeSlide.label}
                fill
                sizes="(max-width: 1024px) 100vw, 35vw"
                className={`object-cover ${activeSlide.objectPosition} transition duration-700 ease-out group-hover:scale-[1.04]`}
              />
              <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/28 via-transparent to-transparent" />

              <span className="absolute bottom-4 left-4 inline-flex items-center gap-0.5 rounded-full bg-white px-4 py-1.5 text-[12px] sm:text-[13px] font-bold uppercase tracking-[0.02em] text-[#141416] shadow-sm transition group-hover:bg-[#141416] group-hover:text-white">
                <span>{activeSlide.label}</span>
                <ChevronRight className="h-3.5 w-3.5 stroke-[2.6]" />
              </span>
            </Link>

            <button
              type="button"
              onClick={() =>
                setSlideIdx(
                  (i) =>
                    (i - 1 + LEFT_CAROUSEL_SLIDES.length) %
                    LEFT_CAROUSEL_SLIDES.length
                )
              }
              aria-label="Previous Lifestyle slide"
              className="absolute left-3 top-1/2 -translate-y-1/2 z-10 flex h-8 w-8 items-center justify-center rounded-full bg-black/35 text-white opacity-0 pointer-coarse:opacity-100 focus-visible:opacity-100 backdrop-blur-[2px] transition hover:bg-black/60 group-hover:opacity-100 cursor-pointer"
            >
              <ChevronLeft className="h-4 w-4" />
            </button>
            <button
              type="button"
              onClick={() =>
                setSlideIdx((i) => (i + 1) % LEFT_CAROUSEL_SLIDES.length)
              }
              aria-label="Next Lifestyle slide"
              className="absolute right-3 top-1/2 -translate-y-1/2 z-10 flex h-8 w-8 items-center justify-center rounded-full bg-black/35 text-white opacity-0 pointer-coarse:opacity-100 focus-visible:opacity-100 backdrop-blur-[2px] transition hover:bg-black/60 group-hover:opacity-100 cursor-pointer"
            >
              <ChevronRight className="h-4 w-4" />
            </button>

            <div
              className="absolute bottom-5 right-4 z-10 flex items-center gap-1.5"
              role="tablist"
              aria-label="Lifestyle slides"
            >
              {LEFT_CAROUSEL_SLIDES.map((slide, idx) => (
                <button
                  key={slide.id}
                  type="button"
                  role="tab"
                  aria-selected={idx === slideIdx}
                  aria-label={`Show ${slide.label}`}
                  onClick={() => setSlideIdx(idx)}
                  className={`relative h-[7px] w-[7px] rounded-full before:absolute before:-inset-x-1 before:-inset-y-3 before:content-[''] transition-all cursor-pointer ${
                    idx === slideIdx
                      ? "bg-white scale-125 shadow-sm"
                      : "bg-white/55 hover:bg-white/85"
                  }`}
                />
              ))}
            </div>
          </div>

          {/* Middle Column */}
          <div className="grid grid-cols-2 lg:grid-cols-1 lg:grid-rows-2 gap-3.5 h-[190px] sm:h-[240px] lg:h-full">
            {MIDDLE_CARDS.map((card) => (
              <StyleTile
                key={card.id}
                item={card}
                sizes="(max-width: 1024px) 50vw, 33vw"
              />
            ))}
          </div>

          {/* Right Column */}
          <div className="grid grid-cols-2 lg:grid-cols-1 lg:grid-rows-2 gap-3.5 h-[190px] sm:h-[240px] lg:h-full">
            {RIGHT_CARDS.map((card) => (
              <StyleTile
                key={card.id}
                item={card}
                sizes="(max-width: 1024px) 50vw, 33vw"
              />
            ))}
          </div>
        </div>
      </Container>
    </section>
  );
}
