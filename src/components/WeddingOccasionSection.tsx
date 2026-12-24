import Link from "next/link";
import Image from "next/image";
import { ChevronRight } from "lucide-react";
import { Container } from "./Container";

const OCCASION_CARDS = [
  {
    id: "bride",
    label: "For the Bride",
    image: "/images/wo-bride.jpg",
    alt: "Bride in a long-sleeve white gown and veil holding a bouquet",
    objectPosition: "object-[40%_50%]",
    href: "/category/wedding?sub=Wedding%20Gown",
  },
  {
    id: "mom",
    label: "For Mom",
    image: "/images/wo-mom.jpg",
    alt: "Mother of the bride in a gold embellished dress",
    objectPosition: "object-center",
    href: "/category/wedding?sub=Evening%20Dress",
  },
  {
    id: "guests",
    label: "For Guests",
    image: "/images/wo-guests.jpg",
    alt: "Wedding guest in a draped light blue dress",
    objectPosition: "object-[60%_50%]",
    href: "/category/wedding?sub=Evening%20Wear",
  },
  {
    id: "groom",
    label: "Groom & Groomsmen",
    image: "/images/wo-groom.jpg",
    alt: "Groom in a navy velvet suit",
    objectPosition: "object-center",
    href: "/category/men?sub=Outerwear",
  },
];

export function WeddingOccasionSection() {
  return (
    <section
      id="wedding-occasion"
      aria-label="Wedding and Occasion"
      className="py-8"
    >
      <Container>
        <div className="mb-4 flex items-end justify-between gap-3">
          <h2 className="text-[22px] sm:text-[26px] font-extrabold uppercase tracking-[-0.015em] text-[#141416]">
            Wedding &amp; Occasion
          </h2>
          <Link
            href="/category/wedding"
            className="shrink-0 text-xs font-semibold text-[#555555] hover:text-[#D91F26] inline-flex items-center gap-0.5"
          >
            View all <ChevronRight className="h-3.5 w-3.5" />
          </Link>
        </div>

        <div className="grid grid-cols-2 lg:grid-cols-4 gap-2.5">
          {OCCASION_CARDS.map((card) => (
            <Link
              key={card.id}
              href={card.href}
              className="group relative block aspect-[331/354] overflow-hidden bg-[#ECEAE6]"
            >
              <Image
                src={card.image}
                alt={card.alt}
                fill
                sizes="(max-width: 1024px) 50vw, 25vw"
                className={`object-cover ${card.objectPosition} transition duration-700 ease-out group-hover:scale-[1.04]`}
              />
              <span className="absolute bottom-3 sm:bottom-7 left-1/2 inline-flex -translate-x-1/2 items-center gap-0.5 whitespace-nowrap rounded-full bg-white px-2 min-[375px]:px-2.5 sm:px-4 py-1.5 text-[10px] sm:text-[13px] xl:text-[15px] font-bold uppercase tracking-[-0.01em] text-[#141416] shadow-sm transition group-hover:bg-[#141416] group-hover:text-white">
                {card.label}
                <ChevronRight className="hidden min-[375px]:block h-3.5 w-3.5 stroke-[2.6]" />
              </span>
            </Link>
          ))}
        </div>
      </Container>
    </section>
  );
}
