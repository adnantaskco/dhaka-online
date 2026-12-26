"use client";

import { useState, useRef, useEffect } from "react";
import Link from "next/link";
import Image from "next/image";
import { useRouter } from "next/navigation";
import {
  Search,
  Smartphone,
  User,
  ShoppingCart,
  Menu,
  X,
  ArrowRight,
  QrCode,
  Check,
} from "lucide-react";
import { Container } from "./Container";
import { BrandLogo } from "./BrandLogo";
import { QuickMenu, QuickMenuLinks } from "./QuickMenu";
import { useShop } from "./ShopProvider";
import {
  CURRENCIES,
  CurrencyCode,
  MEGA_MENUS,
  PRODUCTS,
  TOP_CATEGORY_TILES,
  formatPrice,
  productHref,
} from "@/data/catalog";

interface HeaderProps {
  activeSlug?: string;
}

const NAV_LINKS: {
  slug: string;
  label: string;
}[] = [
  { slug: "men", label: "Men" },
  { slug: "women", label: "Women" },
  { slug: "flash-sale", label: "Flash Sale" },
  { slug: "new-arrivals", label: "New Arrivals" },
  { slug: "best-sellers", label: "Best Sellers" },
  { slug: "home-decor", label: "Home Decor" },
  { slug: "vintage-costumes", label: "Vintage Costumes" },
  { slug: "winter-style", label: "Winter Style" },
  { slug: "lighting", label: "Light & Lighting" },
  { slug: "cosmetics", label: "Cosmetics" },
  { slug: "electronics", label: "Electronics" },
  { slug: "carnival", label: "Carnival" },
];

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
  const router = useRouter();
  const {
    currency,
    setCurrency,
    searchQuery,
    setSearchQuery,
    cartCount,
    openCart,
  } = useShop();

  const [categoriesOpen, setCategoriesOpen] = useState(false);
  const [searchFocused, setSearchFocused] = useState(false);
  const [currencyOpen, setCurrencyOpen] = useState(false);
  const [appPopoverOpen, setAppPopoverOpen] = useState(false);
  const [signInOpen, setSignInOpen] = useState(false);
  const [signedInEmail, setSignedInEmail] = useState<string | null>(null);
  const [emailInput, setEmailInput] = useState("");
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const searchRef = useRef<HTMLDivElement>(null);
  const currencyRef = useRef<HTMLDivElement>(null);
  const appRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    function handleOutside(e: MouseEvent) {
      if (searchRef.current && !searchRef.current.contains(e.target as Node)) {
        setSearchFocused(false);
      }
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

  const searchResults = searchQuery.trim()
    ? PRODUCTS.filter(
        (p) =>
          p.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
          p.categoryLabel.toLowerCase().includes(searchQuery.toLowerCase()) ||
          p.type.toLowerCase().includes(searchQuery.toLowerCase()) ||
          p.description.toLowerCase().includes(searchQuery.toLowerCase())
      ).slice(0, 5)
    : [];

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSearchFocused(false);
    setMobileMenuOpen(false);
    const q = searchQuery.trim();
    router.push(q ? `/category/all?q=${encodeURIComponent(q)}` : "/category/all");
  };

  return (
    <>
      <header
        className="sticky top-0 z-40 bg-white border-b border-[#EAEAEA]"
        onMouseLeave={() => setCategoriesOpen(false)}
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

          {/* Search Box */}
          <div
            ref={searchRef}
            className="relative hidden md:block flex-1 min-w-0 max-w-[500px] lg:max-w-[460px] xl:max-w-[540px] mx-auto"
          >
            <form
              onSubmit={handleSearchSubmit}
              className="flex items-stretch h-[40px] w-full rounded-[2px] border border-[#333333] bg-white overflow-hidden"
            >
              <input
                type="text"
                value={searchQuery}
                onFocus={() => setSearchFocused(true)}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Dance Shoes"
                className="flex-1 min-w-0 bg-transparent px-3.5 text-[13.5px] text-[#141416] placeholder:text-[#555555] focus:outline-none"
              />
              {searchQuery && (
                <button
                  type="button"
                  onClick={() => setSearchQuery("")}
                  className="px-2 text-[#888888] hover:text-[#141416] cursor-pointer"
                  aria-label="Clear search"
                >
                  <X className="h-3.5 w-3.5" />
                </button>
              )}
              <button
                type="submit"
                className="flex w-[48px] shrink-0 items-center justify-center bg-[#4D4841] text-white transition hover:bg-[#3A3631] cursor-pointer"
                aria-label="Search products"
              >
                <Search className="h-[19px] w-[19px] stroke-[2]" />
              </button>
            </form>

            {searchFocused && searchQuery.trim().length > 0 && (
              <div className="absolute left-0 right-0 mt-1 rounded-[2px] border border-[#E0E0E4] bg-white p-2 shadow-xl z-50">
                {searchResults.length > 0 ? (
                  <div className="space-y-1">
                    <div className="flex items-center justify-between px-2.5 py-1">
                      <p className="text-[10px] font-bold uppercase tracking-wider text-[#63636B]">
                        Matching Products
                      </p>
                      <button
                        type="button"
                        onClick={handleSearchSubmit}
                        className="text-[11px] font-semibold text-[#D91F26] hover:underline cursor-pointer"
                      >
                        View all results
                      </button>
                    </div>
                    {searchResults.map((p) => (
                      <Link
                        key={p.id}
                        href={productHref(p)}
                        onClick={() => setSearchFocused(false)}
                        className="flex w-full items-center gap-3 p-2 text-left transition hover:bg-[#F5F5F7] cursor-pointer"
                      >
                        <div className="relative h-12 w-10 shrink-0 overflow-hidden bg-[#F5F5F7]">
                          <Image
                            src={p.image}
                            alt={p.name}
                            fill
                            sizes="40px"
                            className="object-cover"
                          />
                        </div>
                        <div className="min-w-0 flex-1">
                          <p className="truncate text-[13px] font-medium text-[#141416]">
                            {p.name}
                          </p>
                          <p className="text-[11px] text-[#63636B]">
                            {p.categoryLabel} · {p.type}
                          </p>
                        </div>
                        <span className="text-[13px] font-bold text-[#141416] shrink-0">
                          {formatPrice(p.price, currency)}
                        </span>
                      </Link>
                    ))}
                  </div>
                ) : (
                  <p className="px-4 py-5 text-center text-xs text-[#63636B]">
                    No items found for &ldquo;{searchQuery}&rdquo;. Try
                    &ldquo;dress&rdquo;, &ldquo;lamp&rdquo;, or &ldquo;polo&rdquo;.
                  </p>
                )}
              </div>
            )}
          </div>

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
              className="hidden sm:inline-flex items-center gap-1.5 text-[12px] font-normal uppercase tracking-[0.02em] text-[#1A1A1A] transition hover:text-[#D91F26] cursor-pointer"
            >
              <User className="h-[20px] w-[20px] stroke-[1.4]" />
              <span className="md:hidden lg:inline">
                {signedInEmail ? "ACCOUNT" : "SIGN IN"}
              </span>
            </button>

            <button
              type="button"
              onClick={openCart}
              className="relative inline-flex items-center gap-1.5 pointer-coarse:py-2 text-[12px] font-normal uppercase tracking-[0.02em] text-[#1A1A1A] transition hover:text-[#D91F26] cursor-pointer"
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
              <span className="hidden sm:inline md:hidden lg:inline">CART</span>
            </button>

            <QuickMenu onOpen={() => setCategoriesOpen(false)} />
          </div>
        </Container>

        {/* Row 2: Horizontal Category Navigation Bar */}
        <nav className="hidden lg:block bg-white">
          <Container className="flex items-center gap-4 xl:gap-8 h-[42px] overflow-x-auto no-scrollbar">
            <button
              type="button"
              onMouseEnter={() => setCategoriesOpen(true)}
              onClick={() => setCategoriesOpen((v) => !v)}
              className="inline-flex shrink-0 items-center gap-2 text-[12.5px] xl:text-[13.5px] font-medium text-[#1A1A1A] transition hover:text-[#D91F26] cursor-pointer"
            >
              <Menu className="h-[17px] w-[17px] stroke-[1.6]" />
              <span>Categories</span>
            </button>

            {NAV_LINKS.map((item) => (
              <Link
                key={item.slug}
                href={`/category/${item.slug}`}
                className={`shrink-0 text-[12.5px] xl:text-[13.5px] transition whitespace-nowrap ${
                  activeSlug === item.slug
                    ? "text-[#D91F26] font-semibold"
                    : "font-normal text-[#222222] hover:text-[#D91F26]"
                }`}
              >
                {item.label}
              </Link>
            ))}
          </Container>
        </nav>

        {/* Mega-Menu Dropdown */}
        {categoriesOpen && (
          <div className="hidden lg:block absolute left-0 right-0 top-full max-h-[calc(100dvh-116px)] overflow-y-auto border-y border-[#EAEAEA] bg-white shadow-xl shadow-black/5 z-40">
            <Container className="py-6 space-y-6">
              <div className="grid grid-cols-5 gap-6">
                {MEGA_MENUS.map((group) => (
                  <div key={group.id}>
                    <Link
                      href={`/category/${group.slug}`}
                      onClick={() => setCategoriesOpen(false)}
                      className="text-[13px] font-bold text-[#141416] hover:text-[#D91F26] transition"
                    >
                      {group.title}
                    </Link>
                    <ul className="mt-2.5 space-y-1.5">
                      {group.columns
                        .flatMap((c) => c.links)
                        .slice(0, 6)
                        .map((link) => (
                          <li key={link}>
                            <Link
                              href={`/category/${group.slug}?sub=${encodeURIComponent(
                                link
                              )}`}
                              onClick={() => setCategoriesOpen(false)}
                              className="text-xs text-[#55555E] hover:text-[#D91F26] transition"
                            >
                              {link}
                            </Link>
                          </li>
                        ))}
                    </ul>
                    <Link
                      href={`/category/${group.slug}`}
                      onClick={() => setCategoriesOpen(false)}
                      className="mt-3 inline-flex items-center gap-1 text-[11px] font-semibold text-[#D91F26]"
                    >
                      Shop all <ArrowRight className="h-3 w-3" />
                    </Link>
                  </div>
                ))}
              </div>

              <div className="border-t border-[#EAEAEA] pt-5">
                <div className="flex items-center justify-between mb-3.5">
                  <p className="text-[12px] font-bold uppercase tracking-[0.06em] text-[#141416]">
                    Browse All Categories
                  </p>
                  <Link
                    href="/category/all"
                    onClick={() => setCategoriesOpen(false)}
                    className="inline-flex items-center gap-1 text-[11.5px] font-semibold text-[#D91F26] hover:underline"
                  >
                    View all products <ArrowRight className="h-3 w-3" />
                  </Link>
                </div>
                <div className="grid grid-cols-6 gap-2.5">
                  {TOP_CATEGORY_TILES.map((tile) => (
                    <Link
                      key={tile.id}
                      href={`/category/${tile.slug}`}
                      onClick={() => setCategoriesOpen(false)}
                      className="group flex items-center gap-2.5 rounded-[4px] border border-transparent px-2 py-1.5 transition hover:border-[#EAEAEA] hover:bg-[#FAFAFB]"
                    >
                      <span className="relative h-8 w-8 shrink-0 overflow-hidden rounded-full bg-[#F5F5F7] ring-1 ring-black/[0.06]">
                        <Image
                          src={tile.image}
                          alt={tile.label}
                          fill
                          sizes="32px"
                          className="object-cover"
                        />
                      </span>
                      <span className="truncate text-[12px] font-medium text-[#222222] group-hover:text-[#D91F26]">
                        {tile.label}
                      </span>
                    </Link>
                  ))}
                </div>
              </div>
            </Container>
          </div>
        )}

        {/* Mobile Menu */}
        {mobileMenuOpen && (
          <div className="lg:hidden max-h-[calc(100dvh-71px)] overflow-y-auto border-t border-[#EAEAEA] bg-white px-4 pb-5 pt-4 space-y-4">
            <form
              onSubmit={handleSearchSubmit}
              className="flex h-10 rounded-[2px] border border-[#333333] overflow-hidden"
            >
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Dance Shoes"
                className="flex-1 min-w-0 px-3 text-sm focus:outline-none"
              />
              <button
                type="submit"
                className="flex w-11 items-center justify-center bg-[#4D4841] text-white"
              >
                <Search className="h-4 w-4" />
              </button>
            </form>
            <div className="grid grid-cols-2 gap-2">
              <QuickMenuLinks
                onSelect={() => setMobileMenuOpen(false)}
                itemClassName="flex items-center gap-2 rounded-[2px] bg-[#FDF0F0] px-3 py-2.5 text-xs font-semibold text-[#141416]"
              />
            </div>
            <div className="grid grid-cols-2 gap-2">
              <Link
                href="/category/all"
                onClick={() => setMobileMenuOpen(false)}
                className="rounded-[2px] border border-[#EAEAEA] px-3 py-2.5 text-xs font-semibold text-[#141416]"
              >
                All Products
              </Link>
              {NAV_LINKS.map((item) => (
                <Link
                  key={item.slug}
                  href={`/category/${item.slug}`}
                  onClick={() => setMobileMenuOpen(false)}
                  className="rounded-[2px] border border-[#EAEAEA] px-3 py-2.5 text-xs font-medium text-[#222222] hover:border-[#D91F26]"
                >
                  {item.label}
                </Link>
              ))}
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
