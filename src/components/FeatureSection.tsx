"use client";

import { Banknote, CreditCard, Truck, Zap } from "lucide-react";
import { formatPrice } from "@/data/catalog";
import { FREE_SHIPPING_THRESHOLD, SHIPPING_OPTIONS } from "@/lib/pricing";
import { Container } from "./Container";
import { useShop } from "./ShopProvider";

/** What the store offers. Amounts come from the cart's own pricing rules. */
export function FeatureSection() {
  const { currency } = useShop();

  const features = [
    {
      icon: Truck,
      title: "Free delivery",
      text: `On orders of ${formatPrice(FREE_SHIPPING_THRESHOLD, currency)} or more`,
    },
    {
      icon: Zap,
      title: "Express delivery",
      text: `Get it sooner for ${formatPrice(SHIPPING_OPTIONS.express.price, currency)}`,
    },
    {
      icon: Banknote,
      title: "Cash on delivery",
      text: "Pay when your order arrives",
    },
    {
      icon: CreditCard,
      title: "Card or PayPal",
      text: "Pay online at checkout",
    },
  ];

  return (
    <section id="features" aria-label="Why shop with us" className="py-4">
      <Container>
        <ul className="grid grid-cols-2 gap-x-4 gap-y-6 border-y border-[#E8E8EC] py-6 lg:grid-cols-4 lg:gap-x-0 lg:divide-x lg:divide-[#E8E8EC]">
          {features.map(({ icon: Icon, title, text }) => (
            <li
              key={title}
              className="flex flex-col gap-2.5 sm:flex-row sm:items-center sm:gap-3.5 lg:px-6 lg:first:pl-0 lg:last:pr-0"
            >
              <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-[#FDECEC] text-[#D91F26]">
                <Icon className="h-5 w-5" aria-hidden="true" />
              </span>
              <div className="min-w-0">
                <h3 className="text-[14px] sm:text-[15px] font-bold leading-snug text-[#141416]">
                  {title}
                </h3>
                <p className="mt-0.5 text-[12.5px] sm:text-[13px] leading-snug text-[#63636B]">
                  {text}
                </p>
              </div>
            </li>
          ))}
        </ul>
      </Container>
    </section>
  );
}
