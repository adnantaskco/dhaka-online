import Link from "next/link";
import Image from "next/image";
import { TOP_CATEGORY_TILES } from "@/data/catalog";
import { CircleRail } from "./CircleRail";
import { Container } from "./Container";

export function CategoryStrip() {
  return (
    <section
      id="categories"
      aria-label="Shop by Category"
      className="pt-6 pb-8"
    >
      <Container>
        <CircleRail
          arrowClassName="top-[52px] sm:top-[62px] lg:top-[69px]"
          railClassName="gap-4 sm:gap-6 lg:gap-7 pb-2"
        >
          {TOP_CATEGORY_TILES.map((tile) => (
            <Link
              key={tile.id}
              href={`/category/${tile.slug}`}
              className="group flex w-[104px] sm:w-[124px] lg:w-[138px] shrink-0 snap-start flex-col items-center text-center focus:outline-none"
            >
              <span className="relative block h-[104px] w-[104px] sm:h-[124px] sm:w-[124px] lg:h-[138px] lg:w-[138px] overflow-hidden rounded-full bg-[#F5F5F7] ring-1 ring-black/[0.07] transition-all duration-300 group-hover:shadow-md group-hover:-translate-y-0.5 group-hover:ring-black/15">
                <Image
                  src={tile.image}
                  alt={tile.label}
                  fill
                  sizes="(max-width: 640px) 104px, (max-width: 1024px) 124px, 138px"
                  className="object-cover transition duration-500 ease-out group-hover:scale-[1.06]"
                />
              </span>

              <span className="mt-2.5 line-clamp-2 max-w-[136px] text-[13px] sm:text-[14px] leading-[1.28] tracking-[-0.01em] font-normal text-[#141416] transition-colors group-hover:text-[#D91F26]">
                {tile.label}
              </span>
            </Link>
          ))}
        </CircleRail>
      </Container>
    </section>
  );
}
