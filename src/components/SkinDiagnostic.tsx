"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import {
  ArrowRight,
  Check,
  RefreshCcw,
  ScanFace,
  ShieldCheck,
  ShoppingBag,
  Sparkles,
} from "lucide-react";
import { PRODUCTS, type Product } from "@/data/products";
import { useStore } from "@/context/StoreContext";
import { cn, formatPrice } from "@/lib/format";

type GoalId = "glow" | "clear" | "barrier" | "hydrate";
type ClimateId = "humid" | "dry" | "urban";

const GOALS: Array<{ id: GoalId; label: string; desc: string }> = [
  { id: "glow", label: "Radiance & Spots", desc: "Vitamin C + brightening tone" },
  { id: "clear", label: "Pores & Blemishes", desc: "Oil balance + BHA clarity" },
  { id: "barrier", label: "Repair & Calm", desc: "Ceramides + peptide recovery" },
  { id: "hydrate", label: "Deep Plumpness", desc: "5D hyaluronic glass skin" },
];

const CLIMATES: Array<{ id: ClimateId; label: string }> = [
  { id: "humid", label: "Humid / Coastal" },
  { id: "dry", label: "Dry / AC-Indoor" },
  { id: "urban", label: "Urban / Polluted" },
];

const SENSITIVITY = ["Low", "Moderate", "High / Reactive"] as const;

export function SkinDiagnostic() {
  const { addToCart, showToast, openCart } = useStore();

  const [goal, setGoal] = useState<GoalId>("glow");
  const [climate, setClimate] = useState<ClimateId>("urban");
  const [sensitivity, setSensitivity] = useState<string>("Moderate");
  const [phase, setPhase] = useState<"setup" | "scanning" | "result">("setup");
  const [scanProgress, setScanProgress] = useState(0);

  const recommendedIds = (() => {
    if (goal === "clear") return ["lk-006", "lk-005", "lk-004"];
    if (goal === "barrier") return ["lk-002", "lk-003", "lk-008"];
    if (goal === "hydrate") return ["lk-002", "lk-007", "lk-003"];
    return ["lk-002", "lk-001", "lk-004"];
  })();

  const recommended: Product[] = recommendedIds
    .map((id) => PRODUCTS.find((p) => p.id === id))
    .filter((p): p is Product => Boolean(p));

  const vitalityScore =
    goal === "glow" ? 84 : goal === "clear" ? 79 : goal === "barrier" ? 88 : 86;

  const bundlePrice = recommended.reduce((sum, p) => sum + p.price, 0);

  const runScan = () => {
    setPhase("scanning");
    setScanProgress(12);
    const t1 = setTimeout(() => setScanProgress(48), 450);
    const t2 = setTimeout(() => setScanProgress(82), 1050);
    const t3 = setTimeout(() => {
      setScanProgress(100);
      setPhase("result");
    }, 1750);
    return () => {
      clearTimeout(t1);
      clearTimeout(t2);
      clearTimeout(t3);
    };
  };

  const addPrescription = () => {
    recommended.forEach((p) =>
      addToCart(p, { color: p.colors[0]?.name, size: p.sizes[0], silent: true })
    );
    showToast(
      "AI prescription added",
      `${recommended.length} matched formulas added to your bag.`
    );
    openCart();
  };

  return (
    <section
      id="ai-scan"
      className="relative overflow-hidden border-y border-ivory/10 bg-gradient-to-b from-[#070506] via-[#1c0409] to-[#070506] py-20 text-ivory lg:py-28"
    >
      <div className="bg-bio-grid pointer-events-none absolute inset-0 opacity-70" />
      <div
        aria-hidden="true"
        className="animate-aurora pointer-events-none absolute left-1/2 top-1/2 h-[540px] w-[540px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-maroon-velvet/35 blur-[140px]"
      />

      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mb-12 flex flex-col items-start justify-between gap-4 lg:flex-row lg:items-end">
          <div>
            <p className="inline-flex items-center gap-2 rounded-full border border-ivory/25 bg-white/5 px-3.5 py-1.5 text-[10px] font-medium uppercase tracking-[0.26em] text-ivory backdrop-blur-md">
              <ScanFace className="h-3.5 w-3.5 text-ivory" />
              LAB//01 · AI Skin Diagnostic
            </p>
            <h2 className="text-gradient-ivory mt-4 font-serif text-4xl font-normal leading-tight sm:text-5xl lg:text-6xl">
              Your formula, decoded
              <br />
              in three seconds.
            </h2>
          </div>
          <p className="max-w-sm text-sm leading-relaxed text-ivory/70">
            Select your primary concern, climate, and sensitivity to generate a personalized LOWKEY dermatology protocol with instant bag sync.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
          {/* Left: Interactive HUD Biometric Scanner Visual */}
          <div className="glass-panel-strong relative flex min-h-[380px] flex-col items-center justify-center overflow-hidden rounded-3xl p-8 lg:col-span-5">
            {/* Scanning laser beam */}
            {phase === "scanning" && (
              <div className="animate-scan-beam pointer-events-none absolute inset-x-4 z-20 h-[2px] bg-gradient-to-r from-transparent via-ivory to-transparent shadow-[0_0_24px_#fbebd6]" />
            )}

            {/* Corner HUD brackets */}
            <span className="absolute left-5 top-5 h-6 w-6 rounded-tl-lg border-l-2 border-t-2 border-ivory/40" />
            <span className="absolute right-5 top-5 h-6 w-6 rounded-tr-lg border-r-2 border-t-2 border-ivory/40" />
            <span className="absolute bottom-5 left-5 h-6 w-6 rounded-bl-lg border-b-2 border-l-2 border-ivory/40" />
            <span className="absolute bottom-5 right-5 h-6 w-6 rounded-br-lg border-b-2 border-r-2 border-ivory/40" />

            {/* Minimalist rotating orbital face-contour radar */}
            <div className="relative flex h-56 w-56 items-center justify-center">
              <div className="animate-spin-slow absolute inset-0 rounded-full border border-dashed border-ivory/25" />
              <div className="animate-spin-reverse absolute inset-5 rounded-full border border-ivory/15" />

              <svg
                viewBox="0 0 120 140"
                fill="none"
                className={cn(
                  "h-36 w-32 transition-all duration-500",
                  phase === "scanning"
                    ? "scale-105 text-ivory drop-shadow-[0_0_16px_rgba(251,235,214,0.75)]"
                    : "text-ivory/75"
                )}
                aria-hidden="true"
              >
                <ellipse cx="60" cy="68" rx="34" ry="46" stroke="currentColor" strokeWidth="1.2" />
                <path d="M36 58 Q46 52 54 58" stroke="currentColor" strokeWidth="1.2" />
                <path d="M66 58 Q74 52 84 58" stroke="currentColor" strokeWidth="1.2" />
                <path d="M60 60 L58 80 L63 82" stroke="currentColor" strokeWidth="1" opacity="0.7" />
                <path d="M48 94 Q60 100 72 94" stroke="currentColor" strokeWidth="1.2" />
                {/* Biometric target nodes */}
                <circle cx="45" cy="58" r="2.2" fill="#fbebd6" />
                <circle cx="75" cy="58" r="2.2" fill="#fbebd6" />
                <circle cx="60" cy="40" r="2" fill="#c01f3d" />
                <circle cx="42" cy="78" r="2" fill="#c01f3d" />
                <circle cx="78" cy="78" r="2" fill="#c01f3d" />
                <circle cx="60" cy="108" r="2" fill="#fbebd6" />
              </svg>
            </div>

            {/* Live HUD status caption */}
            <div className="mt-6 w-full max-w-xs text-center">
              {phase === "setup" && (
                <p className="text-[11px] uppercase tracking-[0.22em] text-ivory/70">
                  Ready · Profile: {GOALS.find((g) => g.id === goal)?.label}
                </p>
              )}
              {phase === "scanning" && (
                <div>
                  <p className="text-[11px] font-medium uppercase tracking-[0.24em] text-ivory">
                    Analyzing barrier profile… {scanProgress}%
                  </p>
                  <div className="mt-2.5 h-1.5 w-full overflow-hidden rounded-full bg-ivory/15">
                    <div
                      style={{ width: `${scanProgress}%` }}
                      className="h-full bg-gradient-to-r from-maroon-glow to-ivory transition-all duration-500"
                    />
                  </div>
                </div>
              )}
              {phase === "result" && (
                <div className="animate-fade-up">
                  <p className="text-[10px] uppercase tracking-[0.24em] text-ivory/65">
                    Projected Skin Vitality Score
                  </p>
                  <p className="mt-1 font-serif text-5xl tabular-nums text-ivory">
                    {vitalityScore}
                    <span className="text-xl text-ivory/50">/100</span>
                  </p>
                </div>
              )}
            </div>
          </div>

          {/* Right: Controls OR Generated Prescription */}
          <div className="glass-panel flex flex-col justify-between rounded-3xl p-6 sm:p-9 lg:col-span-7">
            {phase !== "result" ? (
              <div className="space-y-7">
                {/* Step 1: Primary Goal */}
                <div>
                  <p className="text-[10px] font-medium uppercase tracking-[0.24em] text-ivory/65">
                    01 · Primary Skin Goal
                  </p>
                  <div className="mt-3 grid grid-cols-1 gap-3 sm:grid-cols-2">
                    {GOALS.map((item) => {
                      const active = goal === item.id;
                      return (
                        <button
                          key={item.id}
                          type="button"
                          onClick={() => setGoal(item.id)}
                          className={cn(
                            "rounded-2xl border p-4 text-left transition-all duration-300",
                            active
                              ? "border-ivory bg-ivory text-maroon shadow-[0_12px_36px_rgba(251,235,214,0.2)]"
                              : "border-ivory/15 bg-white/[0.04] text-ivory hover:border-ivory/40 hover:bg-white/[0.08]"
                          )}
                        >
                          <div className="flex items-center justify-between">
                            <span className="font-serif text-xl">{item.label}</span>
                            {active && <Check className="h-4 w-4" />}
                          </div>
                          <p
                            className={cn(
                              "mt-1 text-xs",
                              active ? "text-maroon/80" : "text-ivory/60"
                            )}
                          >
                            {item.desc}
                          </p>
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* Step 2 & 3 */}
                <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
                  <div>
                    <p className="text-[10px] font-medium uppercase tracking-[0.24em] text-ivory/65">
                      02 · Daily Environment
                    </p>
                    <div className="mt-3 flex flex-wrap gap-2">
                      {CLIMATES.map((c) => (
                        <button
                          key={c.id}
                          type="button"
                          onClick={() => setClimate(c.id)}
                          className={cn(
                            "rounded-full border px-4 py-2 text-xs transition",
                            climate === c.id
                              ? "border-ivory bg-maroon-soft text-ivory font-medium"
                              : "border-ivory/20 bg-white/[0.03] text-ivory/75 hover:border-ivory/45"
                          )}
                        >
                          {c.label}
                        </button>
                      ))}
                    </div>
                  </div>
                  <div>
                    <p className="text-[10px] font-medium uppercase tracking-[0.24em] text-ivory/65">
                      03 · Skin Sensitivity
                    </p>
                    <div className="mt-3 flex flex-wrap gap-2">
                      {SENSITIVITY.map((s) => (
                        <button
                          key={s}
                          type="button"
                          onClick={() => setSensitivity(s)}
                          className={cn(
                            "rounded-full border px-4 py-2 text-xs transition",
                            sensitivity === s
                              ? "border-ivory bg-maroon-soft text-ivory font-medium"
                              : "border-ivory/20 bg-white/[0.03] text-ivory/75 hover:border-ivory/45"
                          )}
                        >
                          {s}
                        </button>
                      ))}
                    </div>
                  </div>
                </div>

                <div className="flex flex-wrap items-center justify-between gap-4 border-t border-ivory/15 pt-6">
                  <p className="flex items-center gap-2 text-xs text-ivory/65">
                    <ShieldCheck className="h-4 w-4 text-ivory" />
                    Fragrance-free · Dermatologist calibrated
                  </p>
                  <button
                    type="button"
                    onClick={runScan}
                    disabled={phase === "scanning"}
                    className="btn-sheen inline-flex items-center gap-2 rounded-full bg-ivory px-8 py-4 text-xs font-medium uppercase tracking-[0.2em] text-maroon shadow-xl transition hover:scale-[1.02] hover:bg-white disabled:opacity-60"
                  >
                    <Sparkles className="h-4 w-4" />
                    {phase === "scanning"
                      ? "Scanning Profile..."
                      : "Generate My Prescription"}
                  </button>
                </div>
              </div>
            ) : (
              <div className="animate-fade-up space-y-6">
                <div className="flex flex-wrap items-center justify-between gap-3 border-b border-ivory/15 pb-4">
                  <div>
                    <p className="text-[10px] uppercase tracking-[0.24em] text-ivory/65">
                      Personalized Protocol · {sensitivity} Sensitivity
                    </p>
                    <h3 className="mt-1 font-serif text-3xl text-ivory">
                      Your 3-Step Match
                    </h3>
                  </div>
                  <button
                    type="button"
                    onClick={() => setPhase("setup")}
                    className="inline-flex items-center gap-1.5 rounded-full border border-ivory/25 px-4 py-2 text-[11px] uppercase tracking-[0.16em] text-ivory/80 transition hover:bg-white/10"
                  >
                    <RefreshCcw className="h-3.5 w-3.5" />
                    Rescan
                  </button>
                </div>

                <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
                  {recommended.map((item, idx) => (
                    <Link
                      key={item.id}
                      href={`/product/${item.slug}`}
                      className="group rounded-2xl border border-ivory/15 bg-white/[0.04] p-3 transition hover:border-ivory/45 hover:bg-white/[0.09]"
                    >
                      <div className="relative aspect-[3/4] w-full overflow-hidden rounded-xl bg-surface-light">
                        <Image
                          src={item.image}
                          alt={item.name}
                          fill
                          sizes="(max-width: 640px) 100vw, 220px"
                          className="object-cover transition duration-500 group-hover:scale-105"
                        />
                        <span className="absolute left-2 top-2 rounded-full bg-maroon px-2.5 py-0.5 text-[9px] font-medium uppercase tracking-[0.18em] text-ivory">
                          Step 0{idx + 1}
                        </span>
                      </div>
                      <p className="mt-3 text-xs font-medium leading-snug text-ivory">
                        {item.name}
                      </p>
                      <p className="mt-0.5 text-xs tabular-nums text-ivory/70">
                        {formatPrice(item.price)}
                      </p>
                    </Link>
                  ))}
                </div>

                <div className="flex flex-wrap items-center justify-between gap-4 border-t border-ivory/15 pt-5">
                  <div>
                    <p className="text-[10px] uppercase tracking-[0.18em] text-ivory/60">
                      Complete Matched Kit
                    </p>
                    <p className="font-serif text-3xl tabular-nums text-ivory">
                      {formatPrice(bundlePrice)}
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={addPrescription}
                    className="btn-sheen inline-flex items-center gap-2 rounded-full bg-ivory px-7 py-3.5 text-xs font-medium uppercase tracking-[0.2em] text-maroon shadow-xl transition hover:bg-white"
                  >
                    <ShoppingBag className="h-4 w-4" />
                    Add Full Prescription
                    <ArrowRight className="h-3.5 w-3.5" />
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
