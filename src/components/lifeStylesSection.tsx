import Link from "next/link";
import { ChevronRight } from "lucide-react";
import { Container } from "./Container";
import { ImageSlides, SlideItem } from "./ImageSlides";

/*
 * To add a picture: put the file in public/images, then copy a { ... } block
 * inside the tile's [ ] list and change it. Each id must be unique in its list.
 * A tile with one picture stays still; with more it becomes a slideshow.
 */
const LEFT_SLIDES: SlideItem[] = [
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

const MIDDLE_TILES: SlideItem[][] = [
  // Top
  [
    {
      id: "mobiles",
      label: "MOBILES",
      image: "/images/life-mobile.jpg",
      objectPosition: "object-center",
      href: "/category/electronics?sub=Phones",
    },
    {
      id: "keyboards",
      label: "KEYBOARDS",
      image: "/images/ele-keyboard-rgb.jpg",
      objectPosition: "object-center",
      href: "/category/electronics?sub=Keyboards%20%26%20Mice",
    },
  ],
  // Bottom
  [
    {
      id: "laptops",
      label: "LAPTOPS",
      image: "/images/life-laptop.jpg",
      objectPosition: "object-[50%_55%]",
      href: "/category/electronics?sub=Laptops",
    },
    {
      id: "shoes",
      label: "SHOES",
      image: "/images/sa-womens-shoes.jpg",
      objectPosition: "object-[50%_60%]",
      href: "/category/accessories",
    },
  ],
];

const RIGHT_TILES: SlideItem[][] = [
  // Top
  [
    {
      id: "speakers",
      label: "SPEAKERS",
      image: "/images/life-speaker.jpg",
      objectPosition: "object-center",
      href: "/category/electronics?sub=Speakers",
    },
    {
      id: "lighting",
      label: "LIGHTING",
      image: "/images/banner-lighting.jpg",
      objectPosition: "object-center",
      href: "/category/lighting",
    },
  ],
  // Bottom
  [
    {
      id: "gaming",
      label: "GAMING",
      image: "/images/life-gaming.jpg",
      objectPosition: "object-center",
      href: "/category/electronics?sub=Gaming",
    },
    {
      id: "beauty",
      label: "BEAUTY",
      image: "/images/cos-nail.jpg",
      objectPosition: "object-center",
      href: "/category/cosmetics",
    },
  ],
];

/** One column with a top and a bottom tile; side by side below lg. */
function TileColumn({
  tiles,
  name,
  firstInterval,
}: {
  tiles: SlideItem[][];
  name: string;
  firstInterval: number;
}) {
  return (
    <div className="grid grid-cols-2 lg:grid-cols-1 lg:grid-rows-2 gap-3.5 h-[190px] sm:h-[240px] lg:h-full">
      {tiles.map((slides, i) => (
        <ImageSlides
          key={i}
          slides={slides}
          name={`${name} ${i === 0 ? "top" : "bottom"}`}
          sizes="(max-width: 1024px) 50vw, 33vw"
          // Different times, so the tiles don't all change at once
          interval={firstInterval + i * 700}
          small
        />
      ))}
    </div>
  );
}

export function LifeStylesSection() {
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
          <div className="h-[340px] sm:h-[420px] lg:h-full">
            <ImageSlides
              slides={LEFT_SLIDES}
              name="Lifestyle"
              sizes="(max-width: 1024px) 100vw, 35vw"
              interval={4500}
            />
          </div>
          <TileColumn tiles={MIDDLE_TILES} name="Middle" firstInterval={5200} />
          <TileColumn tiles={RIGHT_TILES} name="Right" firstInterval={6600} />
        </div>
      </Container>
    </section>
  );
}
