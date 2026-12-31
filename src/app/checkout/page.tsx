"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";
import {
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  Lock,
  ShoppingBag,
  Tag,
} from "lucide-react";
import { useStore } from "@/context/StoreContext";
import { PROMO_CODES } from "@/data/products";
import {
  FREE_SHIPPING_THRESHOLD,
  STANDARD_SHIPPING_FEE,
  formatPrice,
} from "@/lib/format";

export default function CheckoutPage() {
  const {
    cart,
    cartSubtotal,
    user,
    hydrated,
    clearCart,
    recordOrder,
    showToast,
  } = useStore();

  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [address, setAddress] = useState("");
  const [city, setCity] = useState("");
  const [postalCode, setPostalCode] = useState("");
  const [paymentMethod, setPaymentMethod] = useState<"card" | "upi" | "cod">("card");

  const [promoInput, setPromoInput] = useState("");
  const [appliedPromo, setAppliedPromo] = useState<string | null>(null);
  const [promoError, setPromoError] = useState("");
  const [formError, setFormError] = useState("");
  const [orderRef, setOrderRef] = useState<string | null>(null);
  const [orderTotal, setOrderTotal] = useState(0);

  // Prefill member contact details when logged in.
  useEffect(() => {
    if (user) {
      setFullName((prev) => prev || user.name);
      setEmail((prev) => prev || user.email);
    }
  }, [user]);

  const discountPercent = appliedPromo
    ? PROMO_CODES[appliedPromo].discountPercent
    : 0;
  const discountAmount = Math.round((cartSubtotal * discountPercent) / 100);
  const discountedSubtotal = cartSubtotal - discountAmount;
  const shippingFee =
    discountedSubtotal >= FREE_SHIPPING_THRESHOLD || discountedSubtotal === 0
      ? 0
      : STANDARD_SHIPPING_FEE;
  const grandTotal = discountedSubtotal + shippingFee;

  const handleApplyPromo = () => {
    const code = promoInput.trim().toUpperCase();
    if (!code) return;
    if (PROMO_CODES[code]) {
      setAppliedPromo(code);
      setPromoError("");
      showToast("Promo applied", `${code} — ${PROMO_CODES[code].label}`);
    } else {
      setPromoError("Code not recognized. Try LOWKEY10 or GLOW15.");
    }
  };

  const handlePlaceOrder = (e: React.FormEvent) => {
    e.preventDefault();
    if (!user) return;
    if (
      !fullName.trim() ||
      !email.trim() ||
      !address.trim() ||
      !city.trim() ||
      !postalCode.trim()
    ) {
      setFormError("Please complete all required shipping fields.");
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      setFormError("Please enter a valid email address.");
      return;
    }

    setFormError("");
    const ref = `LK-${Date.now().toString().slice(-6)}`;
    recordOrder({
      id: ref,
      items: cart,
      total: grandTotal,
      paymentMethod,
      city: city.trim(),
    });
    setOrderTotal(grandTotal);
    setOrderRef(ref);
    clearCart();
  };

  if (!hydrated) {
    return (
      <div className="py-28 text-center text-xs uppercase tracking-[0.2em] text-ink-muted">
        Preparing checkout...
      </div>
    );
  }

  if (orderRef) {
    return (
      <div className="light-page-surface min-h-[75vh]">
        <div className="mx-auto max-w-2xl px-4 py-24 text-center sm:px-6 animate-fade-up">
        <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-maroon text-ivory shadow-lg">
          <CheckCircle2 className="h-8 w-8" strokeWidth={1.6} />
        </div>
        <p className="mt-6 text-[11px] font-medium uppercase tracking-[0.26em] text-maroon">
          Order Confirmed · {orderRef}
        </p>
        <h1 className="mt-3 font-serif text-4xl font-normal text-ink sm:text-5xl">
          Thank you, {fullName.split(" ")[0] || "Member"}.
        </h1>
        <p className="mx-auto mt-4 max-w-md text-sm leading-relaxed text-ink-muted">
          Your order of{" "}
          <strong className="text-ink">{formatPrice(orderTotal)}</strong> is saved to your member history. A receipt would be sent to{" "}
          <span className="text-ink">{email}</span>.
        </p>
        <div className="mt-10 flex flex-wrap justify-center gap-4">
          <Link
            href="/account"
            className="btn-sheen bg-maroon px-7 py-3.5 text-xs font-medium uppercase tracking-[0.2em] text-ivory transition hover:bg-maroon-deep"
          >
            View Order History
          </Link>
          <Link
            href="/shop"
            className="border border-line bg-white px-7 py-3.5 text-xs font-medium uppercase tracking-[0.2em] text-ink transition hover:border-maroon"
          >
            Continue Shopping
          </Link>
        </div>
        </div>
      </div>
    );
  }

  if (cart.length === 0) {
    return (
      <div className="light-page-surface min-h-[75vh]">
        <div className="mx-auto max-w-xl px-4 py-24 text-center sm:px-6">
          <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full border border-line bg-surface text-maroon">
            <ShoppingBag className="h-6 w-6" strokeWidth={1.4} />
          </div>
          <h1 className="mt-5 font-serif text-4xl text-ink">Your bag is empty</h1>
          <p className="mt-2 text-sm text-ink-muted">
            Add formulas from the collection before proceeding to checkout.
          </p>
          <Link
            href="/shop"
            className="mt-7 inline-block bg-maroon px-7 py-3.5 text-xs font-medium uppercase tracking-[0.2em] text-ivory transition hover:bg-maroon-deep"
          >
            Browse Formulas
          </Link>
        </div>
      </div>
    );
  }

  // Mandatory login gate before purchasing.
  if (!user) {
    return (
      <div className="light-page-surface min-h-[75vh]">
        <div className="mx-auto max-w-5xl px-4 py-16 sm:px-6 lg:py-24">
        <div className="grid grid-cols-1 overflow-hidden border border-line bg-white shadow-xl lg:grid-cols-12">
          <div className="flex flex-col justify-center bg-gradient-to-br from-maroon via-maroon-deep to-ink p-8 text-ivory sm:p-12 lg:col-span-7">
            <div className="flex h-12 w-12 items-center justify-center rounded-full border border-ivory/25 bg-white/10 text-ivory">
              <Lock className="h-5 w-5" />
            </div>
            <p className="mt-6 text-[10px] font-medium uppercase tracking-[0.26em] text-ivory/75">
              Sign In Required
            </p>
            <h1 className="mt-2 font-serif text-4xl font-normal leading-tight sm:text-5xl">
              Please sign in to complete your order.
            </h1>
            <p className="mt-4 max-w-md text-sm leading-relaxed text-ivory/80">
              Your {cart.length} {cart.length === 1 ? "formula" : "formulas"} stay reserved in your bag. Log in or create a free LOWKEY account to unlock member checkout and order tracking.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link
                href="/login?next=/checkout"
                className="btn-sheen inline-flex items-center gap-2 bg-ivory px-7 py-3.5 text-xs font-medium uppercase tracking-[0.2em] text-maroon transition hover:bg-white"
              >
                Sign In / Register
                <ArrowRight className="h-3.5 w-3.5" />
              </Link>
              <Link
                href="/shop"
                className="inline-flex items-center gap-2 border border-ivory/35 px-6 py-3.5 text-xs font-medium uppercase tracking-[0.2em] text-ivory transition hover:bg-white/10"
              >
                Keep Shopping
              </Link>
            </div>
          </div>

          <div className="bg-surface/60 p-8 lg:col-span-5">
            <p className="text-[11px] font-medium uppercase tracking-[0.2em] text-ink-muted">
              Reserved In Your Bag
            </p>
            <ul className="mt-4 divide-y divide-line">
              {cart.map((item) => (
                <li key={item.key} className="flex items-center gap-3 py-3">
                  <div className="relative h-16 w-14 shrink-0 overflow-hidden bg-surface">
                    <Image
                      src={item.image}
                      alt={item.name}
                      fill
                      sizes="56px"
                      className="object-cover"
                    />
                  </div>
                  <div className="min-w-0 flex-1 text-xs">
                    <p className="truncate font-medium text-ink">{item.name}</p>
                    <p className="text-ink-muted">
                      {item.size} × {item.quantity}
                    </p>
                  </div>
                  <p className="text-xs font-medium tabular-nums text-ink">
                    {formatPrice(item.price * item.quantity)}
                  </p>
                </li>
              ))}
            </ul>
            <div className="mt-4 flex items-baseline justify-between border-t border-line pt-4">
              <span className="text-[11px] uppercase tracking-[0.16em] text-ink-muted">
                Subtotal
              </span>
              <span className="font-serif text-2xl tabular-nums text-ink">
                {formatPrice(cartSubtotal)}
              </span>
            </div>
          </div>
        </div>
      </div>
      </div>
    );
  }

  return (
    <div className="light-page-surface min-h-[75vh]">
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8 lg:py-16">
      <Link
        href="/shop"
        className="inline-flex items-center gap-1.5 text-[11px] uppercase tracking-[0.18em] text-ink-muted transition hover:text-maroon"
      >
        <ArrowLeft className="h-3.5 w-3.5" />
        Back to Shopping
      </Link>

      <div className="mt-4 flex flex-wrap items-baseline justify-between gap-2">
        <h1 className="font-serif text-4xl font-normal text-ink sm:text-5xl">
          Checkout
        </h1>
        <p className="text-xs text-ink-muted">
          Signed in as <strong className="text-maroon">{user.name}</strong> ({user.email})
        </p>
      </div>

      <form
        onSubmit={handlePlaceOrder}
        className="mt-10 grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-14"
      >
        {/* Left: Customer & Shipping */}
        <div className="space-y-10 lg:col-span-7">
          <section className="border-t border-line pt-6">
            <h2 className="text-xs font-medium uppercase tracking-[0.2em] text-ink">
              1. Contact &amp; Shipping Details
            </h2>
            <div className="mt-5 grid grid-cols-1 gap-4 sm:grid-cols-2">
              <div className="sm:col-span-2">
                <label className="mb-1.5 block text-xs text-ink-muted">
                  Full Name *
                </label>
                <input
                  type="text"
                  value={fullName}
                  onChange={(e) => setFullName(e.target.value)}
                  placeholder="Maya Kapoor"
                  className="w-full border border-line bg-white px-4 py-3 text-sm text-ink focus:border-maroon focus:outline-none"
                />
              </div>
              <div>
                <label className="mb-1.5 block text-xs text-ink-muted">
                  Email Address *
                </label>
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="maya@lowkeyskin.in"
                  className="w-full border border-line bg-white px-4 py-3 text-sm text-ink focus:border-maroon focus:outline-none"
                />
              </div>
              <div>
                <label className="mb-1.5 block text-xs text-ink-muted">
                  Phone Number
                </label>
                <input
                  type="tel"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  placeholder="+91 98765 43210"
                  className="w-full border border-line bg-white px-4 py-3 text-sm text-ink focus:border-maroon focus:outline-none"
                />
              </div>
              <div className="sm:col-span-2">
                <label className="mb-1.5 block text-xs text-ink-muted">
                  Street Address *
                </label>
                <input
                  type="text"
                  value={address}
                  onChange={(e) => setAddress(e.target.value)}
                  placeholder="14 Indiranagar 100 Feet Rd"
                  className="w-full border border-line bg-white px-4 py-3 text-sm text-ink focus:border-maroon focus:outline-none"
                />
              </div>
              <div>
                <label className="mb-1.5 block text-xs text-ink-muted">
                  City *
                </label>
                <input
                  type="text"
                  value={city}
                  onChange={(e) => setCity(e.target.value)}
                  placeholder="Bengaluru"
                  className="w-full border border-line bg-white px-4 py-3 text-sm text-ink focus:border-maroon focus:outline-none"
                />
              </div>
              <div>
                <label className="mb-1.5 block text-xs text-ink-muted">
                  PIN Code *
                </label>
                <input
                  type="text"
                  value={postalCode}
                  onChange={(e) => setPostalCode(e.target.value)}
                  placeholder="560038"
                  className="w-full border border-line bg-white px-4 py-3 text-sm text-ink focus:border-maroon focus:outline-none"
                />
              </div>
            </div>
          </section>

          <section className="border-t border-line pt-6">
            <h2 className="text-xs font-medium uppercase tracking-[0.2em] text-ink">
              2. Payment Method (Simulated)
            </h2>
            <div className="mt-5 grid grid-cols-1 gap-3 sm:grid-cols-3">
              {[
                { id: "card", label: "Credit / Debit Card" },
                { id: "upi", label: "UPI / Netbanking" },
                { id: "cod", label: "Cash on Delivery" },
              ].map((method) => (
                <button
                  key={method.id}
                  type="button"
                  onClick={() =>
                    setPaymentMethod(method.id as "card" | "upi" | "cod")
                  }
                  className={`border px-4 py-3.5 text-xs font-medium transition ${
                    paymentMethod === method.id
                      ? "border-maroon bg-maroon-tint text-maroon"
                      : "border-line bg-white text-ink hover:border-ink"
                  }`}
                >
                  {method.label}
                </button>
              ))}
            </div>
            <p className="mt-3 flex items-center gap-1.5 text-[11px] text-ink-muted">
              <Lock className="h-3 w-3 text-maroon" />
              Evaluation storefront — no real payment credentials are collected or charged.
            </p>
          </section>

          {formError && (
            <div className="border border-maroon/30 bg-maroon-tint px-4 py-3 text-xs text-maroon">
              {formError}
            </div>
          )}
        </div>

        {/* Right: Summary */}
        <aside className="lg:col-span-5">
          <div className="border border-line bg-white p-6 shadow-sm sm:p-8">
            <h2 className="text-xs font-medium uppercase tracking-[0.2em] text-ink">
              Order Summary
            </h2>

            <ul className="mt-5 divide-y divide-line">
              {cart.map((item) => (
                <li key={item.key} className="flex gap-3.5 py-3.5">
                  <div className="relative h-20 w-16 shrink-0 overflow-hidden bg-surface">
                    <Image
                      src={item.image}
                      alt={item.name}
                      fill
                      sizes="64px"
                      className="object-cover"
                    />
                  </div>
                  <div className="flex flex-1 flex-col justify-between">
                    <div>
                      <p className="text-sm font-medium leading-snug text-ink">
                        {item.name}
                      </p>
                      <p className="text-xs text-ink-muted">
                        {item.color} · {item.size} × {item.quantity}
                      </p>
                    </div>
                    <p className="text-sm font-medium tabular-nums text-ink">
                      {formatPrice(item.price * item.quantity)}
                    </p>
                  </div>
                </li>
              ))}
            </ul>

            <div className="mt-5 border-t border-line pt-5">
              <label className="mb-2 flex items-center gap-1.5 text-[11px] uppercase tracking-[0.16em] text-ink-muted">
                <Tag className="h-3 w-3 text-maroon" />
                Promo Code
              </label>
              <div className="flex gap-2">
                <input
                  type="text"
                  value={promoInput}
                  onChange={(e) => setPromoInput(e.target.value)}
                  placeholder="Try LOWKEY10"
                  className="flex-1 border border-line bg-canvas px-3 py-2 text-xs uppercase tracking-wider text-ink focus:border-maroon focus:outline-none"
                />
                <button
                  type="button"
                  onClick={handleApplyPromo}
                  className="border border-ink bg-ink px-4 py-2 text-[11px] font-medium uppercase tracking-[0.16em] text-ivory transition hover:border-maroon hover:bg-maroon"
                >
                  Apply
                </button>
              </div>
              {promoError && (
                <p className="mt-1.5 text-xs text-maroon">{promoError}</p>
              )}
              {appliedPromo && (
                <p className="mt-1.5 text-xs text-maroon">
                  Applied <strong>{appliedPromo}</strong> (
                  {PROMO_CODES[appliedPromo].label}).
                </p>
              )}
            </div>

            <dl className="mt-5 space-y-2.5 border-t border-line pt-5 text-sm">
              <div className="flex justify-between text-ink-muted">
                <dt>Subtotal</dt>
                <dd className="tabular-nums text-ink">
                  {formatPrice(cartSubtotal)}
                </dd>
              </div>
              {discountAmount > 0 && (
                <div className="flex justify-between text-maroon">
                  <dt>Discount ({appliedPromo})</dt>
                  <dd className="tabular-nums">−{formatPrice(discountAmount)}</dd>
                </div>
              )}
              <div className="flex justify-between text-ink-muted">
                <dt>Shipping</dt>
                <dd className="tabular-nums text-ink">
                  {shippingFee === 0 ? "Complimentary" : formatPrice(shippingFee)}
                </dd>
              </div>
              <div className="flex items-baseline justify-between border-t border-line pt-4">
                <dt className="text-xs font-medium uppercase tracking-[0.18em] text-ink">
                  Total
                </dt>
                <dd className="font-serif text-3xl tabular-nums text-ink">
                  {formatPrice(grandTotal)}
                </dd>
              </div>
            </dl>

            <button
              type="submit"
              className="btn-sheen mt-6 w-full bg-maroon py-4 text-xs font-medium uppercase tracking-[0.22em] text-ivory transition hover:bg-maroon-deep"
            >
              Place Order · {formatPrice(grandTotal)}
            </button>
          </div>
        </aside>
      </form>
      </div>
    </div>
  );
}
