"use client";

import Link from "next/link";
import {
  ChevronDown,
  LucideIcon,
  Mail,
  MessageCircle,
  ShoppingBag,
  Tag,
} from "lucide-react";
import { ORDER_PHONE, whatsAppUrl } from "@/lib/contact";
import { useHoverMenu } from "@/lib/useHoverMenu";
import { useShop } from "./ShopProvider";

const LINKS: { label: string; href: string; icon: LucideIcon }[] = [
  { label: "Flash Sales", href: "/flash-sale", icon: ShoppingBag },
  { label: "Special Offers", href: "/special-offers", icon: Tag },
];

const CONTACTS: { label: string; href: string; icon: LucideIcon }[] = [
  {
    label: "WhatsApp",
    href: whatsAppUrl("Hello Dhaka Online, I have a question."),
    icon: MessageCircle,
  },
  { label: "Contact Us", href: `tel:${ORDER_PHONE}`, icon: Mail },
];

interface QuickMenuLinksProps {
  itemClassName: string;
  onSelect: () => void;
}

/** The menu's links, shared by the desktop dropdown and the mobile menu. */
export function QuickMenuLinks({
  itemClassName,
  onSelect,
}: QuickMenuLinksProps) {
  const { showToast } = useShop();
  const iconClass = "h-[18px] w-[18px] shrink-0 text-[#D91F26]";

  return (
    <>
      {LINKS.map(({ label, href, icon: Icon }) => (
        <Link
          key={label}
          href={href}
          onClick={onSelect}
          className={itemClassName}
        >
          <Icon className={iconClass} />
          {label}
        </Link>
      ))}
      {CONTACTS.map(({ label, href, icon: Icon }) => (
        <a
          key={label}
          href={href}
          target={href.startsWith("https:") ? "_blank" : undefined}
          rel="noopener"
          onClick={(e) => {
            if (!ORDER_PHONE) {
              e.preventDefault();
              showToast("Our contact number isn't set up yet");
            }
            onSelect();
          }}
          className={itemClassName}
        >
          <Icon className={iconClass} />
          {label}
        </a>
      ))}
    </>
  );
}

/** Header button that opens on hover, and on click for touch and keyboard. */
export function QuickMenu() {
  const { open, setOpen, rootRef, buttonRef, rootHandlers, onButtonClick } =
    useHoverMenu();

  return (
    <div
      ref={rootRef}
      className="relative hidden lg:block"
      {...rootHandlers}
    >
      <button
        ref={buttonRef}
        type="button"
        aria-expanded={open}
        aria-controls="quick-menu"
        onClick={onButtonClick}
        className="inline-flex h-9 cursor-pointer items-center gap-2 rounded-full bg-[#D91F26] px-4 text-[13px] font-bold text-white shadow-md transition hover:bg-[#B8181E]"
      >
        Menu
        <ChevronDown
          className={`h-4 w-4 transition-transform motion-reduce:transition-none ${
            open ? "rotate-180" : ""
          }`}
        />
      </button>

      {/* The padding bridges the gap, so moving down to the list keeps it open */}
      {open && (
        <div id="quick-menu" className="absolute right-0 top-full z-50 pt-2">
          <div className="w-56 rounded-2xl border border-[#E5E5E5] bg-white p-1.5 shadow-xl">
            <QuickMenuLinks
              onSelect={() => setOpen(false)}
              itemClassName="flex items-center gap-3 rounded-xl px-3 py-2.5 text-[13.5px] font-semibold text-[#141416] transition hover:bg-[#FDF0F0] hover:text-[#D91F26]"
            />
          </div>
        </div>
      )}
    </div>
  );
}
