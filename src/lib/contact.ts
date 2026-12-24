/**
 * Phone number for "Order on WhatsApp" and "Call for Order", with country
 * code, e.g. "+8801XXXXXXXXX". While empty, the buttons say it isn't set up.
 */
export const ORDER_PHONE = "";

export function whatsAppUrl(message: string) {
  const digits = ORDER_PHONE.replace(/\D/g, "");
  return `https://wa.me/${digits}?text=${encodeURIComponent(message)}`;
}
