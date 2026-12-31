"use client";

import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";
import {
  Check,
  ChevronDown,
  ChevronRight,
  FlaskConical,
  Heart,
  Minus,
  Plus,
  RotateCcw,
  ShieldCheck,
  ShoppingBag,
  Sparkles,
  Truck,
  X,
} from "lucide-react";
import type { Product } from "@/data/products";
import { useStore } from "@/context/StoreContext";
import { cn, formatPrice } from "@/lib/format";

interface ProductDetailClientProps {
  product: Product;
}

export function ProductDetailClient({ product }: ProductDetailClientProps) {
  const router = useRouter();
  const { user, addToCart, toggleWishlist, isInWishlist, showToast } = useStore();

  const [activeImage, setActiveImage] = useState(0);
  const [selectedVariant, setSelectedVariant] = useState(product.colors[0]?.name ?? "");
  const [selectedSize, setSelectedSize] = useState(product.sizes[0] ?? "30 ml");
  const [quantity, setQuantity] = useState(1);
  const [openAccordion, setOpenAccordion] = useState<string>("details");
  const [routineModalOpen, setRoutineModalOpen] = useState(false);

  const saved = isInWishlist(product.id);
  const images = product.gallery.length > 0 ? product.gallery : [product.image];

  const handleAddToBag = () => {
    addToCart(product, {
      color: selectedVariant,
      size: selectedSize,
      quantity,
      openDrawer: true,
    });
  };

  const handleBuyNow = () => {
    addToCart(product, {
      color: selectedVariant,
      size: selectedSize,
      quantity,
      silent: true,
    });
    if (!user) {
      showToast(
        "Sign in required",
        "Please log in to complete your purchase."
      );
      router.push("/login?next=/checkout");
    } else {
      router.push("/checkout");
    }
  };

  return (
    <>
      {/* Breadcrumb */}
      <nav
        aria-label="Breadcrumb"
        className="mb-8 flex items-center gap-1.5 text-[11px] uppercase tracking-[0.16em] text-ink-muted"
      >
        <Link href="/" className="transition hover:text-maroon">
          Home
        </Link>
        <ChevronRight className="h-3 w-3" />
        <Link href={`/shop?category=${product.category}`} className="transition hover:text-maroon">
          {product.category}
        </Link>
        <ChevronRight className="h-3 w-3" />
        <span className="truncate text-ink">{product.name}</span>
      </nav>

      <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-14">
        {/* Image Gallery */}
        <div className="lg:col-span-7">
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-[84px_1fr]">
            <div className="order-2 flex gap-3 sm:order-1 sm:flex-col">
              {images.map((src, idx) => (
                <button
                  key={`${src}-${idx}`}
                  type="button"
                  onClick={() => setActiveImage(idx)}
                  aria-label={`View image ${idx + 1}`}
                  className={cn(
                    "relative aspect-[3/4] w-20 overflow-hidden border bg-surface transition sm:w-full",
                    activeImage === idx
                      ? "border-maroon"
                      : "border-transparent opacity-70 hover:opacity-100"
                  )}
                >
                  <Image
                    src={src}
                    alt={`${product.name} view ${idx + 1}`}
                    fill
                    sizes="90px"
                    className="object-cover"
                  />
                </button>
              ))}
            </div>

            <div className="relative order-1 aspect-[3/4] w-full overflow-hidden bg-surface sm:order-2">
              <Image
                src={images[activeImage]}
                alt={product.name}
                fill
                priority
                sizes="(max-width: 1024px) 100vw, 55vw"
                className="object-cover"
              />
              {product.badge && (
                <span className="absolute left-4 top-4 bg-maroon px-3 py-1 text-[10px] font-medium uppercase tracking-[0.2em] text-ivory">
                  {product.badge}
                </span>
              )}
            </div>
          </div>
        </div>

        {/* Formula Info & Controls */}
        <div className="lg:col-span-5">
          <div className="lg:sticky lg:top-28">
            <div className="flex items-center gap-2 text-[11px] font-medium uppercase tracking-[0.2em] text-maroon">
              <span>{product.routineStep}</span>
              <span className="text-line">•</span>
              <span className="text-ink-muted">{product.skinType}</span>
            </div>

            <h1 className="mt-2 font-serif text-4xl font-normal leading-tight text-ink sm:text-[42px]">
              {product.name}
            </h1>
            <p className="mt-1.5 text-sm text-ink-muted">{product.subtitle}</p>

            {/* Key Active Chips */}
            <div className="mt-4 flex flex-wrap gap-1.5">
              {product.keyActives.map((active) => (
                <span
                  key={active}
                  className="border border-maroon/20 bg-maroon-tint/50 px-2.5 py-1 text-[11px] font-medium text-maroon"
                >
                  {active}
                </span>
              ))}
            </div>

            {/* Price */}
            <div className="mt-5 flex items-baseline gap-3">
              <p className="text-2xl font-medium tabular-nums text-ink">
                {formatPrice(product.price)}
              </p>
              {product.compareAtPrice && (
                <p className="text-base tabular-nums text-ink-muted line-through">
                  {formatPrice(product.compareAtPrice)}
                </p>
              )}
              <span className="ml-auto inline-flex items-center gap-1.5 text-xs text-maroon">
                <span className="h-1.5 w-1.5 rounded-full bg-maroon" />
                {product.stockCount <= 10 ? `Only ${product.stockCount} left` : "In stock"}
              </span>
            </div>

            <p className="mt-5 text-sm leading-relaxed text-ink-muted">
              {product.description}
            </p>

            {/* Variant Selector */}
            <div className="mt-7 border-t border-line pt-6">
              <div className="flex items-center justify-between text-xs">
                <span className="uppercase tracking-[0.16em] text-ink-muted">
                  Formula / Variant
                </span>
                <span className="font-medium text-ink">{selectedVariant}</span>
              </div>
              <div className="mt-3 flex flex-wrap gap-2.5">
                {product.colors.map((variant) => {
                  const active = selectedVariant === variant.name;
                  return (
                    <button
                      key={variant.name}
                      type="button"
                      onClick={() => setSelectedVariant(variant.name)}
                      className={cn(
                        "flex items-center gap-2 border px-3 py-2 text-xs transition",
                        active
                          ? "border-maroon bg-maroon-tint/60 font-medium text-ink"
                          : "border-line bg-white text-ink-muted hover:border-ink"
                      )}
                    >
                      <span
                        className="h-3.5 w-3.5 rounded-full border border-ink/25"
                        style={{ backgroundColor: variant.hex }}
                      />
                      {variant.name}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Volume Selector */}
            <div className="mt-6">
              <div className="flex items-center justify-between text-xs">
                <span className="uppercase tracking-[0.16em] text-ink-muted">
                  Size / Volume
                </span>
                <button
                  type="button"
                  onClick={() => setRoutineModalOpen(true)}
                  className="inline-flex items-center gap-1 text-ink-muted underline-offset-4 transition hover:text-maroon hover:underline"
                >
                  <FlaskConical className="h-3.5 w-3.5" />
                  How to layer
                </button>
              </div>
              <div className="mt-3 flex flex-wrap gap-2">
                {product.sizes.map((size) => {
                  const active = selectedSize === size;
                  return (
                    <button
                      key={size}
                      type="button"
                      onClick={() => setSelectedSize(size)}
                      className={cn(
                        "min-w-[88px] border px-4 py-2.5 text-xs font-medium transition",
                        active
                          ? "border-ink bg-ink text-ivory"
                          : "border-line bg-white text-ink hover:border-maroon"
                      )}
                    >
                      {size}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Quantity & Add to Bag */}
            <div className="mt-7 flex gap-3">
              <div className="inline-flex items-center border border-line bg-white">
                <button
                  type="button"
                  onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                  aria-label="Decrease quantity"
                  className="flex h-12 w-10 items-center justify-center text-ink transition hover:bg-surface"
                >
                  <Minus className="h-3.5 w-3.5" />
                </button>
                <span className="w-8 text-center text-sm font-medium tabular-nums">
                  {quantity}
                </span>
                <button
                  type="button"
                  onClick={() => setQuantity((q) => Math.min(10, q + 1))}
                  aria-label="Increase quantity"
                  className="flex h-12 w-10 items-center justify-center text-ink transition hover:bg-surface"
                >
                  <Plus className="h-3.5 w-3.5" />
                </button>
              </div>

              <button
                type="button"
                onClick={handleAddToBag}
                className="btn-sheen flex flex-1 items-center justify-center gap-2 bg-maroon px-6 py-3.5 text-xs font-medium uppercase tracking-[0.2em] text-ivory transition hover:bg-maroon-deep"
              >
                <ShoppingBag className="h-4 w-4" />
                Add to Bag
              </button>

              <button
                type="button"
                onClick={() => toggleWishlist(product)}
                aria-label={saved ? "Remove from wishlist" : "Save to wishlist"}
                className={cn(
                  "flex h-12 w-12 shrink-0 items-center justify-center border transition",
                  saved
                    ? "border-maroon bg-maroon text-ivory"
                    : "border-line bg-white text-ink hover:border-maroon hover:text-maroon"
                )}
              >
                <Heart className={cn("h-4 w-4", saved && "fill-current")} />
              </button>
            </div>

            <button
              type="button"
              onClick={handleBuyNow}
              className="btn-sheen mt-3 w-full border border-ink bg-ink py-3.5 text-xs font-medium uppercase tracking-[0.22em] text-ivory transition hover:border-maroon hover:bg-maroon-deep"
            >
              {user ? "Buy Now · Express Checkout" : "Buy Now (Sign In Required)"}
            </button>

            {/* Trust badges */}
            <div className="mt-7 grid grid-cols-3 gap-3 border-y border-line py-4 text-center">
              <div className="flex flex-col items-center gap-1.5">
                <Truck className="h-4 w-4 text-maroon" strokeWidth={1.6} />
                <span className="text-[10px] uppercase tracking-[0.14em] text-ink-muted">
                  Free Shipping ₹1,499+
                </span>
              </div>
              <div className="flex flex-col items-center gap-1.5">
                <ShieldCheck className="h-4 w-4 text-maroon" strokeWidth={1.6} />
                <span className="text-[10px] uppercase tracking-[0.14em] text-ink-muted">
                  Derm Tested
                </span>
              </div>
              <div className="flex flex-col items-center gap-1.5">
                <RotateCcw className="h-4 w-4 text-maroon" strokeWidth={1.6} />
                <span className="text-[10px] uppercase tracking-[0.14em] text-ink-muted">
                  30-Day Promise
                </span>
              </div>
            </div>

            {/* Accordions */}
            <div className="divide-y divide-line border-b border-line">
              {[
                {
                  id: "details",
                  title: "Key Benefits & Clinical Claims",
                  content: (
                    <ul className="space-y-2 text-xs leading-relaxed text-ink-muted">
                      {product.details.map((line) => (
                        <li key={line} className="flex items-start gap-2">
                          <Check className="mt-0.5 h-3.5 w-3.5 shrink-0 text-maroon" />
                          <span>{line}</span>
                        </li>
                      ))}
                    </ul>
                  ),
                },
                {
                  id: "usage",
                  title: "How to Use & Formula Notes",
                  content: (
                    <dl className="space-y-2.5 text-xs text-ink-muted">
                      <div>
                        <dt className="font-medium text-ink">Application</dt>
                        <dd>{product.fit}</dd>
                      </div>
                      <div>
                        <dt className="font-medium text-ink">Formula Profile</dt>
                        <dd>{product.fabric}</dd>
                      </div>
                      <div>
                        <dt className="font-medium text-ink">Quality &amp; Origin</dt>
                        <dd>{product.origin}</dd>
                      </div>
                    </dl>
                  ),
                },
                {
                  id: "care",
                  title: "Storage & Patch Testing",
                  content: (
                    <div className="space-y-2 text-xs leading-relaxed text-ink-muted">
                      <p>{product.care}</p>
                      <p>
                        We recommend patch testing on the inner forearm for 24 hours before introducing any new active serum into your daily routine.
                      </p>
                    </div>
                  ),
                },
              ].map((section) => {
                const isOpen = openAccordion === section.id;
                return (
                  <div key={section.id}>
                    <button
                      type="button"
                      onClick={() => setOpenAccordion(isOpen ? "" : section.id)}
                      className="flex w-full items-center justify-between py-4 text-left text-xs font-medium uppercase tracking-[0.18em] text-ink transition hover:text-maroon"
                    >
                      {section.title}
                      <ChevronDown
                        className={cn(
                          "h-4 w-4 text-ink-muted transition-transform",
                          isOpen && "rotate-180"
                        )}
                      />
                    </button>
                    {isOpen && <div className="pb-5">{section.content}</div>}
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>

      {/* Layering / Routine Guide Modal */}
      {routineModalOpen && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4"
          role="dialog"
          aria-modal="true"
          aria-label="Daily Routine Guide"
        >
          <button
            type="button"
            onClick={() => setRoutineModalOpen(false)}
            aria-label="Close guide"
            className="fixed inset-0 bg-ink/50 backdrop-blur-[2px]"
          />
          <div className="relative z-10 w-full max-w-lg border border-line bg-white p-6 shadow-2xl sm:p-8">
            <div className="flex items-center justify-between border-b border-line pb-4">
              <div className="flex items-center gap-2">
                <Sparkles className="h-4 w-4 text-maroon" />
                <h3 className="font-serif text-2xl text-ink">LOWKEY Layering Order</h3>
              </div>
              <button
                type="button"
                onClick={() => setRoutineModalOpen(false)}
                aria-label="Close"
                className="p-1 text-ink-muted hover:text-ink"
              >
                <X className="h-5 w-5" />
              </button>
            </div>
            <p className="mt-3 text-xs text-ink-muted">
              Apply formulas from thinnest to richest texture so every active absorbs cleanly without pilling.
            </p>
            <ol className="mt-5 divide-y divide-line text-xs">
              {[
                ["01", "Cleanse", "Velvet Gel Facewash (AM) or Charcoal & BHA Wash (PM)"],
                ["02", "Treat", "15% Vitamin C Serum (AM) or Niacinamide / Hyaluronic Drops"],
                ["03", "Moisturize", "Ceramide Cloud Cream or Overnight Peptide Repair Balm"],
                ["04", "Protect", "Invisible Mineral SPF 50 Fluid (AM final step)"],
              ].map(([step, name, desc]) => (
                <li key={step} className="flex gap-4 py-3.5">
                  <span className="font-serif text-lg text-maroon">{step}</span>
                  <div>
                    <p className="font-medium uppercase tracking-[0.14em] text-ink">{name}</p>
                    <p className="mt-0.5 text-ink-muted">{desc}</p>
                  </div>
                </li>
              ))}
            </ol>
          </div>
        </div>
      )}
    </>
  );
}
