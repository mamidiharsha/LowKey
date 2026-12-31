"use client";

import Link from "next/link";
import { ArrowRight, Heart } from "lucide-react";
import { useStore } from "@/context/StoreContext";
import { ProductCard } from "@/components/ProductCard";

export default function WishlistPage() {
  const { wishlistProducts } = useStore();

  return (
    <div className="light-page-surface min-h-[75vh]">
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8 lg:py-16">
      <div className="border-b border-line pb-8">
        <p className="text-[11px] font-medium uppercase tracking-[0.26em] text-maroon">
          Curated by You
        </p>
        <div className="mt-2 flex items-end justify-between">
          <h1 className="font-serif text-4xl font-normal text-ink sm:text-5xl">
            Saved Pieces
          </h1>
          <p className="text-xs uppercase tracking-[0.18em] text-ink-muted tabular-nums">
            {wishlistProducts.length}{" "}
            {wishlistProducts.length === 1 ? "Item" : "Items"}
          </p>
        </div>
      </div>

      {wishlistProducts.length === 0 ? (
        <div className="flex flex-col items-center justify-center py-24 text-center">
          <div className="mb-4 flex h-14 w-14 items-center justify-center rounded-full border border-line bg-surface text-maroon">
            <Heart className="h-6 w-6" strokeWidth={1.3} />
          </div>
          <p className="font-serif text-3xl text-ink">Nothing saved yet</p>
          <p className="mt-2 max-w-sm text-sm text-ink-muted">
            Tap the heart icon on any piece to keep a quiet shortlist here for later.
          </p>
          <Link
            href="/shop"
            className="mt-7 inline-flex items-center gap-2 bg-maroon px-6 py-3.5 text-xs font-medium uppercase tracking-[0.2em] text-ivory transition hover:bg-maroon-deep"
          >
            Explore Collection
            <ArrowRight className="h-3.5 w-3.5" />
          </Link>
        </div>
      ) : (
        <div className="mt-10 grid grid-cols-2 gap-x-4 gap-y-10 sm:gap-x-6 lg:grid-cols-4">
          {wishlistProducts.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      )}
      </div>
    </div>
  );
}
