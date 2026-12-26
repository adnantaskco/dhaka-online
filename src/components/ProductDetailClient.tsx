"use client";

import { KeyboardEvent, ReactNode, useRef, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { useRouter } from "next/navigation";
import {
  Banknote,
  ChevronRight,
  MessageCircle,
  Minus,
  Phone,
  Plus,
  Share2,
  ShieldCheck,
  ShoppingCart,
  Star,
  Truck,
} from "lucide-react";
import { Product, formatPrice, productHref } from "@/data/catalog";
import { ORDER_PHONE, whatsAppUrl } from "@/lib/contact";
import { Container } from "./Container";
import { ProductCard } from "./ProductCard";
import { useShop } from "./ShopProvider";

const MAX_QUANTITY = 99;

const TABS = [
  { id: "description", label: "Description" },
  { id: "specifications", label: "Specifications" },
  { id: "reviews", label: "Reviews" },
] as const;

type TabId = (typeof TABS)[number]["id"];

interface ProductDetailClientProps {
  product: Product;
  related: Product[];
  suggestions: Product[];
}

function Stars({ rating }: { rating: number }) {
  return (
    <span className="flex gap-px" aria-hidden="true">
      {[1, 2, 3, 4, 5].map((n) => (
        <Star
          key={n}
          className={`h-4 w-4 ${
            n <= Math.round(rating)
              ? "fill-[#F7B519] text-[#F7B519]"
              : "fill-[#E5E5E5] text-[#E5E5E5]"
          }`}
        />
      ))}
    </span>
  );
}

function Perk({
  icon,
  title,
  text,
}: {
  icon: ReactNode;
  title: string;
  text: string;
}) {
  return (
    <li className="flex items-center gap-2.5">
      <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-[#F5F5F7] text-[#D91F26]">
        {icon}
      </span>
      <span className="min-w-0 text-xs leading-snug">
        <span className="block font-semibold text-[#141416]">{title}</span>
        <span className="block text-[#63636B]">{text}</span>
      </span>
    </li>
  );
}

export function ProductDetailClient({
  product,
  related,
  suggestions,
}: ProductDetailClientProps) {
  const router = useRouter();
  const { currency, addToCart, showToast } = useShop();
  const tabsRef = useRef<HTMLDivElement>(null);

  const [quantity, setQuantity] = useState(1);
  const [color, setColor] = useState(product.swatches[0]?.name ?? "");
  const [size, setSize] = useState(
    product.sizes[Math.min(1, product.sizes.length - 1)] ?? ""
  );
  const [tab, setTab] = useState<TabId>("description");

  const categoryHref = `/category/${product.category}`;
  const discountPct = Math.round(
    ((product.originalPrice - product.price) / product.originalPrice) * 100
  );
  const variant = [color, size].filter(Boolean).join(" · ");
  const lineTotal = product.price * quantity;

  const specs = [
    ["Category", product.categoryLabel],
    ["Type", product.type],
    ["Material", product.material],
    ["Colours", product.swatches.map((s) => s.name).join(", ")],
    ["Sizes", product.sizes.join(", ")],
    ["SKU", product.id.toUpperCase()],
  ].filter(([, value]) => value);

  function buyNow() {
    addToCart(product, color, size, quantity);
    router.push("/checkout");
  }

  function orderBy(channel: "whatsapp" | "call") {
    if (!ORDER_PHONE) {
      showToast("Phone orders aren't set up yet");
    } else if (channel === "call") {
      window.location.href = `tel:${ORDER_PHONE}`;
    } else {
      const message = [
        `I'd like to order: ${product.name}`,
        variant && `Option: ${variant}`,
        `Quantity: ${quantity}`,
        `Total: ${formatPrice(lineTotal, currency)}`,
        window.location.href,
      ]
        .filter(Boolean)
        .join("\n");
      window.open(whatsAppUrl(message), "_blank", "noopener");
    }
  }

  async function share() {
    const url = window.location.href;
    try {
      if (navigator.share) {
        await navigator.share({ title: product.name, url });
      } else {
        await navigator.clipboard.writeText(url);
        showToast("Link copied");
      }
    } catch (error) {
      // Closing the share sheet is not a failure
      if (!(error instanceof DOMException && error.name === "AbortError")) {
        showToast("Couldn't share this link");
      }
    }
  }

  function showDescription() {
    setTab("description");
    tabsRef.current?.scrollIntoView({ behavior: "smooth", block: "start" });
  }

  function handleTabKeys(e: KeyboardEvent) {
    const move = { ArrowRight: 1, ArrowLeft: -1 }[e.key];
    if (!move) return;
    e.preventDefault();
    const index = TABS.findIndex((t) => t.id === tab);
    const next = TABS[(index + move + TABS.length) % TABS.length].id;
    setTab(next);
    document.getElementById(`tab-${next}`)?.focus();
  }

  const actionClass =
    "inline-flex h-11 items-center justify-center gap-2 rounded-[2px] px-4 text-[13px] font-bold transition cursor-pointer";

  return (
    <Container className="pt-5 pb-16">
      <nav
        aria-label="Breadcrumb"
        className="mb-5 flex items-center gap-1.5 text-xs text-[#63636B]"
      >
        <Link href="/" className="hover:text-[#D91F26]">
          Home
        </Link>
        <ChevronRight className="h-3 w-3 shrink-0" />
        <Link href="/category/all" className="hover:text-[#D91F26]">
          Products
        </Link>
        <ChevronRight className="h-3 w-3 shrink-0" />
        <span aria-current="page" className="truncate text-[#141416]">
          {product.name}
        </span>
      </nav>

      <div className="grid items-start gap-8 lg:grid-cols-[minmax(0,1fr)_250px] xl:grid-cols-[minmax(0,1fr)_310px]">
        <div className="min-w-0">
          <div className="grid items-start gap-6 md:grid-cols-2 xl:gap-8">
            {/* Image */}
            <div className="relative aspect-square overflow-hidden bg-[#F4F4F5]">
              <Image
                src={product.image}
                alt={product.name}
                fill
                priority
                sizes="(max-width: 768px) 100vw, (max-width: 1280px) 45vw, 520px"
                className="object-cover"
              />
              {discountPct > 0 && (
                <span className="absolute left-3 top-3 rounded-full bg-[#D91F26] px-3 py-1 text-xs font-bold text-white">
                  {discountPct}% off
                </span>
              )}
            </div>

            {/* Details */}
            <div className="min-w-0">
              {product.badge && (
                <span className="mb-2 inline-block rounded-full bg-[#141416] px-3 py-1 text-[11px] font-bold text-white">
                  {product.badge}
                </span>
              )}
              <h1 className="text-2xl font-bold leading-tight tracking-tight xl:text-[28px]">
                {product.name}
              </h1>
              {product.reviewCount > 0 && (
                <div className="mt-2.5 flex items-center gap-2 text-sm">
                  <Stars rating={product.rating} />
                  <span className="sr-only">Rated</span>
                  <span>{product.rating.toFixed(1)}</span>
                </div>
              )}

              <p className="mt-3 line-clamp-3 text-sm leading-relaxed text-[#55555E]">
                {product.description}
              </p>
              <button
                type="button"
                onClick={showDescription}
                className="mt-1 py-1 text-[13px] font-semibold text-[#D91F26] hover:underline cursor-pointer"
              >
                See all
              </button>

              <div className="mt-2 flex flex-wrap items-baseline gap-x-3">
                <span className="text-[28px] font-extrabold tracking-tight text-[#D91F26]">
                  {formatPrice(product.price, currency)}
                </span>
                {discountPct > 0 && (
                  <span className="text-base text-[#77777F] line-through">
                    {formatPrice(product.originalPrice, currency)}
                  </span>
                )}
              </div>

              {product.swatches.length > 0 && (
                <fieldset className="mt-4">
                  <legend className="text-xs font-semibold">
                    Colour:{" "}
                    <span className="font-normal text-[#63636B]">{color}</span>
                  </legend>
                  <div className="mt-2 flex flex-wrap gap-3">
                    {product.swatches.map((sw) => (
                      <button
                        key={sw.name}
                        type="button"
                        onClick={() => setColor(sw.name)}
                        aria-label={sw.name}
                        aria-pressed={color === sw.name}
                        className={`h-8 w-8 rounded-full border cursor-pointer ${
                          color === sw.name
                            ? "border-[#141416] ring-2 ring-[#141416] ring-offset-2"
                            : "border-black/20"
                        }`}
                        style={{ backgroundColor: sw.hex }}
                      />
                    ))}
                  </div>
                </fieldset>
              )}

              {product.sizes.length > 1 && (
                <fieldset className="mt-4">
                  <legend className="text-xs font-semibold">
                    Size:{" "}
                    <span className="font-normal text-[#63636B]">{size}</span>
                  </legend>
                  <div className="mt-2 flex flex-wrap gap-2">
                    {product.sizes.map((s) => (
                      <button
                        key={s}
                        type="button"
                        onClick={() => setSize(s)}
                        aria-pressed={size === s}
                        className={`h-9 min-w-[44px] rounded-[2px] border px-3 text-xs font-semibold transition cursor-pointer ${
                          size === s
                            ? "border-[#141416] bg-[#141416] text-white"
                            : "border-[#DCDCE0] hover:border-[#141416]"
                        }`}
                      >
                        {s}
                      </button>
                    ))}
                  </div>
                </fieldset>
              )}

              {/* Quantity and purchase */}
              <div className="mt-5 grid grid-cols-2 gap-2.5">
                <div
                  role="group"
                  aria-label="Quantity"
                  className="flex h-11 w-36 max-w-full items-center justify-between rounded-[2px] border border-[#DCDCE0]"
                >
                  <button
                    type="button"
                    onClick={() => setQuantity((q) => q - 1)}
                    disabled={quantity <= 1}
                    aria-label="Decrease quantity"
                    className="flex h-full w-11 items-center justify-center enabled:cursor-pointer enabled:hover:text-[#D91F26] disabled:opacity-30"
                  >
                    <Minus className="h-3.5 w-3.5" />
                  </button>
                  <span aria-live="polite" className="text-sm font-bold">
                    {quantity}
                  </span>
                  <button
                    type="button"
                    onClick={() => setQuantity((q) => q + 1)}
                    disabled={quantity >= MAX_QUANTITY}
                    aria-label="Increase quantity"
                    className="flex h-full w-11 items-center justify-center enabled:cursor-pointer enabled:hover:text-[#D91F26] disabled:opacity-30"
                  >
                    <Plus className="h-3.5 w-3.5" />
                  </button>
                </div>
                <button
                  type="button"
                  onClick={share}
                  aria-label="Share this product"
                  className={`${actionClass} w-11 justify-self-end border border-[#DCDCE0] px-0 hover:border-[#141416]`}
                >
                  <Share2 className="h-4 w-4" />
                </button>
                <button
                  type="button"
                  onClick={() => addToCart(product, color, size, quantity)}
                  className={`${actionClass} bg-[#141416] text-white hover:bg-[#33333A]`}
                >
                  <ShoppingCart className="h-4 w-4" />
                  Add to Cart
                </button>
                <button
                  type="button"
                  onClick={buyNow}
                  className={`${actionClass} bg-[#D91F26] text-white hover:bg-[#B8181E]`}
                >
                  Buy Now
                </button>
              </div>

              <div className="mt-2.5 flex flex-wrap gap-2.5">
                <button
                  type="button"
                  onClick={() => orderBy("whatsapp")}
                  className={`${actionClass} flex-1 whitespace-nowrap bg-[#0B7A3B] text-white hover:bg-[#086030]`}
                >
                  <MessageCircle className="h-4 w-4" />
                  Order on WhatsApp
                </button>
                <button
                  type="button"
                  onClick={() => orderBy("call")}
                  className={`${actionClass} flex-1 whitespace-nowrap border border-[#141416] hover:bg-[#F5F5F7]`}
                >
                  <Phone className="h-4 w-4" />
                  Call for Order
                </button>
              </div>

              <ul className="mt-5 grid grid-cols-1 gap-3.5 border-y border-[#E8E8EC] py-4 min-[420px]:grid-cols-2">
                <Perk
                  icon={<Truck className="h-4 w-4" />}
                  title="Delivery"
                  text={product.deliveryWindow}
                />
                <Perk
                  icon={<Banknote className="h-4 w-4" />}
                  title="Cash on delivery"
                  text="Available"
                />
                <Perk
                  icon={<ShieldCheck className="h-4 w-4" />}
                  title="Payment"
                  text="Card or PayPal"
                />
              </ul>

              <dl className="mt-4 space-y-1.5 text-[13px] text-[#63636B]">
                <div className="flex gap-1.5">
                  <dt>SKU:</dt>
                  <dd className="min-w-0 break-words text-[#141416]">
                    {product.id.toUpperCase()}
                  </dd>
                </div>
                <div className="flex gap-1.5">
                  <dt>Category:</dt>
                  <dd>
                    <Link
                      href={categoryHref}
                      className="text-[#D91F26] hover:underline"
                    >
                      {product.categoryLabel}
                    </Link>
                    ,{" "}
                    <Link
                      href={`${categoryHref}?sub=${encodeURIComponent(
                        product.type
                      )}`}
                      className="text-[#D91F26] hover:underline"
                    >
                      {product.type}
                    </Link>
                  </dd>
                </div>
              </dl>
            </div>
          </div>

          {/* Tabs */}
          <div ref={tabsRef} className="mt-10 scroll-mt-32">
            <div
              role="tablist"
              aria-label="Product information"
              onKeyDown={handleTabKeys}
              className="flex gap-6 border-b border-[#E8E8EC] sm:gap-8"
            >
              {TABS.map((t) => (
                <button
                  key={t.id}
                  id={`tab-${t.id}`}
                  type="button"
                  role="tab"
                  aria-selected={tab === t.id}
                  aria-controls="product-tab-panel"
                  tabIndex={tab === t.id ? 0 : -1}
                  onClick={() => setTab(t.id)}
                  className={`-mb-px border-b-2 py-3 text-sm font-semibold transition cursor-pointer ${
                    tab === t.id
                      ? "border-[#D91F26] text-[#D91F26]"
                      : "border-transparent text-[#55555E] hover:text-[#141416]"
                  }`}
                >
                  {t.label}
                </button>
              ))}
            </div>

            <div
              id="product-tab-panel"
              role="tabpanel"
              aria-labelledby={`tab-${tab}`}
              className="max-w-3xl pt-5 text-sm leading-relaxed text-[#55555E]"
            >
              {tab === "description" && (
                <>
                  <p>{product.description}</p>
                  <ul className="mt-3 list-disc space-y-1 pl-5">
                    {product.highlights.map((h) => (
                      <li key={h}>{h}</li>
                    ))}
                  </ul>
                </>
              )}

              {tab === "specifications" && (
                <dl className="divide-y divide-[#EFEFF2]">
                  {specs.map(([label, value]) => (
                    <div
                      key={label}
                      className="grid grid-cols-[110px_minmax(0,1fr)] gap-3 py-2.5 sm:grid-cols-[180px_minmax(0,1fr)]"
                    >
                      <dt className="font-semibold text-[#141416]">
                        {label}
                      </dt>
                      <dd className="break-words">{value}</dd>
                    </div>
                  ))}
                </dl>
              )}

              {tab === "reviews" &&
                (product.reviews.length === 0 ? (
                  <p>No written reviews yet.</p>
                ) : (
                  <ul className="divide-y divide-[#EFEFF2]">
                    {product.reviews.map((r) => (
                      <li
                        key={`${r.author}-${r.date}`}
                        className="py-4 first:pt-0"
                      >
                        <div className="flex flex-wrap items-center gap-x-3 gap-y-1">
                          <Stars rating={r.rating} />
                          <span className="font-semibold text-[#141416]">
                            {r.author}
                          </span>
                          <span className="text-xs text-[#77777F]">
                            {r.location}, {r.date}
                          </span>
                        </div>
                        <p className="mt-2">{r.comment}</p>
                      </li>
                    ))}
                  </ul>
                ))}
            </div>
          </div>
        </div>

        {/* Sidebar */}
        <aside className="min-w-0 space-y-4">
          <section
            aria-label="Selected items"
            className="border border-[#E8E8EC] p-4"
          >
            <h2 className="text-sm font-bold">
              Selected Items ({quantity} {quantity === 1 ? "pc" : "pcs"})
            </h2>
            <div className="mt-3 flex items-center gap-3 border border-[#E8E8EC] p-2.5">
              <div className="relative h-11 w-11 shrink-0 overflow-hidden bg-[#F4F4F5]">
                <Image
                  src={product.image}
                  alt=""
                  fill
                  sizes="44px"
                  className="object-cover"
                />
              </div>
              <div className="min-w-0 text-xs">
                <p className="truncate font-semibold">{product.name}</p>
                {variant && (
                  <p className="truncate text-[#63636B]">{variant}</p>
                )}
                <p className="text-[#D91F26]">
                  {formatPrice(product.price, currency)} × {quantity}
                </p>
              </div>
            </div>
            <dl className="mt-3 space-y-2 text-[13px]">
              <div className="flex justify-between">
                <dt className="text-[#63636B]">Per item</dt>
                <dd className="font-semibold">
                  {formatPrice(product.price, currency)}
                </dd>
              </div>
              <div className="flex items-baseline justify-between">
                <dt className="text-[#63636B]">Product price</dt>
                <dd className="text-base font-extrabold">
                  {formatPrice(lineTotal, currency)}
                </dd>
              </div>
            </dl>
          </section>

          <section
            aria-label="Suggestions"
            className="border border-[#E8E8EC]"
          >
            <h2 className="border-b border-[#E8E8EC] px-4 py-3 text-sm font-bold">
              Suggestions
            </h2>
            <ul className="divide-y divide-[#EFEFF2] sm:max-lg:grid sm:max-lg:grid-cols-2">
              {suggestions.map((s) => (
                <li key={s.id}>
                  <Link
                    href={productHref(s)}
                    className="group flex items-center gap-3 px-4 py-3 transition hover:bg-[#FAFAFC]"
                  >
                    <span className="relative h-14 w-14 shrink-0 overflow-hidden bg-[#F4F4F5]">
                      <Image
                        src={s.image}
                        alt=""
                        fill
                        sizes="56px"
                        className="object-cover"
                      />
                    </span>
                    <span className="min-w-0 text-[13px]">
                      <span className="block truncate font-medium group-hover:text-[#D91F26]">
                        {s.name}
                      </span>
                      {s.originalPrice > s.price && (
                        <span className="block text-xs text-[#77777F] line-through">
                          {formatPrice(s.originalPrice, currency)}
                        </span>
                      )}
                      <span className="block font-bold">
                        {formatPrice(s.price, currency)}
                      </span>
                    </span>
                  </Link>
                </li>
              ))}
            </ul>
          </section>
        </aside>
      </div>

      {related.length > 0 && (
        <section aria-label="Related products" className="mt-14">
          <h2 className="mb-5 text-xl font-bold tracking-tight">
            Related Products
          </h2>
          <div className="grid grid-cols-2 gap-x-4 gap-y-8 sm:grid-cols-3 lg:grid-cols-6">
            {related.map((p) => (
              <ProductCard
                key={p.id}
                product={p}
                currency={currency}
                onQuickAdd={addToCart}
              />
            ))}
          </div>
        </section>
      )}
    </Container>
  );
}
