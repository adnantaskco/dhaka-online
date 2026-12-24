import type { Metadata } from "next";
import { CheckoutClient } from "@/components/CheckoutClient";

export const metadata: Metadata = {
  title: "Checkout | Dhaka Online",
  robots: { index: false },
};

export default function CheckoutPage() {
  return <CheckoutClient />;
}
