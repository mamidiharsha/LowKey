import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight,
  ArrowUpRight,
  Droplets,
  FlaskConical,
  ScanFace,
  ShieldCheck,
  Sparkles,
  Truck,
} from "lucide-react";
import { CATEGORIES, PRODUCTS } from "@/data/products";
import { ProductCard } from "@/components/ProductCard";
import { HomeNewsletter } from "@/components/HomeNewsletter";
import {
  ActiveIngredientLab,
  InteractiveRoutineLab,
  LogoSparkle,
  ScrollReveal,
  SerumDropletField,
  VitalityWaveDivider,
} from "@/components/SkincareMotion";
import { GlowComparisonSlider } from "@/components/FuturisticUI";
import { SkinDiagnostic } from "@/components/SkinDiagnostic";

export default function HomePage() {
  const newArrivals = PRODUCTS.filter((p) => p.isNewArrival).slice(0, 4);
  const featured = PRODUCTS.filter((p) => p.isFeatured).slice(0, 4);
  const heroProduct = PRODUCTS[0]; // 15% Vitamin C Radiance Serum

  return (
    <>
      {/* 1. Futuristic Bento Showcase Hero (Obsidian · Oxblood Glass · Crisp Ivory) */}
      <section className="relative overflow-hidden bg-gradient-to-br from-[#070506] via-[#2a040c] to-[#0b0608] text-ivory">
        <div className="bg-bio-grid pointer-events-none absolute inset-0 opacity-75" />
        <SerumDropletField />

        <div className="relative z-10 mx-auto max-w-7xl px-4 pb-16 pt-12 sm:px-6 lg:px-8 lg:pb-24 lg:pt-16">
          {/* Top HUD micro-bar */}
          <div className="mb-8 flex flex-wrap items-center justify-between gap-3 border-b border-ivory/10 pb-4 text-[10px] font-medium uppercase tracking-[0.26em] text-ivory/65">
            <span className="inline-flex items-center gap-2">
              <span className="relative flex h-2 w-2">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-maroon-glow opacity-80" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-ivory" />
              </span>
              LOWKEY Bio-Beauty Lab · Edition &apos;26
            </span>
            <span className="hidden sm:inline">
              12.9716° N · 77.5946° E · Dermatologist Calibrated
            </span>
          </div>

          <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
            {/* Hero Main Display Bento Panel */}
            <div className="glass-panel-strong relative flex flex-col justify-between overflow-hidden rounded-3xl p-7 sm:p-10 lg:col-span-7 lg:p-12 animate-fade-up">
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -right-24 -top-24 h-72 w-72 rounded-full bg-maroon-soft/45 blur-[100px]"
              />
              <div className="relative z-10">
                <p className="inline-flex items-center gap-2 rounded-full border border-ivory/25 bg-white/[0.06] px-4 py-1.5 text-[10px] font-medium uppercase tracking-[0.26em] text-ivory backdrop-blur-md">
                  <LogoSparkle className="h-3 w-3 animate-sparkle text-ivory" />
                  Next-Gen HealthCare &amp; Beauty
                </p>

                <h1 className="text-gradient-ivory mt-7 font-serif text-5xl font-normal leading-[0.98] tracking-tight sm:text-7xl lg:text-[80px]">
                  Skin science,
                  <br />
                  <span className="italic">elevated</span> quietly.
                </h1>

                <p className="mt-6 max-w-lg text-sm leading-relaxed text-ivory/75 sm:text-base">
                  Clinical-strength Vitamin C serums, amino-acid facewashes, and ceramide barrier formulas paired with our live AI Skin Diagnostic.
                </p>

                <div className="mt-9 flex flex-wrap items-center gap-3.5">
                  <a
                    href="#ai-scan"
                    className="btn-sheen inline-flex items-center gap-2 rounded-full bg-ivory px-7 py-4 text-xs font-medium uppercase tracking-[0.2em] text-maroon shadow-[0_14px_40px_rgba(251,235,214,0.22)] transition hover:scale-[1.02] hover:bg-white"
                  >
                    <ScanFace className="h-4 w-4" />
                    Launch AI Skin Scan
                  </a>
                  <Link
                    href="/shop"
                    className="inline-flex items-center gap-2 rounded-full border border-ivory/30 bg-white/[0.04] px-7 py-4 text-xs font-medium uppercase tracking-[0.2em] text-ivory backdrop-blur-md transition hover:border-ivory hover:bg-white/10"
                  >
                    Explore Formulas
                    <ArrowRight className="h-3.5 w-3.5" />
                  </Link>
                </div>
              </div>

              {/* Bottom Telemetry KPIs */}
              <div className="relative z-10 mt-12 grid grid-cols-3 gap-4 border-t border-ivory/15 pt-7">
                <div>
                  <p className="font-serif text-3xl tabular-nums text-ivory sm:text-4xl">
                    15%
                  </p>
                  <p className="mt-0.5 text-[10px] uppercase tracking-[0.18em] text-ivory/60">
                    Stabilized Vit C
                  </p>
                </div>
                <div>
                  <p className="font-serif text-3xl tabular-nums text-ivory sm:text-4xl">
                    98%
                  </p>
                  <p className="mt-0.5 text-[10px] uppercase tracking-[0.18em] text-ivory/60">
                    Barrier Calm
                  </p>
                </div>
                <div>
                  <p className="font-serif text-3xl tabular-nums text-ivory sm:text-4xl">
                    pH 5.5
                  </p>
                  <p className="mt-0.5 text-[10px] uppercase tracking-[0.18em] text-ivory/60">
                    Zero Fragrance
                  </p>
                </div>
              </div>
            </div>

            {/* Right Bento Stack: Featured Serum Frame + Dual Micro-Cards */}
            <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:col-span-5 lg:grid-cols-1">
              {/* Hero Still Life Glass Frame */}
              <div className="glass-panel-strong group relative aspect-[4/4.3] overflow-hidden rounded-3xl p-2 shadow-[0_30px_90px_rgba(0,0,0,0.65)] lg:aspect-auto lg:min-h-[380px]">
                <div className="relative h-full w-full overflow-hidden rounded-[20px]">
                  <Image
                    src="/images/hero-editorial.jpg"
                    alt="LOWKEY amber glass serum dropper beside obsidian vase and oxblood branches"
                    fill
                    priority
                    sizes="(max-width: 1024px) 100vw, 480px"
                    className="object-cover object-center transition-transform duration-1000 group-hover:scale-105"
                  />
                  <div className="animate-scan-beam pointer-events-none absolute inset-x-0 z-10 h-[1px] bg-gradient-to-r from-transparent via-ivory/80 to-transparent shadow-[0_0_16px_#fbebd6]" />
                  <div className="absolute inset-x-0 bottom-0 h-32 bg-gradient-to-t from-ink/85 via-ink/35 to-transparent" />

                  {/* Live pill inside image */}
                  <div className="absolute left-4 top-4 inline-flex items-center gap-1.5 rounded-full border border-ivory/30 bg-ink/75 px-3 py-1 text-[10px] font-medium uppercase tracking-[0.2em] text-ivory backdrop-blur-md">
                    <Droplets className="h-3 w-3 text-ivory" />
                    Live Hero Formula
                  </div>

                  <div className="absolute bottom-4 left-4 right-4 flex items-center justify-between rounded-2xl border border-ivory/25 bg-ink/75 px-4 py-3 text-ivory backdrop-blur-xl">
                    <div>
                      <p className="text-[10px] uppercase tracking-[0.2em] text-ivory/65">
                        Step 02 · Antioxidant
                      </p>
                      <p className="font-serif text-xl text-ivory">
                        15% Vitamin C Serum
                      </p>
                    </div>
                    <Link
                      href={`/product/${heroProduct.slug}`}
                      aria-label="Open 15% Vitamin C Radiance Serum"
                      className="btn-sheen flex h-9 w-9 items-center justify-center rounded-full bg-ivory text-maroon transition hover:scale-105 hover:bg-white"
                    >
                      <ArrowUpRight className="h-4 w-4" />
                    </Link>
                  </div>
                </div>
              </div>

              {/* Dual Glass Feature Tiles */}
              <div className="grid grid-cols-2 gap-4">
                <Link
                  href="/shop?category=serums"
                  className="glass-panel animate-float flex flex-col justify-between rounded-2xl p-5 transition hover:border-ivory/40"
                >
                  <span className="flex h-9 w-9 items-center justify-center rounded-full bg-maroon-soft text-ivory">
                    <FlaskConical className="h-4 w-4" />
                  </span>
                  <div className="mt-4">
                    <p className="font-serif text-2xl text-ivory">Serums</p>
                    <p className="text-[11px] text-ivory/60">
                      Vit C · B3 · 5D HA
                    </p>
                  </div>
                </Link>

                <Link
                  href="/shop?category=cleansers"
                  className="glass-panel animate-float-delayed flex flex-col justify-between rounded-2xl p-5 transition hover:border-ivory/40"
                >
                  <span className="flex h-9 w-9 items-center justify-center rounded-full bg-ivory text-maroon">
                    <ShieldCheck className="h-4 w-4" />
                  </span>
                  <div className="mt-4">
                    <p className="font-serif text-2xl text-ivory">Cleansers</p>
                    <p className="text-[11px] text-ivory/60">
                      Amino · BHA Clay
                    </p>
                  </div>
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. Animated Skin Vitality Pulse Divider */}
      <VitalityWaveDivider />

      {/* 3. Feature Flagship: Interactive AI Skin Diagnostic Scanner */}
      <SkinDiagnostic />

      {/* 4. Crisp High-Contrast Porcelain White Categories Grid */}
      <section className="bg-bio-grid-light bg-[#faf8f5] py-20 text-ink lg:py-28">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <ScrollReveal>
            <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
              <div>
                <p className="inline-flex items-center gap-2 rounded-full border border-maroon/20 bg-maroon-tint px-3.5 py-1 text-[10px] font-medium uppercase tracking-[0.24em] text-maroon">
                  LAB//02 · Formulations
                </p>
                <h2 className="mt-3 font-serif text-4xl font-normal tracking-tight text-ink sm:text-5xl">
                  Shop by Category
                </h2>
              </div>
              <Link
                href="/shop"
                className="inline-flex items-center gap-1.5 rounded-full border border-ink/15 bg-white px-5 py-2.5 text-xs font-medium uppercase tracking-[0.18em] text-ink transition hover:border-maroon hover:bg-maroon hover:text-ivory"
              >
                View All 12 Formulas
                <ArrowUpRight className="h-3.5 w-3.5" />
              </Link>
            </div>
          </ScrollReveal>

          <div className="mt-10 grid grid-cols-2 gap-4 sm:gap-6 lg:grid-cols-4">
            {CATEGORIES.map((category, idx) => (
              <ScrollReveal key={category.id} delay={idx * 80}>
                <Link
                  href={`/shop?category=${category.id}`}
                  className="group relative flex flex-col overflow-hidden rounded-3xl border border-ink/10 bg-white shadow-sm transition-all duration-500 hover:-translate-y-2 hover:border-maroon/40 hover:shadow-[0_24px_60px_rgba(72,6,18,0.18)]"
                >
                  <div className="relative aspect-[3/4] w-full overflow-hidden">
                    <Image
                      src={category.image}
                      alt={category.label}
                      fill
                      sizes="(max-width: 640px) 50vw, 25vw"
                      className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-ink/90 via-maroon/20 to-transparent transition-all duration-500 group-hover:from-maroon-deep/95" />
                    <div className="absolute inset-x-0 bottom-0 p-5 text-ivory">
                      <div className="flex items-center justify-between">
                        <h3 className="font-serif text-2xl tracking-wide sm:text-3xl">
                          {category.label}
                        </h3>
                        <span className="flex h-8 w-8 items-center justify-center rounded-full border border-ivory/30 bg-white/10 backdrop-blur-md transition group-hover:bg-ivory group-hover:text-maroon">
                          <ArrowUpRight className="h-4 w-4" />
                        </span>
                      </div>
                      <p className="mt-1.5 hidden text-xs text-ivory/75 sm:block">
                        {category.description}
                      </p>
                    </div>
                  </div>
                </Link>
              </ScrollReveal>
            ))}
          </div>

          {/* Most-Loved 3D-Tilt Cards on Porcelain Surface */}
          <ScrollReveal>
            <div className="mt-24 flex flex-col justify-between gap-4 border-t border-ink/10 pt-16 sm:flex-row sm:items-end">
              <div>
                <p className="text-[11px] font-medium uppercase tracking-[0.26em] text-maroon">
                  Hover to Tilt · Click Eye for Quick View
                </p>
                <h2 className="mt-2 font-serif text-4xl font-normal tracking-tight text-ink sm:text-5xl">
                  Most-Loved Formulas
                </h2>
              </div>
              <Link
                href="/shop?sort=featured"
                className="inline-flex items-center gap-1.5 text-xs font-medium uppercase tracking-[0.18em] text-ink underline-offset-4 transition hover:text-maroon hover:underline"
              >
                Shop Bestsellers
                <ArrowRight className="h-3.5 w-3.5" />
              </Link>
            </div>
          </ScrollReveal>

          <div className="mt-10 grid grid-cols-2 gap-x-4 gap-y-10 sm:gap-x-6 lg:grid-cols-4">
            {featured.map((product, idx) => (
              <ScrollReveal key={product.id} delay={idx * 70}>
                <ProductCard product={product} />
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* 5. Interactive Split-Comparison Clinical Glow Slider */}
      <GlowComparisonSlider />

      {/* 6. Interactive AM / PM Routine Switcher */}
      <InteractiveRoutineLab />

      {/* 7. Clinical Active Ingredient Lab */}
      <ActiveIngredientLab />

      {/* 8. New Formulations (Dark Glass Futuristic Grid) */}
      <section className="relative overflow-hidden bg-gradient-to-b from-[#070506] via-[#12060a] to-[#070506] py-20 text-ivory lg:py-28">
        <div className="bg-bio-grid pointer-events-none absolute inset-0 opacity-45" />
        <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <ScrollReveal>
            <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
              <div>
                <p className="inline-flex items-center gap-2 text-[11px] font-medium uppercase tracking-[0.26em] text-ivory/70">
                  <Sparkles className="h-3.5 w-3.5 text-ivory" />
                  Fresh From the Lab
                </p>
                <h2 className="text-gradient-ivory mt-2 font-serif text-4xl font-normal tracking-tight sm:text-5xl">
                  New Formulations
                </h2>
              </div>
              <Link
                href="/shop?sort=newest"
                className="inline-flex items-center gap-1.5 rounded-full border border-ivory/25 bg-white/5 px-5 py-2.5 text-xs font-medium uppercase tracking-[0.18em] text-ivory transition hover:bg-ivory hover:text-maroon"
              >
                See All New
                <ArrowRight className="h-3.5 w-3.5" />
              </Link>
            </div>
          </ScrollReveal>

          <div className="mt-10 grid grid-cols-2 gap-x-4 gap-y-10 sm:gap-x-6 lg:grid-cols-4">
            {newArrivals.map((product, idx) => (
              <ScrollReveal key={product.id} delay={idx * 70}>
                <ProductCard product={product} dark />
              </ScrollReveal>
            ))}
          </div>

          {/* Trust pill footer band */}
          <div className="mt-20 grid grid-cols-1 gap-4 sm:grid-cols-3">
            {[
              { icon: Truck, title: "Express Delivery", desc: "Free shipping on orders over ₹1,499" },
              { icon: FlaskConical, title: "Transparent Actives", desc: "Published clinical % & calibrated pH" },
              { icon: ShieldCheck, title: "30-Day Skin Promise", desc: "Vegan, fragrance & paraben-free" },
            ].map((item) => {
              const Icon = item.icon;
              return (
                <div
                  key={item.title}
                  className="glass-panel flex items-center gap-4 rounded-2xl p-5"
                >
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-maroon-soft text-ivory">
                    <Icon className="h-4 w-4" />
                  </span>
                  <div>
                    <p className="text-xs font-medium uppercase tracking-[0.16em] text-ivory">
                      {item.title}
                    </p>
                    <p className="mt-0.5 text-xs text-ivory/65">{item.desc}</p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* 9. Newsletter */}
      <HomeNewsletter />
    </>
  );
}
