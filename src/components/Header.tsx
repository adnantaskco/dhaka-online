"use client";

import { useState, useRef, useEffect } from "react";
import Link from "next/link";
import Image from "next/image";
import {
  Smartphone,
  User,
  ShoppingCart,
  Menu,
  X,
  QrCode,
  Check,
  Zap,
} from "lucide-react";
import { Container } from "./Container";
import { BrandLogo } from "./BrandLogo";
import { CategoryMenu } from "./CategoryMenu";
import { HeaderSearch } from "./HeaderSearch";
import { QuickMenu, QuickMenuLinks } from "./QuickMenu";
import { useShop } from "./ShopProvider";
import {
  CURRENCIES,
  CurrencyCode,
  TOP_CATEGORY_TILES,
} from "@/data/catalog";
import { COLLECTIONS, DEPARTMENTS } from "@/data/departments";

interface HeaderProps {
  activeSlug?: string;
}

function RegionFlag({ code }: { code: CurrencyCode }) {
  if (code === "EUR") {
    return (
      <span className="inline-flex h-[13px] w-[19px] shrink-0 items-center justify-center rounded-[1px] bg-[#003399] text-[8px] font-bold text-[#FFCC00] leading-none">
        ★
      </span>
    );
  }
  if (code === "GBP") {
    return (
      <span
        className="inline-block h-[13px] w-[19px] shrink-0 rounded-[1px] border border-black/10"
        style={{
          background:
            "linear-gradient(to right, transparent 40%, #C8102E 40%, #C8102E 60%, transparent 60%), linear-gradient(to bottom, transparent 40%, #C8102E 40%, #C8102E 60%, transparent 60%), #012169",
        }}
      />
    );
  }
  if (code === "BDT") {
    return (
      <span className="inline-flex h-[13px] w-[19px] shrink-0 items-center justify-center rounded-[1px] bg-[#006A4E]">
        <span className="h-[6px] w-[6px] rounded-full bg-[#F42A41]" />
      </span>
    );
  }
  return (
    <span
      className="relative inline-block h-[13px] w-[19px] shrink-0 overflow-hidden rounded-[1px] border border-black/10"
      style={{
        background:
          "repeating-linear-gradient(to bottom, #B22234 0px, #B22234 1.8px, #FFFFFF 1.8px, #FFFFFF 3.6px)",
      }}
      aria-hidden="true"
    >
      <span className="absolute left-0 top-0 h-[7px] w-[9px] bg-[#3C3B6E]" />
    </span>
  );
}

export function Header({ activeSlug }: HeaderProps) {
  const {
    currency,
    setCurrency,
    cartCount,
    openCart,
  } = useShop();

  const [currencyOpen, setCurrencyOpen] = useState(false);
  const [appPopoverOpen, setAppPopoverOpen] = useState(false);
  const [signInOpen, setSignInOpen] = useState(false);
  const [signedInEmail, setSignedInEmail] = useState<string | null>(null);
  const [emailInput, setEmailInput] = useState("");
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const currencyRef = useRef<HTMLDivElement>(null);
  const appRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    function handleOutside(e: MouseEvent) {
      if (
        currencyRef.current &&
        !currencyRef.current.contains(e.target as Node)
      ) {
        setCurrencyOpen(false);
      }
      if (appRef.current && !appRef.current.contains(e.target as Node)) {
        setAppPopoverOpen(false);
      }
    }
    document.addEventListener("mousedown", handleOutside);
    return () => document.removeEventListener("mousedown", handleOutside);
  }, []);

  return (
    <>
      <header
        className="sticky top-0 z-40 bg-white border-b border-[#EAEAEA]"
      >
        {/* Row 1: Authentic Logo | Search Box | Utility Icons */}
        <Container className="flex items-center justify-between gap-4 lg:gap-7 h-[70px]">
          <div className="flex items-center gap-2.5 shrink-0">
            <button
              type="button"
              onClick={() => setMobileMenuOpen((v) => !v)}
              className="lg:hidden rounded p-1.5 text-[#141416] hover:bg-[#F5F5F7] cursor-pointer"
              aria-label="Toggle navigation menu"
            >
              {mobileMenuOpen ? (
                <X className="h-5 w-5" />
              ) : (
                <Menu className="h-5 w-5" />
              )}
            </button>

            <Link href="/" aria-label="Dhaka Online home" className="py-1">
              <BrandLogo size="lg" />
            </Link>
          </div>

          <HeaderSearch className="mx-auto hidden min-w-0 max-w-[620px] flex-1 md:block" />

          {/* Right Utility Actions */}
          <div className="flex items-center gap-3 sm:gap-4 xl:gap-6 shrink-0 text-[#1A1A1A]">
            <div ref={appRef} className="relative hidden xl:block">
              <button
                type="button"
                onClick={() => setAppPopoverOpen((o) => !o)}
                className="inline-flex items-center gap-2 text-left transition hover:text-[#D91F26] cursor-pointer"
              >
                <Smartphone className="h-[22px] w-[22px] stroke-[1.4] shrink-0" />
                <span className="flex flex-col text-[11.5px] leading-[1.2] font-normal">
                  <span>APP Only! Get</span>
                  <span>Up To 60% Off</span>
                </span>
              </button>

              {appPopoverOpen && (
                <div className="absolute right-0 mt-2 w-56 rounded-[3px] border border-[#E5E5E5] bg-white p-4 text-center shadow-xl z-50">
                  <div className="mx-auto flex h-24 w-24 items-center justify-center rounded border border-[#EAEAEA] bg-[#FAFAFA] text-[#141416]">
                    <QrCode className="h-16 w-16 stroke-[1.2]" />
                  </div>
                  <p className="mt-3 text-xs font-semibold text-[#141416]">
                    Scan to get the App
                  </p>
                  <p className="mt-1 text-[11px] text-[#63636B]">
                    Unlock extra app-only flash deals &amp; order tracking.
                  </p>
                </div>
              )}
            </div>

            <div ref={currencyRef} className="relative hidden sm:block">
              <button
                type="button"
                onClick={() => setCurrencyOpen((o) => !o)}
                className="inline-flex items-center gap-1.5 text-[12px] font-normal tracking-tight text-[#1A1A1A] transition hover:text-[#D91F26] cursor-pointer"
                aria-label="Select language and currency"
              >
                <RegionFlag code={currency} />
                <span>EN</span>
                <span className="text-[#CCCCCC]">|</span>
                <span>{currency}</span>
              </button>

              {currencyOpen && (
                <div className="absolute right-0 mt-2 w-48 rounded-[3px] border border-[#E5E5E5] bg-white p-1.5 shadow-xl z-50">
                  <p className="px-2.5 py-1.5 text-[10px] font-semibold uppercase tracking-wider text-[#63636B]">
                    Region &amp; Currency
                  </p>
                  {(Object.keys(CURRENCIES) as CurrencyCode[]).map((code) => {
                    const cfg = CURRENCIES[code];
                    return (
                      <button
                        key={code}
                        type="button"
                        onClick={() => {
                          setCurrency(code);
                          setCurrencyOpen(false);
                        }}
                        className={`flex w-full items-center justify-between px-2.5 py-2 text-xs transition cursor-pointer ${
                          currency === code
                            ? "bg-[#F5F5F7] font-semibold text-[#D91F26]"
                            : "hover:bg-[#F5F5F7]"
                        }`}
                      >
                        <span className="inline-flex items-center gap-2">
                          <RegionFlag code={code} />
                          <span>{cfg.country}</span>
                        </span>
                        <span className="text-[#63636B]">
                          {code} ({cfg.symbol})
                        </span>
                      </button>
                    );
                  })}
                </div>
              )}
            </div>

            <button
              type="button"
              onClick={() => setSignInOpen(true)}
              aria-label={signedInEmail ? "Account" : "Sign in"}
              className="hidden sm:inline-flex items-center gap-1.5 text-[12px] font-medium text-[#1A1A1A] transition hover:text-[#D91F26] cursor-pointer"
            >
              <User className="h-[20px] w-[20px] stroke-[1.4]" />
              <span className="md:hidden lg:inline">
                {signedInEmail ? "Account" : "Sign in"}
              </span>
            </button>

            <button
              type="button"
              onClick={openCart}
              className="relative inline-flex items-center gap-1.5 pointer-coarse:py-2 text-[12px] font-medium text-[#1A1A1A] transition hover:text-[#D91F26] cursor-pointer"
              aria-label="Open shopping cart"
            >
              <span className="relative">
                <ShoppingCart className="h-[21px] w-[21px] stroke-[1.45]" />
                {cartCount > 0 && (
                  <span className="absolute -right-2 -top-1.5 flex h-4 min-w-4 items-center justify-center rounded-full bg-[#D91F26] px-1 text-[9px] font-bold text-white leading-none">
                    {cartCount}
                  </span>
                )}
              </span>
              <span className="hidden sm:inline md:hidden lg:inline">Cart</span>
            </button>

            <QuickMenu />
          </div>
        </Container>

        {/* Phones: search stays in reach without opening the menu */}
        {!mobileMenuOpen && (
          <HeaderSearch className="px-4 pb-3 sm:px-6 md:hidden" />
        )}

        {/* Row 2: every department, then the deals */}
        <nav
          aria-label="Departments"
          className="hidden border-t border-[#EAEAEA] bg-white lg:block"
        >
          <Container className="flex h-[44px] items-center gap-4 xl:gap-7">
            <CategoryMenu />
            <div className="no-scrollbar flex min-w-0 flex-1 items-center gap-4 overflow-x-auto xl:gap-6">
              {DEPARTMENTS.map(({ slug, label }) => (
                <Link
                  key={slug}
                  href={`/category/${slug}`}
                  aria-current={activeSlug === slug ? "page" : undefined}
                  className={`shrink-0 whitespace-nowrap text-[12.5px] transition xl:text-[13.5px] ${
                    activeSlug === slug
                      ? "font-semibold text-[#D91F26]"
                      : "font-medium text-[#222222] hover:text-[#D91F26]"
                  }`}
                >
                  {label.replace("'s Fashion", "")}
                </Link>
              ))}
            </div>
            <Link
              href="/category/new-arrivals"
              className="hidden shrink-0 whitespace-nowrap text-[13.5px] font-medium text-[#222222] transition hover:text-[#D91F26] min-[1400px]:block"
            >
              New Arrivals
            </Link>
            <Link
              href="/special-offers"
              aria-current={activeSlug === "special-offers" ? "page" : undefined}
              className={`hidden shrink-0 whitespace-nowrap text-[13.5px] transition hover:text-[#D91F26] xl:block ${
                activeSlug === "special-offers"
                  ? "font-semibold text-[#D91F26]"
                  : "font-medium text-[#222222]"
              }`}
            >
              Special Offers
            </Link>
            <Link
              href="/flash-sale"
              aria-current={activeSlug === "flash-sale" ? "page" : undefined}
              className="inline-flex shrink-0 items-center gap-1 whitespace-nowrap text-[12.5px] font-bold text-[#D91F26] transition hover:text-[#B8181E] xl:text-[13.5px]"
            >
              <Zap className="h-4 w-4 fill-current" />
              Flash Sale
            </Link>
          </Container>
        </nav>

        {/* Mobile Menu */}
        {mobileMenuOpen && (
          <div className="lg:hidden max-h-[calc(100dvh-71px)] overflow-y-auto border-t border-[#EAEAEA] bg-white px-4 pb-5 pt-4 space-y-4">
            <div className="grid grid-cols-2 gap-2">
              <QuickMenuLinks
                onSelect={() => setMobileMenuOpen(false)}
                itemClassName="flex items-center gap-2 rounded-[2px] bg-[#FDF0F0] px-3 py-2.5 text-xs font-semibold text-[#141416]"
              />
            </div>
            <div>
              <p className="mb-2.5 text-[11px] font-bold uppercase tracking-[0.06em] text-[#63636B]">
                Departments
              </p>
              <div className="grid grid-cols-2 gap-2">
                {DEPARTMENTS.map(({ slug, label, icon: Icon }) => (
                  <Link
                    key={slug}
                    href={`/category/${slug}`}
                    onClick={() => setMobileMenuOpen(false)}
                    className="flex items-center gap-2.5 rounded-[2px] border border-[#EAEAEA] px-3 py-3 text-xs font-semibold text-[#141416] hover:border-[#D91F26]"
                  >
                    <Icon className="h-[18px] w-[18px] shrink-0 stroke-[1.7] text-[#D91F26]" />
                    {label}
                  </Link>
                ))}
              </div>
            </div>

            <div className="flex flex-wrap gap-2">
              {[{ slug: "all", label: "All Products" }, ...COLLECTIONS].map(
                ({ slug, label }) => (
                  <Link
                    key={slug}
                    href={`/category/${slug}`}
                    onClick={() => setMobileMenuOpen(false)}
                    className="rounded-full border border-[#E0E0E4] px-3.5 py-2 text-xs font-medium text-[#222222] hover:border-[#D91F26]"
                  >
                    {label}
                  </Link>
                )
              )}
            </div>

            <div className="border-t border-[#EAEAEA] pt-4">
              <p className="mb-2.5 text-[11px] font-bold uppercase tracking-[0.06em] text-[#63636B]">
                Shop by Category
              </p>
              <div className="grid grid-cols-2 gap-2">
                {TOP_CATEGORY_TILES.map((tile) => (
                  <Link
                    key={tile.id}
                    href={`/category/${tile.slug}`}
                    onClick={() => setMobileMenuOpen(false)}
                    className="flex items-center gap-2 rounded-[2px] border border-[#F0F0F2] px-2 py-1.5 text-xs font-medium text-[#222222] hover:border-[#D91F26]"
                  >
                    <span className="relative h-7 w-7 shrink-0 overflow-hidden rounded-full bg-[#F5F5F7]">
                      <Image
                        src={tile.image}
                        alt={tile.label}
                        fill
                        sizes="28px"
                        className="object-cover"
                      />
                    </span>
                    <span className="truncate">{tile.label}</span>
                  </Link>
                ))}
              </div>
            </div>

            {/* Currency + sign in: hidden in the top bar below sm */}
            <div className="space-y-3 border-t border-[#EAEAEA] pt-4 sm:hidden">
              <div
                role="group"
                aria-label="Currency"
                className="grid grid-cols-4 gap-2"
              >
                {(Object.keys(CURRENCIES) as CurrencyCode[]).map((code) => (
                  <button
                    key={code}
                    type="button"
                    onClick={() => setCurrency(code)}
                    aria-pressed={currency === code}
                    className={`inline-flex items-center justify-center gap-1.5 rounded-[2px] border py-2.5 text-xs cursor-pointer ${
                      currency === code
                        ? "border-[#D91F26] font-semibold text-[#D91F26]"
                        : "border-[#EAEAEA] text-[#222222]"
                    }`}
                  >
                    <RegionFlag code={code} />
                    {code}
                  </button>
                ))}
              </div>
              <button
                type="button"
                onClick={() => {
                  setMobileMenuOpen(false);
                  setSignInOpen(true);
                }}
                className="flex w-full items-center justify-center gap-2 rounded-[2px] border border-[#141416] py-2.5 text-xs font-semibold text-[#141416] cursor-pointer"
              >
                <User className="h-4 w-4" />
                {signedInEmail ? "Account" : "Sign In / Register"}
              </button>
            </div>
          </div>
        )}
      </header>

      {/* Sign In Modal */}
      {signInOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Sign in"
          className="fixed inset-0 z-50 flex items-center justify-center p-4"
        >
          <div
            className="absolute inset-0 bg-black/45"
            onClick={() => setSignInOpen(false)}
          />
          <div className="relative z-10 w-full max-w-sm rounded-[4px] bg-white p-6 shadow-2xl">
            <button
              type="button"
              onClick={() => setSignInOpen(false)}
              className="absolute right-4 top-4 text-[#63636B] hover:text-[#141416] cursor-pointer"
              aria-label="Close sign in dialog"
            >
              <X className="h-4 w-4" />
            </button>
            <BrandLogo size="md" />
            {signedInEmail ? (
              <div className="mt-5 space-y-3">
                <div className="flex items-center gap-2 text-sm font-semibold text-[#0F766E]">
                  <Check className="h-4 w-4" />
                  <span>Signed in as {signedInEmail}</span>
                </div>
                <p className="text-xs text-[#63636B]">
                  Demo account preview — your bag is active.
                </p>
                <button
                  type="button"
                  onClick={() => {
                    setSignedInEmail(null);
                    setSignInOpen(false);
                  }}
                  className="w-full rounded-[2px] border border-[#141416] py-2.5 text-xs font-semibold text-[#141416] hover:bg-[#F5F5F7] cursor-pointer"
                >
                  Sign Out
                </button>
              </div>
            ) : (
              <form
                onSubmit={(e) => {
                  e.preventDefault();
                  if (emailInput.trim()) {
                    setSignedInEmail(emailInput.trim());
                    setEmailInput("");
                  }
                }}
                className="mt-5 space-y-3"
              >
                <h3 className="text-base font-bold text-[#141416]">
                  Sign In / Register
                </h3>
                <p className="text-xs text-[#63636B]">
                  Demo preview — enter any email to simulate a signed-in
                  shopper account.
                </p>
                <input
                  type="email"
                  required
                  value={emailInput}
                  onChange={(e) => setEmailInput(e.target.value)}
                  placeholder="you@example.com"
                  className="w-full rounded-[2px] border border-[#CCCCCC] px-3 py-2.5 text-sm focus:border-[#141416] focus:outline-none"
                />
                <button
                  type="submit"
                  className="w-full rounded-[2px] bg-[#D91F26] py-2.5 text-xs font-bold uppercase tracking-wider text-white transition hover:bg-[#B8181E] cursor-pointer"
                >
                  Continue
                </button>
              </form>
            )}
          </div>
        </div>
      )}
    </>
  );
}
