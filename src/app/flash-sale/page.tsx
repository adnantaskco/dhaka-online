import type { Metadata } from "next";
import { OfferPage } from "@/components/OfferPage";
import { FLASH_SALE } from "@/data/offers";

export const metadata: Metadata = {
  title: `${FLASH_SALE.title} | Dhaka Online`,
  description: FLASH_SALE.description,
};

export default function FlashSalePage() {
  return <OfferPage offer={FLASH_SALE} slug="flash-sale" />;
}
