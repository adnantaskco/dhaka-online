import Image from "next/image";
import Link from "next/link";
import { productHref } from "@/data/catalog";
import { Offer } from "@/data/offers";
import { FlashCountdown } from "./FlashCountdown";

const THEMES = {
  red: { banner: "bg-[#D91F26]", eyebrow: "text-white" },
  dark: { banner: "bg-[#141416]", eyebrow: "text-[#F7B519]" },
};

export function OfferBanner({ offer }: { offer: Offer }) {
  const theme = THEMES[offer.theme];

  return (
    <section
      aria-label={offer.title}
      className={`grid items-center gap-6 px-5 py-7 text-white sm:px-8 md:grid-cols-2 md:gap-8 lg:px-14 lg:py-10 ${theme.banner}`}
    >
      <div>
        <p className={`text-[13px] font-semibold ${theme.eyebrow}`}>
          {offer.eyebrow}
        </p>
        <h1 className="mt-1.5 text-[34px] font-extrabold leading-none tracking-[-0.03em] sm:text-[44px] lg:text-[60px]">
          {offer.title}
        </h1>
        <p className="mt-3 text-[20px] font-bold sm:text-[24px]">
          {offer.headline}
        </p>
        <p className="mt-1.5 max-w-md text-[14px] leading-relaxed text-white/90">
          {offer.description}
        </p>
        {offer.isFlash && (
          <div className="mt-5 flex flex-wrap items-center gap-3">
            <span className="text-[13px] font-medium">Ends in</span>
            <FlashCountdown
              className="text-[18px] font-bold"
              boxClassName="rounded-[2px] bg-white px-2 py-1 text-[#141416]"
            />
          </div>
        )}
      </div>

      <div className="grid grid-cols-3 gap-2.5 sm:gap-4">
        {offer.bannerProducts.map((product) => (
          <Link
            key={product.id}
            href={productHref(product)}
            className="group relative block aspect-[3/4] overflow-hidden bg-[#F4F4F5] outline-offset-2 focus-visible:outline-2 focus-visible:outline-white"
          >
            <Image
              src={product.image}
              alt={product.name}
              fill
              loading="eager"
              sizes="(max-width: 768px) 33vw, 220px"
              className="object-cover transition duration-500 ease-out group-hover:scale-[1.03]"
            />
          </Link>
        ))}
      </div>
    </section>
  );
}
