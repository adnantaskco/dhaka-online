import Link from "next/link";
import Image from "next/image";
import { TOP_CATEGORY_TILES } from "@/data/catalog";
import { Container } from "./Container";

export function CategoryStrip() {
  return (
    <section
      id="categories"
      aria-label="Shop by Category"
      className="pt-6 pb-8"
    >
      <Container>
        <div className="flex items-start gap-5 overflow-x-auto no-scrollbar pb-2 lg:grid lg:grid-cols-8 lg:gap-4 xl:gap-6 lg:overflow-visible lg:pb-0">
          {TOP_CATEGORY_TILES.map((tile) => (
            <Link
              key={tile.id}
              href={`/category/${tile.slug}`}
              className="group flex shrink-0 flex-col items-center text-center focus:outline-none lg:w-full"
            >
              <span className="relative block h-[116px] w-[116px] sm:h-[138px] sm:w-[138px] lg:aspect-square lg:h-auto lg:w-full overflow-hidden rounded-full bg-[#F5F5F7] ring-1 ring-black/[0.07] transition-all duration-300 group-hover:shadow-md group-hover:-translate-y-0.5 group-hover:ring-black/15">
                <Image
                  src={tile.image}
                  alt={tile.label}
                  fill
                  sizes="(max-width: 640px) 116px, (max-width: 1024px) 138px, 168px"
                  className="object-cover transition duration-500 ease-out group-hover:scale-[1.05]"
                />
              </span>

              <span className="mt-3 max-w-[140px] text-[14px] sm:text-[15.5px] lg:text-[14px] xl:text-[15.5px] leading-[1.25] tracking-[-0.01em] font-normal text-[#141416] transition-colors group-hover:text-[#D91F26]">
                {tile.label}
              </span>
            </Link>
          ))}
        </div>
      </Container>
    </section>
  );
}
