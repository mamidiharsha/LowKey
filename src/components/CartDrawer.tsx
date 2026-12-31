"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect } from "react";
import { ArrowRight, Minus, Plus, ShoppingBag, Trash2, X } from "lucide-react";
import { useStore } from "@/context/StoreContext";
import { FREE_SHIPPING_THRESHOLD, formatPrice } from "@/lib/format";

export function CartDrawer() {
  const {
    cart,
    user,
    isCartOpen,
    closeCart,
    cartCount,
    cartSubtotal,
    updateQuantity,
    removeFromCart,
    clearCart,
  } = useStore();

  useEffect(() => {
    if (!isCartOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") closeCart();
    };
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [isCartOpen, closeCart]);

  if (!isCartOpen) return null;

  const remainingForFreeShipping = Math.max(0, FREE_SHIPPING_THRESHOLD - cartSubtotal);
  const progress = Math.min(100, (cartSubtotal / FREE_SHIPPING_THRESHOLD) * 100);

  return (
    <div className="fixed inset-0 z-50 flex justify-end" role="dialog" aria-modal="true" aria-label="Shopping bag">
      <button
        type="button"
        aria-label="Close shopping bag backdrop"
        onClick={closeCart}
        className="fixed inset-0 bg-ink/50 backdrop-blur-[2px] transition-opacity"
      />

      <aside className="light-page-surface relative z-10 flex h-full w-full max-w-md flex-col text-ink shadow-2xl animate-drawer-in">
        {/* Header */}
        <div className="flex items-center justify-between border-b border-line px-6 py-5">
          <div className="flex items-center gap-2.5">
            <ShoppingBag className="h-4 w-4 text-maroon" strokeWidth={1.75} />
            <h2 className="text-xs font-medium uppercase tracking-[0.2em] text-ink">
              Your Bag ({cartCount})
            </h2>
          </div>
          <div className="flex items-center gap-3">
            {cart.length > 0 && (
              <button
                type="button"
                onClick={clearCart}
                className="text-[11px] uppercase tracking-[0.12em] text-ink-muted underline-offset-4 transition hover:text-maroon hover:underline"
              >
                Clear
              </button>
            )}
            <button
              type="button"
              onClick={closeCart}
              aria-label="Close bag"
              className="p-1 text-ink transition hover:text-maroon"
            >
              <X className="h-5 w-5" strokeWidth={1.5} />
            </button>
          </div>
        </div>

        {/* Free shipping indicator */}
        <div className="border-b border-line bg-maroon-tint/50 px-6 py-3">
          <p className="text-xs text-ink">
            {remainingForFreeShipping === 0 ? (
              <span className="font-medium text-maroon">
                Complimentary express shipping unlocked.
              </span>
            ) : (
              <>
                Add{" "}
                <span className="font-medium text-maroon">
                  {formatPrice(remainingForFreeShipping)}
                </span>{" "}
                more for complimentary shipping.
              </>
            )}
          </p>
          <div className="mt-2 h-[2px] w-full overflow-hidden bg-maroon/15">
            <div
              className="h-full bg-maroon transition-all duration-500"
              style={{ width: `${progress}%` }}
            />
          </div>
        </div>

        {/* Cart items */}
        <div className="flex-1 overflow-y-auto px-6 py-4">
          {cart.length === 0 ? (
            <div className="flex h-full flex-col items-center justify-center text-center">
              <div className="mb-4 flex h-14 w-14 items-center justify-center rounded-full border border-line bg-surface text-maroon">
                <ShoppingBag className="h-6 w-6" strokeWidth={1.3} />
              </div>
              <p className="font-serif text-2xl text-ink">Your bag is empty</p>
              <p className="mt-1.5 max-w-[240px] text-xs leading-relaxed text-ink-muted">
                Explore gentle facewashes, Vitamin C serums, ceramide barrier creams, and daily wellness staples.
              </p>
              <Link
                href="/shop"
                onClick={closeCart}
                className="mt-6 inline-flex items-center gap-2 bg-maroon px-6 py-3 text-[11px] font-medium uppercase tracking-[0.2em] text-ivory transition hover:bg-maroon-deep"
              >
                Explore Collection
                <ArrowRight className="h-3.5 w-3.5" />
              </Link>
            </div>
          ) : (
            <ul className="divide-y divide-line">
              {cart.map((item) => (
                <li key={item.key} className="flex gap-4 py-4">
                  <Link
                    href={`/product/${item.slug}`}
                    onClick={closeCart}
                    className="relative h-24 w-20 shrink-0 overflow-hidden bg-surface"
                  >
                    <Image
                      src={item.image}
                      alt={item.name}
                      fill
                      sizes="80px"
                      className="object-cover"
                    />
                  </Link>
                  <div className="flex flex-1 flex-col justify-between">
                    <div className="flex items-start justify-between gap-2">
                      <div>
                        <Link
                          href={`/product/${item.slug}`}
                          onClick={closeCart}
                          className="text-sm font-medium leading-snug text-ink transition hover:text-maroon"
                        >
                          {item.name}
                        </Link>
                        <p className="mt-0.5 text-xs text-ink-muted">
                          {item.color} · {item.size}
                        </p>
                      </div>
                      <button
                        type="button"
                        onClick={() => removeFromCart(item.key)}
                        aria-label={`Remove ${item.name}`}
                        className="p-0.5 text-ink-muted transition hover:text-maroon"
                      >
                        <Trash2 className="h-3.5 w-3.5" />
                      </button>
                    </div>

                    <div className="mt-3 flex items-center justify-between">
                      <div className="inline-flex items-center border border-line bg-white">
                        <button
                          type="button"
                          onClick={() => updateQuantity(item.key, item.quantity - 1)}
                          aria-label="Decrease quantity"
                          className="flex h-7 w-7 items-center justify-center text-ink transition hover:bg-surface"
                        >
                          <Minus className="h-3 w-3" />
                        </button>
                        <span className="w-7 text-center text-xs font-medium tabular-nums">
                          {item.quantity}
                        </span>
                        <button
                          type="button"
                          onClick={() => updateQuantity(item.key, item.quantity + 1)}
                          aria-label="Increase quantity"
                          className="flex h-7 w-7 items-center justify-center text-ink transition hover:bg-surface"
                        >
                          <Plus className="h-3 w-3" />
                        </button>
                      </div>
                      <p className="text-sm font-medium tabular-nums text-ink">
                        {formatPrice(item.price * item.quantity)}
                      </p>
                    </div>
                  </div>
                </li>
              ))}
            </ul>
          )}
        </div>

        {/* Footer */}
        {cart.length > 0 && (
          <div className="border-t border-line bg-white px-6 py-5">
            <div className="flex items-baseline justify-between">
              <span className="text-xs uppercase tracking-[0.16em] text-ink-muted">
                Subtotal
              </span>
              <span className="font-serif text-2xl tabular-nums text-ink">
                {formatPrice(cartSubtotal)}
              </span>
            </div>
            <p className="mt-1 text-[11px] text-ink-muted">
              Taxes calculated at checkout. Use code <strong className="text-maroon">LOWKEY10</strong> for 10% off.
            </p>
            <Link
              href={user ? "/checkout" : "/login?next=/checkout"}
              onClick={closeCart}
              className="btn-sheen mt-4 flex w-full items-center justify-center gap-2 bg-ink py-3.5 text-xs font-medium uppercase tracking-[0.2em] text-ivory transition hover:bg-maroon"
            >
              {user ? "Proceed to Checkout" : "Sign In to Checkout"}
              <ArrowRight className="h-3.5 w-3.5" />
            </Link>
            {!user && (
              <p className="mt-2 text-center text-[10px] uppercase tracking-[0.14em] text-ink-muted">
                Member sign-in required to place your order
              </p>
            )}
            <button
              type="button"
              onClick={closeCart}
              className="mt-2.5 w-full py-2 text-[11px] uppercase tracking-[0.16em] text-ink-muted transition hover:text-ink"
            >
              Continue Shopping
            </button>
          </div>
        )}
      </aside>
    </div>
  );
}
