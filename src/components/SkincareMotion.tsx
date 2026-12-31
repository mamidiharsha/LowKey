"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef, useState, type ReactNode } from "react";
import {
  ArrowRight,
  Check,
  Droplets,
  FlaskConical,
  Moon,
  ShieldCheck,
  ShoppingBag,
  Sparkles,
  Sun,
} from "lucide-react";
import { PRODUCTS } from "@/data/products";
import { useStore } from "@/context/StoreContext";
import { cn, formatPrice } from "@/lib/format";

/** Smooth scroll-triggered reveal wrapper */
export function ScrollReveal({
  children,
  className,
  delay = 0,
}: {
  children: ReactNode;
  className?: string;
  delay?: number;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true);
          observer.unobserve(el);
        }
      },
      { threshold: 0.14 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <div
      ref={ref}
      style={{ transitionDelay: `${delay}ms` }}
      className={cn("reveal", visible && "reveal-visible", className)}
    >
      {children}
    </div>
  );
}

/** 4-point sparkle echoing the star on the LOWKEY logo */
export function LogoSparkle({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="currentColor"
      aria-hidden="true"
      className={cn("h-4 w-4", className)}
    >
      <path d="M12 0C12.8 7.6 16.4 11.2 24 12C16.4 12.8 12.8 16.4 12 24C11.2 16.4 7.6 12.8 0 12C7.6 11.2 11.2 7.6 12 0Z" />
    </svg>
  );
}

/** Animated falling serum droplets + molecular sparkles for hero */
export function SerumDropletField() {
  const drops = [
    { left: "10%", delay: "0s", duration: "6.4s", size: "h-5 w-3.5" },
    { left: "26%", delay: "-2.1s", duration: "7.8s", size: "h-3.5 w-2.5" },
    { left: "44%", delay: "-4.5s", duration: "8.2s", size: "h-4 w-3" },
    { left: "68%", delay: "-1.3s", duration: "6.9s", size: "h-6 w-4" },
    { left: "86%", delay: "-3.6s", duration: "7.4s", size: "h-4 w-2.5" },
  ];

  return (
    <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden="true">
      {/* Ambient velvet glow orbs */}
      <div className="animate-aurora absolute -left-24 top-10 h-80 w-80 rounded-full bg-maroon-soft/45 blur-[110px]" />
      <div className="animate-aurora-delayed absolute bottom-0 right-1/4 h-72 w-72 rounded-full bg-ivory/15 blur-[100px]" />

      {/* Translucent falling serum droplets */}
      {drops.map((d, i) => (
        <span
          key={i}
          style={{
            left: d.left,
            animationDelay: d.delay,
            animationDuration: d.duration,
          }}
          className={cn(
            "animate-droplet absolute top-0 rounded-b-full rounded-t-[60%] border border-ivory/35 bg-gradient-to-b from-ivory/30 to-ivory/5 backdrop-blur-[1px]",
            d.size
          )}
        />
      ))}

      {/* Subtle twinkling logo star sparkles */}
      <LogoSparkle
        className="animate-sparkle absolute left-[12%] top-[18%] h-3.5 w-3.5 text-ivory/50"
      />
      <LogoSparkle
        className="animate-sparkle absolute right-[16%] top-[24%] h-4 w-4 text-ivory/60 [animation-delay:-1.7s]"
      />
      <LogoSparkle
        className="animate-sparkle absolute bottom-[22%] left-[42%] h-3 w-3 text-ivory/40 [animation-delay:-2.9s]"
      />
    </div>
  );
}

/** Healthcare-inspired animated skin vitality pulse divider */
export function VitalityWaveDivider() {
  return (
    <div className="relative overflow-hidden bg-ink py-5 text-ivory">
      <div className="mx-auto flex max-w-7xl items-center gap-6 px-4 sm:px-6 lg:px-8">
        <span className="hidden shrink-0 items-center gap-2 text-[10px] font-medium uppercase tracking-[0.26em] text-ivory/75 sm:inline-flex">
          <span className="relative flex h-2 w-2">
            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-maroon-soft opacity-75" />
            <span className="relative inline-flex h-2 w-2 rounded-full bg-ivory" />
          </span>
          Skin Vitality Index
        </span>

        <svg
          viewBox="0 0 600 40"
          fill="none"
          className="h-7 w-full text-ivory/25"
          aria-hidden="true"
        >
          <path
            d="M0 20 H150 L165 20 L175 6 L188 34 L200 12 L210 26 L220 20 H380 L395 20 L405 8 L417 32 L428 14 L438 24 L448 20 H600"
            stroke="currentColor"
            strokeWidth="1.2"
          />
          <path
            d="M0 20 H150 L165 20 L175 6 L188 34 L200 12 L210 26 L220 20 H380 L395 20 L405 8 L417 32 L428 14 L438 24 L448 20 H600"
            stroke="#fbebd6"
            strokeWidth="1.6"
            className="animate-pulse-line"
          />
        </svg>

        <span className="shrink-0 text-[10px] font-medium uppercase tracking-[0.24em] text-ivory/80 tabular-nums">
          pH 5.5 · Clinically Balanced
        </span>
      </div>
    </div>
  );
}

/** Interactive AM / PM Skincare Ritual Switcher with one-click Add Full Routine */
export function InteractiveRoutineLab() {
  const { addToCart, showToast, openCart } = useStore();
  const [mode, setMode] = useState<"am" | "pm">("am");

  const routineIds =
    mode === "am"
      ? ["lk-002", "lk-001", "lk-003", "lk-004"]
      : ["lk-006", "lk-007", "lk-008", "lk-010"];

  const steps = routineIds
    .map((id) => PRODUCTS.find((p) => p.id === id))
    .filter((p): p is NonNullable<typeof p> => Boolean(p));

  const bundleTotal = steps.reduce((sum, p) => sum + p.price, 0);

  const handleAddRoutine = () => {
    steps.forEach((product) =>
      addToCart(product, {
        color: product.colors[0]?.name,
        size: product.sizes[0],
        silent: true,
      })
    );
    showToast(
      `${mode === "am" ? "Morning" : "Evening"} ritual added`,
      `${steps.length} essentials placed in your bag.`
    );
    openCart();
  };

  return (
    <section
      id="ritual"
      className={cn(
        "relative overflow-hidden transition-colors duration-700",
        mode === "am" ? "bg-maroon text-ivory" : "bg-ink text-ivory"
      )}
    >
      {/* Dynamic shifting ambient aura based on AM/PM mode */}
      <div
        aria-hidden="true"
        className={cn(
          "pointer-events-none absolute -right-20 top-0 h-96 w-96 rounded-full blur-[130px] transition-all duration-700",
          mode === "am" ? "bg-ivory/20" : "bg-maroon-soft/45"
        )}
      />

      <div className="relative z-10 mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8 lg:py-24">
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <div>
            <p className="inline-flex items-center gap-2 text-[11px] font-medium uppercase tracking-[0.26em] text-ivory/75">
              <LogoSparkle className="h-3 w-3 text-ivory" />
              Interactive Regimen
            </p>
            <h2 className="mt-2 font-serif text-4xl font-normal leading-tight text-ivory sm:text-5xl">
              {mode === "am"
                ? "Morning Shield Ritual"
                : "Overnight Barrier Repair"}
            </h2>
            <p className="mt-3 max-w-lg text-sm text-ivory/75">
              {mode === "am"
                ? "Brighten, hydrate, and guard against UV & pollution in four calm steps."
                : "Decongest, replenish moisture reservoirs, and restore lipid balance while you sleep."}
            </p>
          </div>

          {/* Animated AM / PM Switch Pill */}
          <div className="inline-flex w-fit items-center border border-ivory/25 bg-white/5 p-1 backdrop-blur-sm">
            <button
              type="button"
              onClick={() => setMode("am")}
              className={cn(
                "inline-flex items-center gap-2 px-5 py-2.5 text-[11px] font-medium uppercase tracking-[0.2em] transition-all duration-300",
                mode === "am"
                  ? "bg-ivory text-maroon shadow-md"
                  : "text-ivory/75 hover:text-ivory"
              )}
            >
              <Sun className="h-3.5 w-3.5" />
              AM Glow
            </button>
            <button
              type="button"
              onClick={() => setMode("pm")}
              className={cn(
                "inline-flex items-center gap-2 px-5 py-2.5 text-[11px] font-medium uppercase tracking-[0.2em] transition-all duration-300",
                mode === "pm"
                  ? "bg-maroon-soft text-ivory shadow-md"
                  : "text-ivory/75 hover:text-ivory"
              )}
            >
              <Moon className="h-3.5 w-3.5" />
              PM Repair
            </button>
          </div>
        </div>

        {/* 4 Interactive Step Cards */}
        <div
          key={mode}
          className="mt-12 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4 animate-fade-up"
        >
          {steps.map((item, idx) => (
            <Link
              key={item.id}
              href={`/product/${item.slug}`}
              className="group flex flex-col border border-ivory/15 bg-white/[0.04] p-4 backdrop-blur-sm transition duration-300 hover:-translate-y-1.5 hover:border-ivory/45 hover:bg-white/[0.09]"
            >
              <div className="flex items-center justify-between text-[10px] font-medium uppercase tracking-[0.22em] text-ivory/70">
                <span>Step 0{idx + 1}</span>
                <span className="tabular-nums text-ivory">{formatPrice(item.price)}</span>
              </div>
              <div className="relative mt-3 aspect-[4/4.6] w-full overflow-hidden bg-surface">
                <Image
                  src={item.image}
                  alt={item.name}
                  fill
                  sizes="(max-width: 640px) 100vw, 25vw"
                  className="object-cover transition-transform duration-700 group-hover:scale-105"
                />
              </div>
              <h3 className="mt-4 font-serif text-xl text-ivory">{item.name}</h3>
              <p className="mt-1 text-xs text-ivory/65">{item.keyActives[0]}</p>
              <span className="mt-auto inline-flex items-center gap-1 pt-4 text-[10px] font-medium uppercase tracking-[0.18em] text-ivory/85 group-hover:text-ivory">
                Inspect Formula
                <ArrowRight className="h-3 w-3 transition-transform group-hover:translate-x-1" />
              </span>
            </Link>
          ))}
        </div>

        {/* One-click full routine CTA */}
        <div className="mt-10 flex flex-col items-start justify-between gap-4 border-t border-ivory/15 pt-8 sm:flex-row sm:items-center">
          <div className="text-xs text-ivory/80">
            <span className="uppercase tracking-[0.18em] text-ivory">
              Complete 4-Step {mode === "am" ? "Morning" : "Evening"} Set:
            </span>{" "}
            <strong className="font-serif text-2xl font-normal text-ivory tabular-nums">
              {formatPrice(bundleTotal)}
            </strong>{" "}
            <span className="text-ivory/60">(Free express shipping included)</span>
          </div>
          <button
            type="button"
            onClick={handleAddRoutine}
            className="btn-sheen inline-flex items-center gap-2 bg-ivory px-7 py-3.5 text-xs font-medium uppercase tracking-[0.2em] text-maroon transition hover:bg-white"
          >
            <ShoppingBag className="h-4 w-4" />
            Add Full {mode.toUpperCase()} Routine
          </button>
        </div>
      </div>
    </section>
  );
}

const ACTIVES_DATA = [
  {
    id: "vitc",
    name: "Vitamin C 15%",
    metric: 96,
    statLabel: "reported brighter, more even tone in 14 days",
    formula: "Ethyl Ascorbic Acid + 0.5% Ferulic Acid + Vitamin E",
    benefit:
      "Neutralizes urban free radicals, softens dark spots, and boosts visible radiance without stinging sensitive skin.",
    link: "/product/vitamin-c-radiance-serum",
  },
  {
    id: "ceramide",
    name: "5-Ceramide Complex",
    metric: 98,
    statLabel: "measured stronger moisture barrier after 7 days",
    formula: "Ceramides NP / AP / EOP + Cholesterol + Plant Squalane",
    benefit:
      "Rebuilds lipid mortar between skin cells to stop transepidermal water loss and calm post-cleansing tightness.",
    link: "/product/ceramide-barrier-cream",
  },
  {
    id: "niacinamide",
    name: "Niacinamide 10%",
    metric: 92,
    statLabel: "noticed visibly refined pores & less midday shine",
    formula: "Pharmaceutical-Grade B3 + 1% Zinc PCA + Green Tea",
    benefit:
      "Balances excess sebum while soothing active redness and uneven skin texture.",
    link: "/product/niacinamide-clarify-serum",
  },
  {
    id: "hyaluronic",
    name: "5D Hyaluronic Acid",
    metric: 95,
    statLabel: "felt immediate bounce & deep hydration for 48 hours",
    formula: "Multi-Weight HA + Polyglutamic Acid + Panthenol B5",
    benefit:
      "Draws water across multiple epidermal depths for cushiony, glass-smooth hydration with zero stickiness.",
    link: "/product/hyaluronic-hydration-drops",
  },
];

/** Obsidian clinical lab section with scroll-animated efficacy bars & molecule selector */
export function ActiveIngredientLab() {
  const ref = useRef<HTMLDivElement>(null);
  const [inView, setInView] = useState(false);
  const [activeId, setActiveId] = useState(ACTIVES_DATA[0].id);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setInView(true);
          observer.unobserve(el);
        }
      },
      { threshold: 0.2 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  const current = ACTIVES_DATA.find((a) => a.id === activeId) ?? ACTIVES_DATA[0];

  return (
    <section
      ref={ref}
      className="relative overflow-hidden border-y border-ivory/10 bg-ink py-20 text-ivory lg:py-24"
    >
      <div
        aria-hidden="true"
        className="animate-aurora pointer-events-none absolute -left-28 bottom-0 h-80 w-80 rounded-full bg-maroon/60 blur-[120px]"
      />
      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:items-center">
          {/* Left: Clinical Bars */}
          <div className="lg:col-span-6">
            <p className="inline-flex items-center gap-2 text-[11px] font-medium uppercase tracking-[0.26em] text-ivory/70">
              <FlaskConical className="h-3.5 w-3.5 text-ivory" />
              Formulation Transparency
            </p>
            <h2 className="mt-3 font-serif text-4xl font-normal leading-tight sm:text-5xl">
              Clinical results.
              <br />
              <span className="text-ivory/75">Zero filler claims.</span>
            </h2>
            <p className="mt-4 max-w-md text-sm leading-relaxed text-ivory/70">
              Every percentage is published on the label and pH-calibrated for Indian climate and melanin-rich skin tones. Select an active to inspect how it works.
            </p>

            <div className="mt-8 space-y-5">
              {ACTIVES_DATA.map((active) => {
                const selected = active.id === activeId;
                return (
                  <button
                    key={active.id}
                    type="button"
                    onClick={() => setActiveId(active.id)}
                    className={cn(
                      "block w-full text-left transition",
                      selected ? "opacity-100" : "opacity-65 hover:opacity-90"
                    )}
                  >
                    <div className="flex items-baseline justify-between text-xs">
                      <span className="font-medium uppercase tracking-[0.16em] text-ivory">
                        {active.name}
                      </span>
                      <span className="font-serif text-2xl tabular-nums text-ivory">
                        {active.metric}%
                      </span>
                    </div>
                    <div className="mt-2 h-1.5 w-full overflow-hidden bg-ivory/15">
                      <div
                        style={{ width: `${active.metric}%` }}
                        className={cn(
                          "efficacy-bar h-full transition-colors",
                          selected ? "bg-ivory" : "bg-maroon-soft",
                          inView && "efficacy-bar-active"
                        )}
                      />
                    </div>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Right: Live Active Detail Glass Card */}
          <div className="lg:col-span-6">
            <div
              key={current.id}
              className="relative overflow-hidden border border-ivory/20 bg-gradient-to-br from-maroon/75 via-maroon-deep/90 to-ink p-8 shadow-2xl sm:p-10 animate-fade-up"
            >
              <div className="animate-spin-slow pointer-events-none absolute -right-16 -top-16 h-48 w-48 rounded-full border border-dashed border-ivory/20" />
              <div className="relative z-10">
                <div className="inline-flex h-12 w-12 items-center justify-center rounded-full border border-ivory/25 bg-ivory/10 text-ivory">
                  {current.id === "vitc" ? (
                    <Sparkles className="h-5 w-5" />
                  ) : current.id === "ceramide" ? (
                    <ShieldCheck className="h-5 w-5" />
                  ) : (
                    <Droplets className="h-5 w-5" />
                  )}
                </div>

                <p className="mt-6 text-[10px] font-medium uppercase tracking-[0.24em] text-ivory/70">
                  Active Spotlight
                </p>
                <h3 className="mt-1 font-serif text-4xl font-normal text-ivory">
                  {current.name}
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-ivory/80">
                  {current.benefit}
                </p>

                <div className="mt-6 border-t border-ivory/15 pt-5">
                  <p className="text-[10px] uppercase tracking-[0.2em] text-ivory/60">
                    Key Complex
                  </p>
                  <p className="mt-1 text-xs font-medium text-ivory">
                    {current.formula}
                  </p>
                  <p className="mt-3 flex items-center gap-2 text-xs text-ivory/85">
                    <Check className="h-4 w-4 text-ivory" />
                    <span>
                      <strong>{current.metric}%</strong> {current.statLabel}*
                    </span>
                  </p>
                </div>

                <Link
                  href={current.link}
                  className="btn-sheen mt-7 inline-flex items-center gap-2 bg-ivory px-6 py-3 text-[11px] font-medium uppercase tracking-[0.2em] text-maroon transition hover:bg-white"
                >
                  Shop This Formula
                  <ArrowRight className="h-3.5 w-3.5" />
                </Link>
                <p className="mt-4 text-[10px] text-ivory/45">
                  *Simulated 4-week consumer perception study data for storefront demonstration.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
