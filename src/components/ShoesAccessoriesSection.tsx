import Link from "next/link";
import Image from "next/image";
import { ChevronRight } from "lucide-react";
import { Container } from "./Container";

interface ShoeAccItem {
  id: string;
  label: string;
  image: string;
  objectPosition: string;
  href: string;
}

const LEFT_CARD: ShoeAccItem = {
  id: "womens-shoes",
  label: "WOMEN'S SHOES",
  image: "/images/sa-womens-shoes.jpg",
  objectPosition: "object-[50%_62%]",
  href: "/category/accessories?sub=Women's%20Shoes",
};

const MIDDLE_CARD: ShoeAccItem = {
  id: "mens-shoes",
  label: "MEN'S SHOES",
  image: "/images/sa-mens-shoes.jpg",
  objectPosition: "object-[50%_58%]",
  href: "/category/accessories?sub=Men's%20Shoes",
};

const RIGHT_CARDS: ShoeAccItem[] = [
  {
    id: "bags",
    label: "BAGS",
    image: "/images/sa-bags.jpg",
    objectPosition: "object-[50%_62%]",
    href: "/category/accessories?sub=Bags",
  },
  {
    id: "accessories",
    label: "ACCESSORIES",
    image: "/images/sa-accessories.jpg",
    objectPosition: "object-[50%_55%]",
    href: "/category/accessories?sub=Accessories",
  },
];

function ShoeAccCard({ item, sizes }: { item: ShoeAccItem; sizes: string }) {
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
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/18 via-transparent to-transparent" />

      <span className="absolute bottom-4 left-4 inline-flex items-center gap-0.5 rounded-full bg-white px-4 py-1.5 text-[12px] sm:text-[13px] font-bold uppercase tracking-[0.02em] text-[#141416] shadow-sm transition group-hover:bg-[#141416] group-hover:text-white whitespace-nowrap">
        <span>{item.label}</span>
        <ChevronRight className="h-3.5 w-3.5 stroke-[2.6]" />
      </span>
    </Link>
  );
}

export function ShoesAccessoriesSection() {
  return (
    <section
      id="shoes-accessories"
      aria-label="Shoes and Accessories"
      className="py-8"
    >
      <Container>
        <div className="mb-4 flex items-end justify-between">
          <h2 className="text-[22px] sm:text-[26px] font-extrabold uppercase tracking-[-0.015em] text-[#141416]">
            Shoes &amp; Accessories
          </h2>
          <Link
            href="/category/accessories"
            className="text-xs font-semibold text-[#555555] hover:text-[#D91F26] inline-flex items-center gap-0.5"
          >
            View all <ChevronRight className="h-3.5 w-3.5" />
          </Link>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-[1fr_1fr_1.15fr] gap-3.5 lg:h-[380px] xl:h-[420px]">
          <div className="h-[300px] sm:h-[360px] lg:h-full">
            <ShoeAccCard
              item={LEFT_CARD}
              sizes="(max-width: 1024px) 100vw, 32vw"
            />
          </div>

          <div className="h-[300px] sm:h-[360px] lg:h-full">
            <ShoeAccCard
              item={MIDDLE_CARD}
              sizes="(max-width: 1024px) 100vw, 32vw"
            />
          </div>

          <div className="grid grid-cols-2 lg:grid-cols-1 lg:grid-rows-2 gap-3.5 h-[190px] sm:h-[230px] lg:h-full">
            {RIGHT_CARDS.map((card) => (
              <ShoeAccCard
                key={card.id}
                item={card}
                sizes="(max-width: 1024px) 50vw, 36vw"
              />
            ))}
          </div>
        </div>
      </Container>
    </section>
  );
}
