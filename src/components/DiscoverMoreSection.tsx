import Link from "next/link";
import Image from "next/image";
import { Container } from "./Container";

interface DiscoverItem {
  id: string;
  label: string;
  image?: string;
  objectPosition?: string;
  badgeType?: "best-sellers" | "new-in";
  href: string;
}

const DISCOVER_ITEMS: DiscoverItem[] = [
  {
    id: "carnival-costumes",
    label: "Carnival Costumes",
    image: "/images/disc-carnival.jpg",
    href: "/category/carnival",
  },
  {
    id: "outdoor-lighting",
    label: "Outdoor Lighting",
    image: "/images/disc-outdoor.jpg",
    href: "/category/lighting?sub=Outdoor%20Lighting",
  },
  {
    id: "waffle-knit",
    label: "Waffle Knit",
    image: "/images/disc-waffle-knit.jpg",
    href: "/category/men?sub=Polos",
  },
  {
    id: "womens-boots",
    label: "Women's Boots",
    image: "/images/disc-boots.jpg",
    href: "/category/accessories?sub=Women's%20Shoes",
  },
  {
    id: "mens-leather-shoes",
    label: "Men's Leather Shoes",
    image: "/images/disc-leather-shoes.jpg",
    objectPosition: "object-[60%_50%]",
    href: "/category/accessories?sub=Men's%20Shoes",
  },
  {
    id: "pets",
    label: "Pets",
    image: "/images/disc-pets.jpg",
    objectPosition: "object-[50%_40%]",
    href: "/category/all",
  },
  {
    id: "special-occasion-dresses",
    label: "Special Occasion Dresses",
    image: "/images/prod-dress-silk.jpg",
    objectPosition: "object-[50%_20%]",
    href: "/category/wedding?sub=Evening%20Dress",
  },
  {
    id: "waterproof-home",
    label: "Waterproof Home",
    image: "/images/disc-home.jpg",
    href: "/category/home-decor",
  },
  {
    id: "figure-skating",
    label: "Figure Skating",
    image: "/images/disc-skating.jpg",
    objectPosition: "object-[50%_30%]",
    href: "/category/women",
  },
  {
    id: "st-patricks-day",
    label: "St.Patrick's Day",
    image: "/images/disc-stpatricks.jpg",
    href: "/category/carnival",
  },
  {
    id: "best-sellers",
    label: "Best Sellers",
    badgeType: "best-sellers",
    href: "/category/best-sellers",
  },
  {
    id: "new-in",
    label: "New In",
    badgeType: "new-in",
    href: "/category/new-arrivals",
  },
];

export function DiscoverMoreSection() {
  return (
    <section
      id="discover-more"
      aria-label="Discover More"
      className="py-12"
    >
      <Container>
        <h2 className="mb-8 text-center text-[24px] sm:text-[28px] font-extrabold tracking-[-0.02em] text-[#141416]">
          Discover More
        </h2>

        <div className="grid grid-cols-3 sm:grid-cols-4 lg:grid-cols-6 gap-x-4 gap-y-8 sm:gap-x-6 sm:gap-y-10 justify-items-center">
          {DISCOVER_ITEMS.map((item) => (
            <Link
              key={item.id}
              href={item.href}
              className="group flex flex-col items-center text-center focus:outline-none"
            >
              {item.badgeType === "best-sellers" ? (
                <span
                  className="relative flex h-[84px] w-[84px] min-[375px]:h-[96px] min-[375px]:w-[96px] sm:h-[130px] sm:w-[130px] xl:h-[148px] xl:w-[148px] flex-col items-center justify-center overflow-hidden rounded-full text-center shadow-xs transition duration-300 group-hover:scale-[1.05] group-hover:shadow-md"
                  style={{
                    background:
                      "repeating-linear-gradient(90deg, #8B1115 0px, #8B1115 10px, #9E181D 10px, #9E181D 20px)",
                  }}
                >
                  <span className="font-serif text-[16px] sm:text-[22px] xl:text-[25px] font-semibold leading-[1.02] tracking-wide text-[#F3D27A]">
                    BEST
                    <br />
                    SELLERS
                  </span>
                  <span className="mt-1 text-[10px] text-[#F3D27A]/80">✦</span>
                </span>
              ) : item.badgeType === "new-in" ? (
                <span
                  className="relative flex h-[84px] w-[84px] min-[375px]:h-[96px] min-[375px]:w-[96px] sm:h-[130px] sm:w-[130px] xl:h-[148px] xl:w-[148px] items-center justify-center overflow-hidden rounded-full text-center shadow-xs transition duration-300 group-hover:scale-[1.05] group-hover:shadow-md"
                  style={{
                    background:
                      "linear-gradient(180deg, #F6CDD3 0%, #FAF6DF 52%, #DCEAD3 100%)",
                  }}
                >
                  <span className="font-serif text-[18px] sm:text-[24px] xl:text-[27px] font-semibold tracking-wide text-[#2A7E19]">
                    NEW IN
                  </span>
                </span>
              ) : (
                <span className="relative block h-[84px] w-[84px] min-[375px]:h-[96px] min-[375px]:w-[96px] sm:h-[130px] sm:w-[130px] xl:h-[148px] xl:w-[148px] overflow-hidden rounded-full bg-[#F4F4F6] transition duration-300 group-hover:scale-[1.05] group-hover:shadow-md">
                  {item.image && (
                    <Image
                      src={item.image}
                      alt={item.label}
                      fill
                      sizes="(max-width: 640px) 96px, (max-width: 1280px) 130px, 148px"
                      className={`object-cover ${
                        item.objectPosition ?? "object-center"
                      } transition duration-500 ease-out group-hover:scale-105`}
                    />
                  )}
                </span>
              )}

              <span className="mt-3 max-w-[150px] text-[12px] sm:text-[14px] leading-[1.3] font-normal text-[#1A1A1A] transition-colors group-hover:text-[#D91F26]">
                {item.label}
              </span>
            </Link>
          ))}
        </div>
      </Container>
    </section>
  );
}
