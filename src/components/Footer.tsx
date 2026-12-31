import Link from "next/link";
import { BrandLogo } from "@/components/BrandLogo";

export function Footer() {
  return (
    <footer className="bg-maroon text-ivory">
      <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8 lg:py-20">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12">
          {/* Brand column */}
          <div className="lg:col-span-5">
            <Link href="/" aria-label="LOWKEY Home" className="inline-block">
              <BrandLogo variant="ivory" className="h-10" />
            </Link>
            <p className="mt-5 max-w-sm text-sm leading-relaxed text-ivory/75">
              Barrier-first skincare and daily wellness formulated with clinical actives and zero clutter. Honest percentages, calm textures, and lasting skin health.
            </p>
            <p className="mt-6 text-[11px] uppercase tracking-[0.22em] text-ivory/60">
              Dermatologist Tested · Vegan · Cruelty-Free
            </p>
          </div>

          {/* Navigation columns */}
          <div className="grid grid-cols-2 gap-8 sm:grid-cols-3 lg:col-span-7">
            <div>
              <h3 className="text-[11px] font-medium uppercase tracking-[0.22em] text-ivory">
                Formulas
              </h3>
              <ul className="mt-4 space-y-2.5 text-sm text-ivory/75">
                <li>
                  <Link href="/shop" className="transition hover:text-ivory">
                    Shop All
                  </Link>
                </li>
                <li>
                  <Link href="/shop?category=cleansers" className="transition hover:text-ivory">
                    Cleansers
                  </Link>
                </li>
                <li>
                  <Link href="/shop?category=serums" className="transition hover:text-ivory">
                    Serums &amp; Actives
                  </Link>
                </li>
                <li>
                  <Link href="/shop?category=moisturizers" className="transition hover:text-ivory">
                    Moisturizers &amp; SPF
                  </Link>
                </li>
                <li>
                  <Link href="/shop?category=rituals" className="transition hover:text-ivory">
                    Body &amp; Wellness
                  </Link>
                </li>
              </ul>
            </div>

            <div>
              <h3 className="text-[11px] font-medium uppercase tracking-[0.22em] text-ivory">
                Client Care
              </h3>
              <ul className="mt-4 space-y-2.5 text-sm text-ivory/75">
                <li>
                  <Link href="/checkout" className="transition hover:text-ivory">
                    Shipping &amp; Delivery
                  </Link>
                </li>
                <li>
                  <Link href="/wishlist" className="transition hover:text-ivory">
                    Saved Routine
                  </Link>
                </li>
                <li>
                  <span className="cursor-default text-ivory/65">Ingredient Glossary</span>
                </li>
                <li>
                  <span className="cursor-default text-ivory/65">30-Day Skin Promise</span>
                </li>
              </ul>
            </div>

            <div>
              <h3 className="text-[11px] font-medium uppercase tracking-[0.22em] text-ivory">
                House
              </h3>
              <ul className="mt-4 space-y-2.5 text-sm text-ivory/75">
                <li>
                  <Link href="/#ritual" className="transition hover:text-ivory">
                    Our Philosophy
                  </Link>
                </li>
                <li>
                  <span className="cursor-default text-ivory/65">care@lowkeyskin.in</span>
                </li>
                <li>
                  <span className="cursor-default text-ivory/65">@lowkey.skin</span>
                </li>
              </ul>
            </div>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="mt-14 flex flex-col items-start justify-between gap-4 border-t border-ivory/15 pt-8 text-xs text-ivory/60 sm:flex-row sm:items-center">
          <p>© {new Date().getFullYear()} LOWKEY HealthCare &amp; Beauty. All rights reserved.</p>
          <p className="tracking-wide">
            Crafted for the Next.js Technical Evaluation · Demo Storefront
          </p>
        </div>
      </div>
    </footer>
  );
}
