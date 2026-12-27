"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { ChevronLeft, ChevronRight } from "lucide-react";

export interface SlideItem {
  id: string;
  label: string;
  image: string;
  /** Which part of the picture stays visible when it is cropped. */
  objectPosition: string;
  href: string;
}

interface ImageSlidesProps {
  slides: SlideItem[];
  /** Names the slideshow for screen readers. */
  name: string;
  sizes: string;
  /** Time each picture stays, in ms. */
  interval: number;
  /** Dots go on top, clear of the label, and phones get no arrows. */
  small?: boolean;
}

const arrowClass =
  "absolute top-1/2 -translate-y-1/2 z-10 h-8 w-8 items-center justify-center rounded-full bg-black/35 text-white opacity-0 pointer-coarse:opacity-100 focus-visible:opacity-100 backdrop-blur-[2px] transition hover:bg-black/60 group-hover:opacity-100 cursor-pointer";

/** A picture tile that becomes a slideshow when it has more than one picture. */
export function ImageSlides({
  slides,
  name,
  sizes,
  interval,
  small = false,
}: ImageSlidesProps) {
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);
  const count = slides.length;
  const arrowDisplay = small ? "hidden sm:flex" : "flex";

  useEffect(() => {
    if (paused || count < 2) return;
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const timer = setInterval(() => setIndex((i) => (i + 1) % count), interval);
    return () => clearInterval(timer);
    // `index` restarts the wait after someone picks a slide
  }, [paused, count, interval, index]);

  const active = slides[index] ?? slides[0];
  if (!active) return null;

  return (
    <div
      className="group relative h-full w-full overflow-hidden bg-[#ECEAE6]"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocus={() => setPaused(true)}
      onBlur={() => setPaused(false)}
    >
      <Link href={active.href} className="relative block h-full w-full text-left">
        {/* All pictures are stacked, so the next one is loaded before it shows */}
        {slides.map((slide) => (
          <Image
            key={slide.id}
            src={slide.image}
            alt={slide === active ? slide.label : ""}
            fill
            sizes={sizes}
            className={`object-cover ${slide.objectPosition} transition duration-700 ease-out group-hover:scale-[1.04] ${
              slide === active ? "opacity-100" : "opacity-0"
            }`}
          />
        ))}
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/25 via-transparent to-transparent" />

        <span className="absolute bottom-3 left-2.5 min-[375px]:bottom-4 min-[375px]:left-4 inline-flex items-center gap-0.5 whitespace-nowrap rounded-full bg-white px-3 min-[375px]:px-4 py-1.5 text-[12px] sm:text-[13px] font-bold uppercase tracking-[0.02em] text-[#141416] shadow-sm transition group-hover:bg-[#141416] group-hover:text-white">
          <span>{active.label}</span>
          <ChevronRight className="h-3.5 w-3.5 stroke-[2.6]" />
        </span>
      </Link>

      {count > 1 && (
        <>
          <button
            type="button"
            onClick={() => setIndex((i) => (i - 1 + count) % count)}
            aria-label={`Previous ${name} slide`}
            className={`left-3 ${arrowDisplay} ${arrowClass}`}
          >
            <ChevronLeft className="h-4 w-4" />
          </button>
          <button
            type="button"
            onClick={() => setIndex((i) => (i + 1) % count)}
            aria-label={`Next ${name} slide`}
            className={`right-3 ${arrowDisplay} ${arrowClass}`}
          >
            <ChevronRight className="h-4 w-4" />
          </button>

          <div
            className={`absolute z-10 flex items-center gap-1.5 ${
              small ? "right-4 top-4" : "bottom-5 right-4"
            }`}
            role="group"
            aria-label={`${name} slides`}
          >
            {slides.map((slide, i) => (
              <button
                key={slide.id}
                type="button"
                aria-current={slide === active}
                aria-label={`Show ${slide.label}`}
                onClick={() => setIndex(i)}
                className={`relative h-[7px] w-[7px] rounded-full shadow-sm ring-1 ring-black/15 before:absolute before:-inset-x-1 before:-inset-y-3 before:content-[''] transition-all cursor-pointer ${
                  slide === active
                    ? "bg-white scale-125"
                    : "bg-white/55 hover:bg-white/85"
                }`}
              />
            ))}
          </div>
        </>
      )}
    </div>
  );
}
