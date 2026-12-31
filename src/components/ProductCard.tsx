"use client";

import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { Eye, Heart, Plus, ShoppingBag, Sparkles, X } from "lucide-react";
import type { Product } from "@/data/products";
import { useStore } from "@/context/StoreContext";
import { cn, formatPrice } from "@/lib/format";

interface ProductCardProps {
  product: Product;
  priority?: boolean;
  dark?: boolean;
}

export function ProductCard({
  product,
  priority = false,
  dark = false,
}: ProductCardProps) {
  const router = useRouter();
  const { user, addToCart, toggleWishlist, isInWishlist, showToast } = useStore();
  const saved = isInWishlist(product.id);

  // Real 3D mouse-tracking tilt + specular sheen
  const [tilt, setTilt] = useState({ rx: 0, ry: 0, gx: 50, gy: 50 });
  const [quickOpen, setQuickOpen] = useState(false);
  const [qvVariant, setQvVariant] = useState(product.colors[0]?.name ?? "");
  const [qvSize, setQvSize] = useState(product.sizes[0] ?? "30 ml");

  const handleMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width;
    const y = (e.clientY - rect.top) / rect.height;
    setTilt({
      rx: (0.5 - y) * 9,
      ry: (x - 0.5) * 9,
      gx: x * 100,
      gy: y * 100,
    });
  };

  const resetTilt = () => setTilt({ rx: 0, ry: 0, gx: 50, gy: 50 });

  const handleBuyNow = () => {
    addToCart(product, { color: qvVariant, size: qvSize, silent: true });
    setQuickOpen(false);
    if (!user) {
      showToast("Sign in required", "Please log in to complete your purchase.");
      router.push("/login?next=/checkout");
    } else {
      router.push("/checkout");
    }
  };

  return (
    <>
      <article className="group flex flex-col [perspective:1000px]">
        {/* 3D Tilt Glass Studio Frame */}
        <div
          onMouseMove={handleMove}
          onMouseLeave={resetTilt}
          style={{
            transform: `rotateX(${tilt.rx}deg) rotateY(${tilt.ry}deg)`,
          }}
          className={cn(
            "relative aspect-[3/4] w-full overflow-hidden rounded-2xl transition-all duration-300 ease-out will-change-transform",
            dark
              ? "border border-ivory/15 bg-[#160f12] group-hover:border-ivory/40 group-hover:shadow-[0_24px_60px_rgba(72,6,18,0.45)]"
              : "border border-ink/10 bg-[#f3efea] group-hover:border-maroon/40 group-hover:shadow-[0_24px_55px_rgba(72,6,18,0.18)]"
          )}
        >
          <Link
            href={`/product/${product.slug}`}
            className="block h-full w-full"
            aria-label={product.name}
          >
            <Image
              src={product.image}
              alt={product.name}
              fill
              priority={priority}
              sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 25vw"
              className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.05]"
            />
          </Link>

          {/* Dynamic cursor-tracking specular glass sheen */}
          <div
            aria-hidden="true"
            style={{
              background: `radial-gradient(circle at ${tilt.gx}% ${tilt.gy}%, rgba(251,235,214,0.28) 0%, transparent 55%)`,
            }}
            className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-300 group-hover:opacity-100"
          />

          {/* Futuristic status badge */}
          {product.badge && (
            <span
              className={cn(
                "pointer-events-none absolute left-3 top-3 rounded-full px-3 py-1 text-[9px] font-semibold uppercase tracking-[0.2em] backdrop-blur-md",
                product.badge === "Limited"
                  ? "border border-ivory/25 bg-maroon/90 text-ivory"
                  : product.badge === "Bestseller"
                    ? "border border-ivory/20 bg-ink/90 text-ivory"
                    : "border border-ink/10 bg-white/90 text-ink"
              )}
            >
              {product.badge}
            </span>
          )}

          {/* Top-right Actions: Wishlist + Quick View */}
          <div className="absolute right-3 top-3 flex flex-col gap-2">
            <button
              type="button"
              onClick={() => toggleWishlist(product)}
              aria-label={
                saved
                  ? `Remove ${product.name} from wishlist`
                  : `Save ${product.name} to wishlist`
              }
              className={cn(
                "flex h-8 w-8 items-center justify-center rounded-full border backdrop-blur-md transition",
                saved
                  ? "border-maroon bg-maroon text-ivory shadow-lg"
                  : "border-ink/10 bg-white/90 text-ink hover:border-maroon hover:text-maroon"
              )}
            >
              <Heart
                className={cn("h-3.5 w-3.5", saved && "fill-current")}
                strokeWidth={1.7}
              />
            </button>
            <button
              type="button"
              onClick={() => setQuickOpen(true)}
              aria-label={`Quick view ${product.name}`}
              className="flex h-8 w-8 translate-x-2 items-center justify-center rounded-full border border-ink/10 bg-white/90 text-ink opacity-0 backdrop-blur-md transition-all duration-300 hover:border-maroon hover:bg-maroon hover:text-ivory group-hover:translate-x-0 group-hover:opacity-100"
            >
              <Eye className="h-3.5 w-3.5" strokeWidth={1.7} />
            </button>
          </div>

          {/* Hover Quick-Add CTA */}
          <div className="pointer-events-none absolute inset-x-3 bottom-3 translate-y-2 opacity-0 transition-all duration-300 group-hover:pointer-events-auto group-hover:translate-y-0 group-hover:opacity-100">
            <button
              type="button"
              onClick={() =>
                addToCart(product, {
                  color: product.colors[0]?.name,
                  size: product.sizes[0],
                })
              }
              className="btn-sheen flex w-full items-center justify-center gap-1.5 rounded-full bg-ink/90 py-2.5 text-[10px] font-medium uppercase tracking-[0.2em] text-ivory shadow-xl backdrop-blur-md transition hover:bg-maroon"
            >
              <Plus className="h-3.5 w-3.5" />
              Quick Add · {product.sizes[0]}
            </button>
          </div>
        </div>

        {/* Product Copy */}
        <div className="mt-4 flex flex-1 flex-col">
          <div className="flex items-start justify-between gap-2">
            <Link
              href={`/product/${product.slug}`}
              className={cn(
                "text-sm font-medium leading-snug transition",
                dark
                  ? "text-ivory hover:text-ivory/80"
                  : "text-ink hover:text-maroon"
              )}
            >
              {product.name}
            </Link>
            <div className="shrink-0 text-right">
              <p
                className={cn(
                  "text-sm font-semibold tabular-nums",
                  dark ? "text-ivory" : "text-ink"
                )}
              >
                {formatPrice(product.price)}
              </p>
              {product.compareAtPrice && (
                <p
                  className={cn(
                    "text-[11px] tabular-nums line-through",
                    dark ? "text-ivory/45" : "text-ink-muted"
                  )}
                >
                  {formatPrice(product.compareAtPrice)}
                </p>
              )}
            </div>
          </div>

          <p
            className={cn(
              "mt-0.5 text-xs",
              dark ? "text-ivory/60" : "text-ink-muted"
            )}
          >
            {product.subtitle}
          </p>

          {/* Swatch Dots + Routine Step */}
          <div className="mt-2.5 flex items-center justify-between gap-2">
            <div className="flex items-center gap-1.5">
              {product.colors.map((color) => (
                <span
                  key={color.name}
                  title={color.name}
                  className={cn(
                    "h-3 w-3 rounded-full border",
                    dark ? "border-ivory/35" : "border-ink/20"
                  )}
                  style={{ backgroundColor: color.hex }}
                />
              ))}
            </div>
            <span
              className={cn(
                "text-[10px] uppercase tracking-[0.14em]",
                dark ? "text-ivory/50" : "text-ink-muted/80"
              )}
            >
              {product.routineStep.split("·")[0]}
            </span>
          </div>
        </div>
      </article>

      {/* Holographic Quick-View Modal */}
      {quickOpen && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4"
          role="dialog"
          aria-modal="true"
          aria-label={`Quick view ${product.name}`}
        >
          <button
            type="button"
            aria-label="Close quick view"
            onClick={() => setQuickOpen(false)}
            className="fixed inset-0 bg-black/75 backdrop-blur-sm"
          />
          <div className="glass-panel-strong relative z-10 grid w-full max-w-3xl grid-cols-1 overflow-hidden rounded-3xl text-ivory shadow-[0_30px_100px_rgba(0,0,0,0.85)] sm:grid-cols-12 animate-fade-up">
            <button
              type="button"
              onClick={() => setQuickOpen(false)}
              aria-label="Close modal"
              className="absolute right-4 top-4 z-20 flex h-9 w-9 items-center justify-center rounded-full border border-ivory/25 bg-ink/80 text-ivory transition hover:bg-maroon"
            >
              <X className="h-4 w-4" />
            </button>

            <div className="relative aspect-[4/5] bg-surface-light sm:col-span-5 sm:aspect-auto">
              <Image
                src={product.image}
                alt={product.name}
                fill
                sizes="(max-width: 640px) 100vw, 320px"
                className="object-cover"
              />
            </div>

            <div className="flex flex-col justify-between p-6 sm:col-span-7 sm:p-8">
              <div>
                <p className="inline-flex items-center gap-1.5 text-[10px] font-medium uppercase tracking-[0.22em] text-ivory/70">
                  <Sparkles className="h-3 w-3" />
                  {product.routineStep} · {product.skinType}
                </p>
                <h3 className="mt-2 font-serif text-3xl font-normal text-ivory">
                  {product.name}
                </h3>
                <p className="mt-1 font-serif text-2xl tabular-nums text-ivory">
                  {formatPrice(product.price)}
                </p>
                <p className="mt-3 text-xs leading-relaxed text-ivory/75">
                  {product.description}
                </p>

                {/* Active chips */}
                <div className="mt-4 flex flex-wrap gap-1.5">
                  {product.keyActives.map((a) => (
                    <span
                      key={a}
                      className="rounded-full border border-ivory/20 bg-white/10 px-2.5 py-1 text-[10px] text-ivory"
                    >
                      {a}
                    </span>
                  ))}
                </div>

                {/* Variant & Volume */}
                <div className="mt-5 space-y-3">
                  <div className="flex flex-wrap gap-2">
                    {product.colors.map((v) => (
                      <button
                        key={v.name}
                        type="button"
                        onClick={() => setQvVariant(v.name)}
                        className={cn(
                          "rounded-full border px-3 py-1.5 text-[11px] transition",
                          qvVariant === v.name
                            ? "border-ivory bg-ivory text-maroon font-medium"
                            : "border-ivory/20 text-ivory/80 hover:border-ivory/50"
                        )}
                      >
                        {v.name}
                      </button>
                    ))}
                  </div>
                  <div className="flex flex-wrap gap-2">
                    {product.sizes.map((s) => (
                      <button
                        key={s}
                        type="button"
                        onClick={() => setQvSize(s)}
                        className={cn(
                          "rounded-full border px-3.5 py-1.5 text-[11px] font-medium transition",
                          qvSize === s
                            ? "border-ivory bg-maroon-soft text-ivory"
                            : "border-ivory/20 text-ivory/80 hover:border-ivory/50"
                        )}
                      >
                        {s}
                      </button>
                    ))}
                  </div>
                </div>
              </div>

              <div className="mt-6 flex flex-col gap-2.5 sm:flex-row">
                <button
                  type="button"
                  onClick={() => {
                    addToCart(product, {
                      color: qvVariant,
                      size: qvSize,
                      openDrawer: true,
                    });
                    setQuickOpen(false);
                  }}
                  className="btn-sheen flex flex-1 items-center justify-center gap-2 rounded-full bg-ivory py-3 text-[11px] font-medium uppercase tracking-[0.2em] text-maroon transition hover:bg-white"
                >
                  <ShoppingBag className="h-3.5 w-3.5" />
                  Add to Bag
                </button>
                <button
                  type="button"
                  onClick={handleBuyNow}
                  className="btn-sheen flex-1 rounded-full border border-ivory/35 bg-white/10 py-3 text-[11px] font-medium uppercase tracking-[0.2em] text-ivory transition hover:bg-maroon"
                >
                  Buy Now
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
