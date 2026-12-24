import Link from "next/link";
import Image from "next/image";
import { ChevronRight } from "lucide-react";
import { Container } from "./Container";

interface HomeCardItem {
  id: string;
  label: string;
  image: string;
  objectPosition: string;
  href: string;
}

const LEFT_CARD: HomeCardItem = {
  id: "home-textiles",
  label: "HOME TEXTILES",
  image: "/images/hl-textiles.jpg",
  objectPosition: "object-[50%_70%]",
  href: "/category/lighting?sub=Home%20Textiles",
};

const MIDDLE_CARDS: HomeCardItem[] = [
  {
    id: "lighting",
    label: "LIGHTING",
    image: "/images/hl-lighting.jpg",
    objectPosition: "object-center",
    href: "/category/lighting?sub=Table%20Lamps",
  },
  {
    id: "kitchen-dining",
    label: "KITCHEN & DINING",
    image: "/images/hl-kitchen.jpg",
    objectPosition: "object-center",
    href: "/category/lighting?sub=Kitchen%20%26%20Dining",
  },
  {
    id: "storage",
    label: "STORAGE",
    image: "/images/hl-storage.jpg",
    objectPosition: "object-center",
    href: "/category/home-decor",
  },
  {
    id: "slipcover",
    label: "SLIPCOVER",
    image: "/images/hl-slipcover.jpg",
    objectPosition: "object-[50%_68%]",
    href: "/category/home-decor",
  },
];

const RIGHT_CARD: HomeCardItem = {
  id: "home-decor",
  label: "HOME DECOR",
  image: "/images/hl-decor.jpg",
  objectPosition: "object-center",
  href: "/category/lighting?sub=Home%20Decor",
};

function HomeCard({
  item,
  sizes,
  pillAlign = "left",
}: {
  item: HomeCardItem;
  sizes: string;
  pillAlign?: "left" | "center";
}) {
  return (
    <Link
      href={item.href}
      className="group relative block h-full w-full overflow-hidden bg-[#EDEAE4] text-left"
    >
      <Image
        src={item.image}
        alt={item.label}
        fill
        sizes={sizes}
        className={`object-cover ${item.objectPosition} transition duration-700 ease-out group-hover:scale-[1.04]`}
      />
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/22 via-transparent to-transparent" />

      <span
        className={`absolute bottom-3.5 inline-flex items-center gap-0.5 rounded-full bg-white px-2.5 min-[375px]:px-3.5 sm:px-4 py-1.5 text-[10px] min-[375px]:text-[11px] sm:text-[12.5px] font-bold uppercase tracking-[0.02em] text-[#141416] shadow-sm transition group-hover:bg-[#141416] group-hover:text-white whitespace-nowrap ${
          pillAlign === "center" ? "left-1/2 -translate-x-1/2" : "left-4"
        }`}
      >
        <span>{item.label}</span>
        <ChevronRight className="h-3.5 w-3.5 stroke-[2.6]" />
      </span>
    </Link>
  );
}

export function HomeLivingSection() {
  return (
    <section
      id="home-living"
      aria-label="Home and Living"
      className="py-8"
    >
      <Container>
        <div className="mb-4 flex items-end justify-between">
          <h2 className="text-[22px] sm:text-[26px] font-extrabold uppercase tracking-[-0.015em] text-[#141416]">
            Home &amp; Living
          </h2>
          <Link
            href="/category/lighting"
            className="text-xs font-semibold text-[#555555] hover:text-[#D91F26] inline-flex items-center gap-0.5"
          >
            View all <ChevronRight className="h-3.5 w-3.5" />
          </Link>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-[1.05fr_1.4fr_1.05fr] gap-3.5 lg:h-[420px] xl:h-[450px]">
          <div className="h-[320px] sm:h-[380px] lg:h-full">
            <HomeCard item={LEFT_CARD} sizes="(max-width: 1024px) 100vw, 30vw" />
          </div>

          <div className="grid grid-cols-2 grid-rows-2 gap-3.5 h-[360px] sm:h-[420px] lg:h-full">
            {MIDDLE_CARDS.map((card) => (
              <HomeCard
                key={card.id}
                item={card}
                pillAlign="center"
                sizes="(max-width: 1024px) 50vw, 20vw"
              />
            ))}
          </div>

          <div className="h-[320px] sm:h-[380px] lg:h-full">
            <HomeCard item={RIGHT_CARD} sizes="(max-width: 1024px) 100vw, 30vw" />
          </div>
        </div>
      </Container>
    </section>
  );
}
