"use client";

import { useEffect, useRef, useState } from "react";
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
import { useShop } from "./ShopProvider";

const LINKS: { label: string; href: string; icon: LucideIcon }[] = [
  { label: "Flash Sales", href: "/category/flash-sale", icon: ShoppingBag },
  { label: "Special Offers", href: "/category/special-offers", icon: Tag },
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
export function QuickMenu({ onOpen }: { onOpen: () => void }) {
  const [open, setOpen] = useState(false);
  const rootRef = useRef<HTMLDivElement>(null);
  const buttonRef = useRef<HTMLButtonElement>(null);
  const hovering = useRef(false);

  useEffect(() => {
    if (!open) return;
    function onPointerDown(e: PointerEvent) {
      if (!rootRef.current?.contains(e.target as Node)) setOpen(false);
    }
    function onKeyDown(e: KeyboardEvent) {
      if (e.key !== "Escape") return;
      if (rootRef.current?.contains(document.activeElement)) {
        buttonRef.current?.focus();
      }
      setOpen(false);
    }
    document.addEventListener("pointerdown", onPointerDown);
    document.addEventListener("keydown", onKeyDown);
    return () => {
      document.removeEventListener("pointerdown", onPointerDown);
      document.removeEventListener("keydown", onKeyDown);
    };
  }, [open]);

  function show() {
    onOpen();
    setOpen(true);
  }

  return (
    <div
      ref={rootRef}
      className="relative hidden lg:block"
      onPointerEnter={(e) => {
        if (e.pointerType !== "mouse") return;
        hovering.current = true;
        show();
      }}
      onPointerLeave={(e) => {
        if (e.pointerType !== "mouse") return;
        hovering.current = false;
        setOpen(false);
      }}
      onBlur={(e) => {
        if (e.relatedTarget && !e.currentTarget.contains(e.relatedTarget)) {
          setOpen(false);
        }
      }}
    >
      <button
        ref={buttonRef}
        type="button"
        aria-expanded={open}
        aria-controls="quick-menu"
        // Hover has already opened it, so a mouse click must not close it again
        onClick={() => (open && !hovering.current ? setOpen(false) : show())}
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
