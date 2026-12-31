"use client";

import { useMemo, useState, useEffect } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { Search, SlidersHorizontal, X } from "lucide-react";
import { CATEGORIES, PRODUCTS, type CategoryId } from "@/data/products";
import { ProductCard } from "@/components/ProductCard";
import { cn } from "@/lib/format";

type SortOption = "featured" | "newest" | "price-asc" | "price-desc";

const SORT_LABELS: Record<SortOption, string> = {
  featured: "Bestsellers",
  newest: "New Formulas",
  "price-asc": "Price: Low to High",
  "price-desc": "Price: High to Low",
};

const CONCERN_FILTERS = [
  { id: "all", label: "All Concerns" },
  { id: "brightening", label: "Brightening" },
  { id: "hydration", label: "Hydration" },
  { id: "acne", label: "Pores & Blemishes" },
  { id: "sensitive", label: "Sensitive & Barrier" },
] as const;

export function ShopCatalog() {
  const searchParams = useSearchParams();
  const router = useRouter();

  const initialCategory = (searchParams.get("category") as CategoryId) || "all";
  const initialQuery = searchParams.get("q") || "";
  const initialSort = (searchParams.get("sort") as SortOption) || "featured";

  const [category, setCategory] = useState<CategoryId>(
    ["all", "cleansers", "serums", "moisturizers", "rituals"].includes(initialCategory)
      ? initialCategory
      : "all"
  );
  const [query, setQuery] = useState(initialQuery);
  const [sortBy, setSortBy] = useState<SortOption>(
    ["featured", "newest", "price-asc", "price-desc"].includes(initialSort)
      ? initialSort
      : "featured"
  );
  const [concern, setConcern] = useState<string>("all");

  useEffect(() => {
    const paramCat = (searchParams.get("category") as CategoryId) || "all";
    const paramQ = searchParams.get("q") || "";
    const paramSort = (searchParams.get("sort") as SortOption) || "featured";
    setCategory(
      ["all", "cleansers", "serums", "moisturizers", "rituals"].includes(paramCat)
        ? paramCat
        : "all"
    );
    setQuery(paramQ);
    setSortBy(
      ["featured", "newest", "price-asc", "price-desc"].includes(paramSort)
        ? paramSort
        : "featured"
    );
  }, [searchParams]);

  const updateUrl = (nextCategory: CategoryId, nextQuery: string, nextSort: SortOption) => {
    const params = new URLSearchParams();
    if (nextCategory !== "all") params.set("category", nextCategory);
    if (nextQuery.trim()) params.set("q", nextQuery.trim());
    if (nextSort !== "featured") params.set("sort", nextSort);
    const qs = params.toString();
    router.replace(qs ? `/shop?${qs}` : "/shop", { scroll: false });
  };

  const handleCategoryChange = (next: CategoryId) => {
    setCategory(next);
    updateUrl(next, query, sortBy);
  };

  const handleSortChange = (next: SortOption) => {
    setSortBy(next);
    updateUrl(category, query, next);
  };

  const filteredProducts = useMemo(() => {
    const q = query.trim().toLowerCase();

    const list = PRODUCTS.filter((product) => {
      if (category !== "all" && product.category !== category) return false;

      if (concern !== "all") {
        const blob = [
          product.name,
          product.subtitle,
          product.skinType,
          product.description,
          ...product.keyActives,
        ]
          .join(" ")
          .toLowerCase();
        if (concern === "brightening" && !blob.includes("vitamin c") && !blob.includes("bright") && !blob.includes("glow")) return false;
        if (concern === "hydration" && !blob.includes("hyaluronic") && !blob.includes("hydrat") && !blob.includes("moisture") && !blob.includes("lip")) return false;
        if (concern === "acne" && !blob.includes("salicylic") && !blob.includes("niacinamide") && !blob.includes("pore") && !blob.includes("blemish")) return false;
        if (concern === "sensitive" && !blob.includes("sensitive") && !blob.includes("barrier") && !blob.includes("ceramide") && !blob.includes("gentle")) return false;
      }

      if (q) {
        const haystack = [
          product.name,
          product.subtitle,
          product.category,
          product.skinType,
          product.fabric,
          product.description,
          ...product.keyActives,
        ]
          .join(" ")
          .toLowerCase();
        return haystack.includes(q);
      }
      return true;
    });

    return [...list].sort((a, b) => {
      if (sortBy === "price-asc") return a.price - b.price;
      if (sortBy === "price-desc") return b.price - a.price;
      if (sortBy === "newest") {
        return Number(Boolean(b.isNewArrival)) - Number(Boolean(a.isNewArrival));
      }
      return Number(Boolean(b.isFeatured)) - Number(Boolean(a.isFeatured));
    });
  }, [category, query, sortBy, concern]);

  const activeCategoryMeta = CATEGORIES.find((c) => c.id === category);
  const hasFilters = category !== "all" || query.trim() !== "" || concern !== "all";

  const clearAll = () => {
    setCategory("all");
    setQuery("");
    setConcern("all");
    setSortBy("featured");
    router.replace("/shop", { scroll: false });
  };

  return (
    <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8 lg:py-16">
      {/* Page Header */}
      <div className="border-b border-line pb-8">
        <p className="text-[11px] font-medium uppercase tracking-[0.26em] text-maroon">
          LOWKEY Apothecary · Clinical Care
        </p>
        <div className="mt-2 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <h1 className="font-serif text-4xl font-normal tracking-tight text-ink sm:text-5xl">
              {activeCategoryMeta ? activeCategoryMeta.label : "All Formulas"}
            </h1>
            <p className="mt-2 max-w-xl text-sm text-ink-muted">
              {activeCategoryMeta
                ? activeCategoryMeta.description
                : "Dermatologist-tested facewashes, stabilized Vitamin C serums, ceramide barrier creams, and daily wellness essentials."}
            </p>
          </div>
          <p className="text-xs uppercase tracking-[0.18em] text-ink-muted tabular-nums">
            {filteredProducts.length}{" "}
            {filteredProducts.length === 1 ? "Formula" : "Formulas"}
          </p>
        </div>
      </div>

      {/* Category Pills & Search/Sort Toolbar */}
      <div className="mt-8 flex flex-col gap-5">
        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={() => handleCategoryChange("all")}
            className={cn(
              "border px-4 py-2 text-[11px] font-medium uppercase tracking-[0.18em] transition",
              category === "all"
                ? "border-maroon bg-maroon text-ivory"
                : "border-line bg-white text-ink hover:border-maroon hover:text-maroon"
            )}
          >
            All ({PRODUCTS.length})
          </button>
          {CATEGORIES.map((cat) => {
            const count = PRODUCTS.filter((p) => p.category === cat.id).length;
            return (
              <button
                key={cat.id}
                type="button"
                onClick={() => handleCategoryChange(cat.id)}
                className={cn(
                  "border px-4 py-2 text-[11px] font-medium uppercase tracking-[0.18em] transition",
                  category === cat.id
                    ? "border-maroon bg-maroon text-ivory"
                    : "border-line bg-white text-ink hover:border-maroon hover:text-maroon"
                )}
              >
                {cat.label} ({count})
              </button>
            );
          })}
        </div>

        <div className="flex flex-col gap-4 border-y border-line py-4 md:flex-row md:items-center md:justify-between">
          {/* Inline search */}
          <div className="relative w-full md:max-w-xs">
            <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-ink-muted" />
            <input
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search Vitamin C, facewash, SPF..."
              aria-label="Filter formulas"
              className="w-full border border-line bg-white py-2 pl-9 pr-8 text-xs text-ink placeholder:text-ink-muted/70 focus:border-maroon focus:outline-none"
            />
            {query && (
              <button
                type="button"
                onClick={() => {
                  setQuery("");
                  updateUrl(category, "", sortBy);
                }}
                aria-label="Clear search query"
                className="absolute right-2.5 top-1/2 -translate-y-1/2 text-ink-muted hover:text-ink"
              >
                <X className="h-3.5 w-3.5" />
              </button>
            )}
          </div>

          {/* Skin concern filter & Sort */}
          <div className="flex flex-wrap items-center gap-3">
            <div className="flex flex-wrap items-center gap-1.5">
              {CONCERN_FILTERS.map((c) => (
                <button
                  key={c.id}
                  type="button"
                  onClick={() => setConcern(c.id)}
                  className={cn(
                    "border px-2.5 py-1.5 text-[11px] transition",
                    concern === c.id
                      ? "border-maroon bg-maroon-tint font-medium text-maroon"
                      : "border-line bg-white text-ink-muted hover:border-ink"
                  )}
                >
                  {c.label}
                </button>
              ))}
            </div>

            <div className="flex items-center gap-2">
              <SlidersHorizontal className="h-3.5 w-3.5 text-ink-muted" />
              <select
                value={sortBy}
                onChange={(e) => handleSortChange(e.target.value as SortOption)}
                aria-label="Sort formulas"
                className="border border-line bg-white px-3 py-1.5 text-xs text-ink focus:border-maroon focus:outline-none"
              >
                {(Object.keys(SORT_LABELS) as SortOption[]).map((key) => (
                  <option key={key} value={key}>
                    {SORT_LABELS[key]}
                  </option>
                ))}
              </select>
            </div>
          </div>
        </div>
      </div>

      {/* Results Grid */}
      {filteredProducts.length === 0 ? (
        <div className="flex flex-col items-center justify-center py-24 text-center">
          <p className="font-serif text-3xl text-ink">No matching formulas</p>
          <p className="mt-2 max-w-sm text-sm text-ink-muted">
            We couldn&apos;t find anything matching your filters. Try adjusting your concern or browsing all essentials.
          </p>
          {hasFilters && (
            <button
              type="button"
              onClick={clearAll}
              className="mt-6 bg-maroon px-6 py-3 text-[11px] font-medium uppercase tracking-[0.2em] text-ivory transition hover:bg-maroon-deep"
            >
              Reset Filters
            </button>
          )}
        </div>
      ) : (
        <div className="mt-10 grid grid-cols-2 gap-x-4 gap-y-10 sm:gap-x-6 lg:grid-cols-3 lg:gap-y-14 xl:grid-cols-4">
          {filteredProducts.map((product, index) => (
            <ProductCard
              key={product.id}
              product={product}
              priority={index < 4}
            />
          ))}
        </div>
      )}
    </div>
  );
}
