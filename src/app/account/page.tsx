"use client";

import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect } from "react";
import {
  ArrowRight,
  Heart,
  LogOut,
  Package,
  ShoppingBag,
  Sparkles,
  User,
} from "lucide-react";
import { useStore } from "@/context/StoreContext";
import { formatPrice } from "@/lib/format";

export default function AccountPage() {
  const router = useRouter();
  const { user, hydrated, orders, wishlistProducts, cartCount, logout } =
    useStore();

  useEffect(() => {
    if (hydrated && !user) {
      router.replace("/login?next=/account");
    }
  }, [hydrated, user, router]);

  if (!hydrated || !user) {
    return (
      <div className="py-28 text-center text-xs uppercase tracking-[0.2em] text-ink-muted">
        Loading your profile...
      </div>
    );
  }

  return (
    <div className="light-page-surface min-h-[75vh]">
      <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6 lg:px-8 lg:py-16">
      {/* Header Banner */}
      <div className="relative overflow-hidden bg-gradient-to-r from-maroon via-maroon-deep to-ink px-6 py-10 text-ivory sm:px-10">
        <div className="relative z-10 flex flex-col justify-between gap-6 sm:flex-row sm:items-center">
          <div className="flex items-center gap-4">
            <div className="flex h-16 w-16 items-center justify-center rounded-full border border-ivory/35 bg-white/10 font-serif text-3xl text-ivory">
              {user.name.charAt(0).toUpperCase()}
            </div>
            <div>
              <p className="inline-flex items-center gap-1.5 text-[10px] font-medium uppercase tracking-[0.24em] text-ivory/70">
                <Sparkles className="h-3 w-3" />
                LOWKEY Member
              </p>
              <h1 className="font-serif text-3xl font-normal sm:text-4xl">
                {user.name}
              </h1>
              <p className="text-xs text-ivory/75">{user.email}</p>
            </div>
          </div>
          <button
            type="button"
            onClick={() => {
              logout();
              router.push("/");
            }}
            className="inline-flex w-fit items-center gap-2 border border-ivory/35 px-5 py-2.5 text-[11px] font-medium uppercase tracking-[0.2em] text-ivory transition hover:bg-ivory hover:text-maroon"
          >
            <LogOut className="h-3.5 w-3.5" />
            Sign Out
          </button>
        </div>
      </div>

      {/* Member Quick Stats */}
      <div className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-3">
        <div className="border border-line bg-white p-6">
          <div className="flex items-center justify-between text-ink-muted">
            <span className="text-[11px] uppercase tracking-[0.18em]">
              Skin Profile
            </span>
            <User className="h-4 w-4 text-maroon" />
          </div>
          <p className="mt-3 font-serif text-2xl text-ink">{user.skinType}</p>
        </div>
        <Link
          href="/wishlist"
          className="border border-line bg-white p-6 transition hover:border-maroon"
        >
          <div className="flex items-center justify-between text-ink-muted">
            <span className="text-[11px] uppercase tracking-[0.18em]">
              Saved Routine
            </span>
            <Heart className="h-4 w-4 text-maroon" />
          </div>
          <p className="mt-3 font-serif text-2xl tabular-nums text-ink">
            {wishlistProducts.length} Formulas
          </p>
        </Link>
        <Link
          href="/checkout"
          className="border border-line bg-white p-6 transition hover:border-maroon"
        >
          <div className="flex items-center justify-between text-ink-muted">
            <span className="text-[11px] uppercase tracking-[0.18em]">
              Active Bag
            </span>
            <ShoppingBag className="h-4 w-4 text-maroon" />
          </div>
          <p className="mt-3 font-serif text-2xl tabular-nums text-ink">
            {cartCount} Items
          </p>
        </Link>
      </div>

      {/* Order History */}
      <section className="mt-12">
        <div className="flex items-center justify-between border-b border-line pb-4">
          <h2 className="font-serif text-3xl font-normal text-ink">
            Order History
          </h2>
          <span className="text-xs uppercase tracking-[0.18em] text-ink-muted tabular-nums">
            {orders.length} {orders.length === 1 ? "Order" : "Orders"}
          </span>
        </div>

        {orders.length === 0 ? (
          <div className="mt-6 border border-line bg-white p-12 text-center">
            <Package className="mx-auto h-7 w-7 text-maroon" strokeWidth={1.4} />
            <p className="mt-3 font-serif text-2xl text-ink">No orders yet</p>
            <p className="mt-1 text-xs text-ink-muted">
              Once you complete a purchase, every formula and delivery summary appears here.
            </p>
            <Link
              href="/shop"
              className="mt-6 inline-flex items-center gap-2 bg-maroon px-6 py-3 text-[11px] font-medium uppercase tracking-[0.2em] text-ivory transition hover:bg-maroon-deep"
            >
              Explore Collection
              <ArrowRight className="h-3.5 w-3.5" />
            </Link>
          </div>
        ) : (
          <div className="mt-6 space-y-5">
            {orders.map((order) => (
              <div
                key={order.id}
                className="border border-line bg-white p-6"
              >
                <div className="flex flex-wrap items-center justify-between gap-3 border-b border-line pb-4">
                  <div>
                    <p className="text-xs font-medium uppercase tracking-[0.18em] text-maroon">
                      Order {order.id}
                    </p>
                    <p className="mt-0.5 text-xs text-ink-muted">
                      Placed on {order.date} · {order.city} ·{" "}
                      {order.paymentMethod.toUpperCase()}
                    </p>
                  </div>
                  <p className="font-serif text-2xl tabular-nums text-ink">
                    {formatPrice(order.total)}
                  </p>
                </div>
                <div className="mt-4 flex flex-wrap gap-4">
                  {order.items.map((item) => (
                    <div key={item.key} className="flex items-center gap-3">
                      <div className="relative h-14 w-12 overflow-hidden bg-surface">
                        <Image
                          src={item.image}
                          alt={item.name}
                          fill
                          sizes="48px"
                          className="object-cover"
                        />
                      </div>
                      <div className="text-xs">
                        <p className="font-medium text-ink">{item.name}</p>
                        <p className="text-ink-muted">
                          {item.size} × {item.quantity}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        )}
      </section>
      </div>
    </div>
  );
}
