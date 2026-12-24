"use client";

import { FormEvent, useRef, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import {
  Banknote,
  CheckCircle2,
  ChevronLeft,
  CreditCard,
  ShieldCheck,
  ShoppingBag,
  Wallet,
} from "lucide-react";
import { CurrencyCode, formatPrice } from "@/data/catalog";
import { useCartReady } from "@/lib/cartStore";
import {
  CartItem,
  PROMO_CODE,
  SHIPPING_OPTIONS,
  ShippingTier,
  getCartTotals,
  isPromoCode,
} from "@/lib/pricing";
import { BrandLogo } from "./BrandLogo";
import { useShop } from "./ShopProvider";

const COUNTRIES = [
  "Australia",
  "Bangladesh",
  "Canada",
  "France",
  "Germany",
  "Italy",
  "Spain",
  "United Kingdom",
  "United States",
];

const PAYMENT_METHODS = [
  { id: "card", label: "Credit / debit card", icon: CreditCard },
  { id: "paypal", label: "PayPal", icon: Wallet },
  { id: "cod", label: "Cash on delivery", icon: Banknote },
] as const;

type PaymentId = (typeof PAYMENT_METHODS)[number]["id"];

const EMPTY_FORM = {
  email: "",
  phone: "",
  firstName: "",
  lastName: "",
  country: "",
  address: "",
  apartment: "",
  city: "",
  state: "",
  postalCode: "",
};

type FormValues = typeof EMPTY_FORM;
type FieldName = keyof FormValues;
type FormErrors = Partial<Record<FieldName, string>>;

const REQUIRED: [FieldName, string][] = [
  ["email", "Enter your email address"],
  ["phone", "Enter your phone number"],
  ["firstName", "Enter your first name"],
  ["lastName", "Enter your last name"],
  ["country", "Select a country"],
  ["address", "Enter your street address"],
  ["city", "Enter your city"],
  ["postalCode", "Enter your postal code"],
];

function validate(values: FormValues): FormErrors {
  const errors: FormErrors = {};
  for (const [name, message] of REQUIRED) {
    if (!values[name].trim()) errors[name] = message;
  }
  if (!errors.email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(values.email.trim())) {
    errors.email = "Enter a valid email, like name@example.com";
  }
  if (!errors.phone) {
    const digits = values.phone.replace(/\D/g, "").length;
    if (!/^[+\d\s().-]+$/.test(values.phone) || digits < 7 || digits > 15) {
      errors.phone = "Enter a valid phone number";
    }
  }
  return errors;
}

interface PlacedOrder {
  number: string;
  items: CartItem[];
  shippingTier: ShippingTier;
  promoApplied: boolean;
  payment: string;
  details: FormValues;
}

function Totals({
  items,
  shippingTier,
  promoApplied,
  currency,
}: {
  items: CartItem[];
  shippingTier: ShippingTier;
  promoApplied: boolean;
  currency: CurrencyCode;
}) {
  const totals = getCartTotals(items, shippingTier, promoApplied);
  return (
    <dl className="space-y-2 text-[13px] text-[#63636B]">
      <div className="flex justify-between">
        <dt>Subtotal</dt>
        <dd>{formatPrice(totals.subtotal, currency)}</dd>
      </div>
      {promoApplied && (
        <div className="flex justify-between font-medium text-[#0F766E]">
          <dt>Promo ({PROMO_CODE})</dt>
          <dd>-{formatPrice(totals.discount, currency)}</dd>
        </div>
      )}
      <div className="flex justify-between">
        <dt>Shipping</dt>
        <dd>
          {totals.shipping === 0
            ? "Free"
            : formatPrice(totals.shipping, currency)}
        </dd>
      </div>
      <div className="flex justify-between">
        <dt>Estimated duties &amp; tax</dt>
        <dd>{formatPrice(totals.tax, currency)}</dd>
      </div>
      <div className="flex justify-between border-t border-[#E0E0E6] pt-3 text-base font-extrabold text-[#141416]">
        <dt>Total</dt>
        <dd>{formatPrice(totals.total, currency)}</dd>
      </div>
    </dl>
  );
}

function OrderLines({
  items,
  currency,
}: {
  items: CartItem[];
  currency: CurrencyCode;
}) {
  return (
    <ul className="space-y-4">
      {items.map((item) => (
        <li key={item.key} className="flex gap-3">
          <div className="relative h-20 w-[62px] shrink-0 overflow-hidden bg-[#ECECEF]">
            <Image
              src={item.product.image}
              alt=""
              fill
              sizes="62px"
              className="object-cover"
            />
          </div>
          <div className="min-w-0 flex-1 text-[13px]">
            <p className="line-clamp-2 font-semibold leading-snug text-[#141416]">
              {item.product.name}
            </p>
            <p className="mt-1 text-xs text-[#63636B]">
              {[item.color, item.size].filter(Boolean).join(" · ")}
            </p>
            <p className="mt-0.5 text-xs text-[#63636B]">Qty {item.quantity}</p>
          </div>
          <p className="shrink-0 text-[13px] font-semibold text-[#141416]">
            {formatPrice(item.product.price * item.quantity, currency)}
          </p>
        </li>
      ))}
    </ul>
  );
}

function CheckoutShell({ children }: { children: React.ReactNode }) {
  return (
    <div className="flex min-h-screen flex-col bg-white text-[#141416]">
      <header className="border-b border-[#EAEAEA]">
        <div className="mx-auto flex h-[70px] max-w-[1140px] items-center justify-between gap-4 px-4 sm:px-6">
          <Link href="/" aria-label="Dhaka Online home">
            <BrandLogo size="md" />
          </Link>
          <Link
            href="/category/all"
            className="inline-flex items-center gap-1 py-2 text-xs font-semibold text-[#555555] hover:text-[#D91F26]"
          >
            <ChevronLeft className="h-3.5 w-3.5" />
            Continue shopping
          </Link>
        </div>
      </header>
      <main className="mx-auto w-full max-w-[1140px] flex-1 px-4 py-8 sm:px-6 lg:py-10">
        {children}
      </main>
    </div>
  );
}

export function CheckoutClient() {
  const {
    cart,
    currency,
    clearCart,
    openCart,
    shippingTier,
    setShippingTier,
    promoApplied,
    setPromoApplied,
  } = useShop();
  const ready = useCartReady();
  const formRef = useRef<HTMLFormElement>(null);

  const [values, setValues] = useState<FormValues>(EMPTY_FORM);
  const [errors, setErrors] = useState<FormErrors>({});
  const [payment, setPayment] = useState<PaymentId>("card");
  const [promoInput, setPromoInput] = useState("");
  const [promoError, setPromoError] = useState("");
  const [order, setOrder] = useState<PlacedOrder | null>(null);

  function applyPromo() {
    if (isPromoCode(promoInput)) {
      setPromoApplied(true);
      setPromoError("");
    } else {
      setPromoError(`That code isn't valid. Try ${PROMO_CODE} for 15% off.`);
    }
  }

  function handleSubmit(e: FormEvent) {
    e.preventDefault();
    const nextErrors = validate(values);
    setErrors(nextErrors);
    const firstInvalid = REQUIRED.find(([name]) => nextErrors[name])?.[0];
    if (firstInvalid) {
      formRef.current
        ?.querySelector<HTMLElement>(`[name="${firstInvalid}"]`)
        ?.focus();
      return;
    }

    // Demo only: nothing is sent anywhere. Create the order and take payment
    // on the server here once a backend and payment provider exist.
    setOrder({
      number: `DEMO-${Date.now().toString(36).toUpperCase()}`,
      items: cart,
      shippingTier,
      promoApplied,
      payment: PAYMENT_METHODS.find((m) => m.id === payment)?.label ?? "",
      details: values,
    });
    clearCart();
    window.scrollTo({ top: 0, behavior: "instant" });
  }

  function field(
    name: FieldName,
    label: string,
    props: React.InputHTMLAttributes<HTMLInputElement> = {},
    className = ""
  ) {
    const error = errors[name];
    const shared = {
      id: `checkout-${name}`,
      name,
      value: values[name],
      onChange: (
        e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>
      ) => {
        const { value } = e.target;
        setValues((prev) => ({ ...prev, [name]: value }));
        if (error) setErrors((prev) => ({ ...prev, [name]: undefined }));
      },
      "aria-invalid": Boolean(error),
      "aria-describedby": error ? `checkout-${name}-error` : undefined,
      className: `h-11 w-full min-w-0 rounded-[2px] border bg-white px-3 text-sm focus:outline-none focus:ring-1 ${
        error
          ? "border-[#D91F26] focus:ring-[#D91F26]"
          : "border-[#CCCCCC] focus:border-[#141416] focus:ring-[#141416]"
      }`,
    };
    return (
      <div className={className}>
        <label
          htmlFor={shared.id}
          className="mb-1.5 block text-xs font-semibold text-[#333333]"
        >
          {label}
        </label>
        {name === "country" ? (
          <select {...shared} autoComplete="country-name">
            <option value="">Select country</option>
            {COUNTRIES.map((c) => (
              <option key={c}>{c}</option>
            ))}
          </select>
        ) : (
          <input type="text" {...props} {...shared} />
        )}
        {error && (
          <p id={`checkout-${name}-error`} className="mt-1 text-xs text-[#D91F26]">
            {error}
          </p>
        )}
      </div>
    );
  }

  if (order) {
    const d = order.details;
    return (
      <CheckoutShell>
        <div className="mx-auto max-w-xl">
          <div role="status" className="text-center">
            <CheckCircle2 className="mx-auto h-12 w-12 text-[#0F766E]" />
            <h1 className="mt-4 text-2xl font-bold tracking-tight">
              Thank you, {d.firstName.trim()}
            </h1>
            <p className="mt-2 text-sm text-[#63636B]">
              Demo order {order.number} is confirmed. No payment was taken and
              nothing will be shipped.
            </p>
          </div>
          <div className="mt-8 space-y-6 border border-[#E8E8EC] p-5 sm:p-6">
            <OrderLines items={order.items} currency={currency} />
            <div className="border-t border-[#E8E8EC] pt-4">
              <Totals {...order} currency={currency} />
            </div>
          </div>
          <dl className="mt-6 grid gap-5 text-[13px] sm:grid-cols-2">
            <div className="min-w-0">
              <dt className="font-bold">Ship to</dt>
              <dd className="mt-1 break-words text-[#55555E]">
                {d.firstName} {d.lastName}
                <br />
                {[d.address, d.apartment].filter(Boolean).join(", ")}
                <br />
                {[d.city, d.state, d.postalCode].filter(Boolean).join(", ")}
                <br />
                {d.country}
              </dd>
            </div>
            <div>
              <dt className="font-bold">Delivery</dt>
              <dd className="mt-1 text-[#55555E]">
                {SHIPPING_OPTIONS[order.shippingTier].label},{" "}
                {SHIPPING_OPTIONS[order.shippingTier].window}
              </dd>
              <dt className="mt-3 font-bold">Payment</dt>
              <dd className="mt-1 text-[#55555E]">{order.payment}</dd>
            </div>
          </dl>
          <Link
            href="/"
            className="mt-8 block rounded-[2px] bg-[#141416] py-3.5 text-center text-sm font-bold text-white transition hover:bg-[#D91F26]"
          >
            Back to home
          </Link>
        </div>
      </CheckoutShell>
    );
  }

  if (!ready) {
    return (
      <CheckoutShell>
        <p className="py-24 text-center text-sm text-[#63636B]">
          Loading your bag...
        </p>
      </CheckoutShell>
    );
  }

  if (cart.length === 0) {
    return (
      <CheckoutShell>
        <div className="py-20 text-center">
          <ShoppingBag className="mx-auto h-10 w-10 text-[#868690]" />
          <h1 className="mt-4 text-xl font-bold">Your bag is empty</h1>
          <p className="mt-2 text-sm text-[#63636B]">
            Add something to your bag before checking out.
          </p>
          <Link
            href="/category/all"
            className="mt-6 inline-block rounded-[2px] bg-[#141416] px-6 py-3 text-sm font-semibold text-white transition hover:bg-[#D91F26]"
          >
            Browse products
          </Link>
        </div>
      </CheckoutShell>
    );
  }

  const totals = getCartTotals(cart, shippingTier, promoApplied);
  const optionClass = (selected: boolean) =>
    `flex cursor-pointer items-center gap-3 border p-4 text-sm transition has-[:focus-visible]:ring-2 has-[:focus-visible]:ring-[#141416] ${
      selected
        ? "border-[#141416] bg-[#FAFAFC]"
        : "border-[#DCDCE0] hover:border-[#868690]"
    }`;
  const legendClass = "mb-4 text-lg font-bold tracking-tight";

  return (
    <CheckoutShell>
      <h1 className="mb-7 text-[26px] font-extrabold tracking-tight">Checkout</h1>

      <form
        ref={formRef}
        onSubmit={handleSubmit}
        noValidate
        className="grid items-start gap-10 lg:grid-cols-[1fr_400px] lg:gap-14"
      >
        <div className="min-w-0 space-y-10">
          <fieldset className="min-w-0">
            <legend className={legendClass}>Contact</legend>
            <div className="grid gap-4 sm:grid-cols-2">
              {field("email", "Email", { type: "email", autoComplete: "email" })}
              {field("phone", "Phone", { type: "tel", autoComplete: "tel" })}
            </div>
          </fieldset>

          <fieldset className="min-w-0">
            <legend className={legendClass}>Shipping address</legend>
            <div className="grid grid-cols-2 gap-4">
              {field("firstName", "First name", { autoComplete: "given-name" })}
              {field("lastName", "Last name", { autoComplete: "family-name" })}
              {field("country", "Country", {}, "col-span-2")}
              {field(
                "address",
                "Street address",
                { autoComplete: "address-line1" },
                "col-span-2"
              )}
              {field(
                "apartment",
                "Apartment, floor (optional)",
                { autoComplete: "address-line2" },
                "col-span-2"
              )}
              {field(
                "city",
                "City",
                { autoComplete: "address-level2" },
                "col-span-2 sm:col-span-1"
              )}
              {field("state", "State (optional)", {
                autoComplete: "address-level1",
              })}
              {field("postalCode", "Postal code", {
                autoComplete: "postal-code",
              })}
            </div>
          </fieldset>

          <fieldset className="min-w-0">
            <legend className={legendClass}>Delivery</legend>
            <div className="grid gap-3 sm:grid-cols-2">
              {(Object.keys(SHIPPING_OPTIONS) as ShippingTier[]).map((tier) => {
                const option = SHIPPING_OPTIONS[tier];
                const cost =
                  tier === "standard" ? totals.standardCost : option.price;
                return (
                  <label key={tier} className={optionClass(shippingTier === tier)}>
                    <input
                      type="radio"
                      name="delivery"
                      checked={shippingTier === tier}
                      onChange={() => setShippingTier(tier)}
                      className="h-4 w-4 shrink-0 accent-[#141416]"
                    />
                    <span className="min-w-0 flex-1">
                      <span className="block font-semibold">{option.label}</span>
                      <span className="block text-xs text-[#63636B]">
                        {option.window}
                      </span>
                    </span>
                    <span className="font-semibold">
                      {cost === 0 ? "Free" : formatPrice(cost, currency)}
                    </span>
                  </label>
                );
              })}
            </div>
          </fieldset>

          <fieldset className="min-w-0">
            <legend className={legendClass}>Payment</legend>
            <div className="space-y-3">
              {PAYMENT_METHODS.map(({ id, label, icon: Icon }) => (
                <label key={id} className={optionClass(payment === id)}>
                  <input
                    type="radio"
                    name="payment"
                    checked={payment === id}
                    onChange={() => setPayment(id)}
                    className="h-4 w-4 shrink-0 accent-[#141416]"
                  />
                  <span className="flex-1 font-semibold">{label}</span>
                  <Icon className="h-5 w-5 text-[#63636B]" />
                </label>
              ))}
            </div>
            <p className="mt-3 flex items-start gap-2 text-xs leading-relaxed text-[#63636B]">
              <ShieldCheck className="mt-px h-4 w-4 shrink-0 text-[#0F766E]" />
              This is a demo store. We don&apos;t ask for card details, and no
              payment is taken.
            </p>
          </fieldset>
        </div>

        <aside
          aria-label="Order summary"
          className="min-w-0 bg-[#F7F7F9] p-5 sm:p-6 lg:sticky lg:top-6"
        >
          <div className="mb-5 flex items-center justify-between">
            <h2 className="text-lg font-bold tracking-tight">Order summary</h2>
            <button
              type="button"
              onClick={openCart}
              className="-m-2 p-2 text-xs font-semibold text-[#555555] underline underline-offset-2 hover:text-[#D91F26] cursor-pointer"
            >
              Edit bag
            </button>
          </div>

          <OrderLines items={cart} currency={currency} />

          <div className="my-5 border-y border-[#E0E0E6] py-5">
            {promoApplied ? (
              <div className="flex items-center justify-between text-[13px]">
                <span className="font-semibold text-[#0F766E]">
                  {PROMO_CODE} applied, 15% off
                </span>
                <button
                  type="button"
                  onClick={() => {
                    setPromoApplied(false);
                    setPromoInput("");
                  }}
                  className="-m-2 p-2 text-xs font-semibold text-[#555555] underline underline-offset-2 hover:text-[#D91F26] cursor-pointer"
                >
                  Remove
                </button>
              </div>
            ) : (
              <>
                <div className="flex gap-2">
                  <input
                    type="text"
                    aria-label="Promo code"
                    placeholder="Promo code"
                    value={promoInput}
                    onChange={(e) => setPromoInput(e.target.value)}
                    onKeyDown={(e) => {
                      if (e.key === "Enter") {
                        e.preventDefault(); // don't place the order
                        applyPromo();
                      }
                    }}
                    className="h-10 w-full min-w-0 rounded-[2px] border border-[#CCCCCC] bg-white px-3 text-sm focus:border-[#141416] focus:outline-none"
                  />
                  <button
                    type="button"
                    onClick={applyPromo}
                    className="shrink-0 rounded-[2px] border border-[#141416] px-4 text-xs font-semibold transition hover:bg-[#141416] hover:text-white cursor-pointer"
                  >
                    Apply
                  </button>
                </div>
                {promoError && (
                  <p role="alert" className="mt-2 text-xs text-[#D91F26]">
                    {promoError}
                  </p>
                )}
              </>
            )}
          </div>

          <Totals
            items={cart}
            shippingTier={shippingTier}
            promoApplied={promoApplied}
            currency={currency}
          />

          <button
            type="submit"
            className="mt-6 w-full rounded-[2px] bg-[#D91F26] py-3.5 text-sm font-bold text-white transition hover:bg-[#B8181E] cursor-pointer"
          >
            Place demo order
          </button>
        </aside>
      </form>
    </CheckoutShell>
  );
}
