import type { Metadata } from "next";
import { Suspense } from "react";
import { ShopCatalog } from "@/components/ShopCatalog";

export const metadata: Metadata = {
  title: "Shop All Formulas",
  description:
    "Browse the full LOWKEY HealthCare & Beauty catalog of facewashes, Vitamin C serums, ceramide moisturizers, SPF 50, and wellness essentials.",
};

export default function ShopPage() {
  return (
    <div className="light-page-surface min-h-[75vh]">
      <Suspense
        fallback={
          <div className="mx-auto max-w-7xl px-4 py-20 text-center text-xs uppercase tracking-[0.2em] text-ink-muted">
            Loading collection...
          </div>
        }
      >
        <ShopCatalog />
      </Suspense>
    </div>
  );
}
