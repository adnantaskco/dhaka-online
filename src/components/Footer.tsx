"use client";

import Link from "next/link";
import Image from "next/image";
import { Container } from "./Container";
import { BrandLogo } from "./BrandLogo";
import { useShop } from "./ShopProvider";

const SHOP_LINKS = [
  { label: "Wedding & Events", href: "/category/wedding" },
  { label: "Women's Fashion", href: "/category/women" },
  { label: "Men's Apparel", href: "/category/men" },
  { label: "Lights & Lighting", href: "/category/lighting" },
  { label: "Shoes & Bags", href: "/category/accessories" },
  { label: "Cosmetics", href: "/category/cosmetics" },
  { label: "Electronics", href: "/category/electronics" },
];

const CARE_LINKS = [
  { label: "All Products", href: "/category/all" },
  { label: "Flash Sale", href: "/flash-sale" },
  { label: "Best Sellers", href: "/category/best-sellers" },
  { label: "New Arrivals", href: "/category/new-arrivals" },
];

const COMPANY_LINKS = [
  { label: "Winter Style", href: "/category/winter-style" },
  { label: "Vintage Costumes", href: "/category/vintage-costumes" },
  { label: "Carnival Edit", href: "/category/carnival" },
  { label: "Home Decor", href: "/category/home-decor" },
  { label: "Graphic Shop", href: "/category/graphic-shop" },
];

export function Footer() {
  const { currency } = useShop();

  return (
    <footer className="bg-ink text-white border-t border-white/10">
      <Container className="py-14 grid grid-cols-2 md:grid-cols-12 gap-8">
        <div className="col-span-2 md:col-span-4 space-y-4">
          {/* The logo is partly navy, so it needs white behind it here */}
          <span className="inline-flex rounded-md bg-white px-4 py-3">
            <BrandLogo size="md" />
          </span>
          <p className="max-w-xs text-xs leading-relaxed text-white/60">
            Global direct-to-consumer lifestyle platform — reimagined for
            clarity, custom-fit confidence, and transparent international
            delivery.
          </p>
          {/* The picture has empty edges; the margins line its cards up with the text */}
          <Image
            src="/images/visacard.webp"
            alt="Payment methods: PayPal, Visa, Discover, Amex, Mastercard, Maestro, Amazon Pay, Apple Pay, Google Pay, Stripe and more"
            width={1675}
            height={608}
            sizes="320px"
            className="-ml-[17px] h-auto w-[320px] max-w-[calc(100%+34px)]"
          />
        </div>

        {[
          { heading: "Shop", links: SHOP_LINKS },
          { heading: "Collections", links: CARE_LINKS },
          { heading: "Seasonal", links: COMPANY_LINKS },
        ].map((col) => (
          <div key={col.heading} className="md:col-span-2">
            <h4 className="text-xs font-bold uppercase tracking-wider text-white/80">
              {col.heading}
            </h4>
            <ul className="mt-4 space-y-2.5 text-xs text-white/55">
              {col.links.map((link) => (
                <li key={link.label}>
                  <Link href={link.href} className="inline-block pointer-coarse:py-1 transition hover:text-white">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        ))}

        <div className="col-span-2 md:col-span-2 space-y-2">
          <h4 className="text-xs font-bold uppercase tracking-wider text-white/80">
            Currency
          </h4>
          <p className="text-xs text-white/60">
            Viewing prices in <strong className="text-white">{currency}</strong>
          </p>
          <p className="text-[11px] text-white/45 leading-relaxed">
            Demo redesign concept prepared for client review.
          </p>
        </div>
      </Container>

      <div className="border-t border-white/10">
        <Container className="flex flex-col sm:flex-row items-center justify-between gap-2 py-5 text-center text-[11px] text-white/45">
          <p>© 2026 OnlineDhaka. All rights reserved.</p>
          <p>Built with Next.js 16 &amp; Tailwind CSS v4</p>
        </Container>
      </div>
    </footer>
  );
}
