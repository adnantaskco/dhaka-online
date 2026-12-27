import type { Metadata } from "next";
import { OfferPage } from "@/components/OfferPage";
import { SPECIAL_OFFERS } from "@/data/offers";

export const metadata: Metadata = {
  title: `${SPECIAL_OFFERS.title} | Dhaka Online`,
  description: SPECIAL_OFFERS.description,
};

export default function SpecialOffersPage() {
  return <OfferPage offer={SPECIAL_OFFERS} slug="special-offers" />;
}
