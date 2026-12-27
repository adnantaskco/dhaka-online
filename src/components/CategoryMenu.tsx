"use client";

import { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { ChevronDown, ChevronRight, LayoutGrid } from "lucide-react";
import { formatPrice, productHref } from "@/data/catalog";
import { COLLECTIONS, DEPARTMENTS } from "@/data/departments";
import { useHoverMenu } from "@/lib/useHoverMenu";
import { useShop } from "./ShopProvider";

/** "All Categories": departments on the left, what each one sells on the right. */
export function CategoryMenu() {
  const { currency } = useShop();
  const { open, setOpen, rootRef, buttonRef, rootHandlers, onButtonClick } =
    useHoverMenu();
  const [activeSlug, setActiveSlug] = useState(DEPARTMENTS[0].slug);
  const active =
    DEPARTMENTS.find((d) => d.slug === activeSlug) ?? DEPARTMENTS[0];
  const close = () => setOpen(false);

  return (
    <div ref={rootRef} className="relative h-full shrink-0" {...rootHandlers}>
      <button
        ref={buttonRef}
        type="button"
        aria-expanded={open}
        aria-controls="category-menu"
        onClick={onButtonClick}
        className="flex h-full w-[206px] cursor-pointer items-center gap-2.5 bg-[#141416] px-4 text-[13.5px] font-bold text-white transition hover:bg-[#2A2A2E] xl:w-[230px]"
      >
        <LayoutGrid className="h-[18px] w-[18px] shrink-0" />
        All Categories
        <ChevronDown
          className={`ml-auto h-4 w-4 transition-transform motion-reduce:transition-none ${
            open ? "rotate-180" : ""
          }`}
        />
      </button>

      {open && (
        <div
          id="category-menu"
          className="absolute left-0 top-full z-50 flex max-h-[calc(100dvh-130px)] w-[900px] overflow-y-auto border border-[#E5E5E5] bg-white shadow-xl xl:w-[1040px]"
        >
          <ul className="w-[206px] shrink-0 border-r border-[#EAEAEA] bg-[#FAFAFB] py-2 xl:w-[230px]">
            {DEPARTMENTS.map(({ slug, label, icon: Icon }) => {
              const isActive = slug === active.slug;
              return (
                <li key={slug}>
                  <Link
                    href={`/category/${slug}`}
                    onClick={close}
                    onPointerEnter={() => setActiveSlug(slug)}
                    onFocus={() => setActiveSlug(slug)}
                    className={`flex items-center gap-3 px-4 py-2.5 text-[13.5px] font-medium transition ${
                      isActive ? "bg-white text-[#D91F26]" : "text-[#222222]"
                    }`}
                  >
                    <Icon className="h-[18px] w-[18px] shrink-0 stroke-[1.7]" />
                    {label}
                    <ChevronRight className="ml-auto h-3.5 w-3.5 opacity-60" />
                  </Link>
                </li>
              );
            })}
          </ul>

          <div className="flex min-w-0 flex-1 flex-col p-6">
            <div className="flex items-center justify-between gap-4">
              <p className="text-[17px] font-bold tracking-tight text-[#141416]">
                {active.label}
              </p>
              <Link
                href={`/category/${active.slug}`}
                onClick={close}
                aria-label={`Shop all ${active.label}`}
                className="inline-flex items-center gap-0.5 text-xs font-semibold text-[#D91F26] hover:underline"
              >
                Shop all <ChevronRight className="h-3.5 w-3.5" />
              </Link>
            </div>

            <ul className="mt-3 flex flex-wrap gap-2">
              {active.types.map((type) => (
                <li key={type}>
                  <Link
                    href={`/category/${active.slug}?sub=${encodeURIComponent(type)}`}
                    onClick={close}
                    className="inline-block rounded-full border border-[#E0E0E4] px-3.5 py-1.5 text-[12.5px] text-[#222222] transition hover:border-[#D91F26] hover:text-[#D91F26]"
                  >
                    {type}
                  </Link>
                </li>
              ))}
            </ul>

            <ul className="mt-5 grid grid-cols-4 gap-4">
              {active.preview.map((product) => (
                <li key={product.id}>
                  <Link
                    href={productHref(product)}
                    onClick={close}
                    className="group block"
                  >
                    <span className="relative block aspect-square overflow-hidden bg-[#F4F4F5]">
                      <Image
                        src={product.image}
                        alt=""
                        fill
                        sizes="180px"
                        className="object-cover transition duration-500 ease-out group-hover:scale-[1.04]"
                      />
                    </span>
                    <span className="mt-2 block truncate text-[12.5px] text-[#222222] group-hover:text-[#D91F26]">
                      {product.name}
                    </span>
                    <span className="block text-[13px] font-bold text-[#141416]">
                      {formatPrice(product.price, currency)}
                    </span>
                  </Link>
                </li>
              ))}
            </ul>

            <div className="mt-auto pt-5 text-[12.5px]">
              <div className="flex flex-wrap items-center gap-x-5 gap-y-2 border-t border-[#EAEAEA] pt-4">
                <span className="font-bold text-[#141416]">Collections</span>
                {COLLECTIONS.map(({ slug, label }) => (
                  <Link
                    key={slug}
                    href={`/category/${slug}`}
                    onClick={close}
                    className="text-[#55555E] transition hover:text-[#D91F26]"
                  >
                    {label}
                  </Link>
                ))}
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
