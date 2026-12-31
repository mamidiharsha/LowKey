"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import {
  Grid2x2,
  Home,
  MoveHorizontal,
  ScanFace,
  Search,
  ShoppingBag,
  Sparkles,
  User,
} from "lucide-react";
import { useStore } from "@/context/StoreContext";
import { cn } from "@/lib/format";

/** VisionOS-style floating frosted glass navigation dock */
export function FloatingCommandDock() {
  const pathname = usePathname();
  const { cartCount, user, openCart, openSearch } = useStore();

  return (
    <nav
      aria-label="Quick command dock"
      className="fixed bottom-5 left-1/2 z-40 flex -translate-x-1/2 items-center gap-1 rounded-full border border-ivory/20 bg-[#12080b]/80 px-2 py-2 shadow-[0_20px_60px_rgba(0,0,0,0.65)] backdrop-blur-2xl"
    >
      <Link
        href="/"
        aria-label="Home"
        className={cn(
          "flex h-10 items-center gap-1.5 rounded-full px-3 text-[11px] font-medium uppercase tracking-[0.14em] transition",
          pathname === "/"
            ? "bg-ivory text-maroon shadow-md"
            : "text-ivory/80 hover:bg-white/10 hover:text-ivory"
        )}
      >
        <Home className="h-4 w-4" />
        <span className="hidden sm:inline">Home</span>
      </Link>

      <Link
        href="/shop"
        aria-label="Shop"
        className={cn(
          "flex h-10 items-center gap-1.5 rounded-full px-3 text-[11px] font-medium uppercase tracking-[0.14em] transition",
          pathname.startsWith("/shop")
            ? "bg-ivory text-maroon shadow-md"
            : "text-ivory/80 hover:bg-white/10 hover:text-ivory"
        )}
      >
        <Grid2x2 className="h-4 w-4" />
        <span className="hidden sm:inline">Shop</span>
      </Link>

      <Link
        href="/#ai-scan"
        aria-label="AI Skin Scan"
        className="flex h-10 items-center gap-1.5 rounded-full bg-gradient-to-r from-maroon-soft to-maroon px-3.5 text-[11px] font-medium uppercase tracking-[0.14em] text-ivory shadow-[0_0_24px_rgba(150,22,46,0.55)] transition hover:scale-105"
      >
        <ScanFace className="h-4 w-4" />
        <span className="hidden sm:inline">AI Scan</span>
      </Link>

      <button
        type="button"
        onClick={openSearch}
        aria-label="Search formulas"
        className="flex h-10 w-10 items-center justify-center rounded-full text-ivory/80 transition hover:bg-white/10 hover:text-ivory"
      >
        <Search className="h-4 w-4" />
      </button>

      <Link
        href={user ? "/account" : "/login"}
        aria-label={user ? "Account" : "Login"}
        className={cn(
          "flex h-10 w-10 items-center justify-center rounded-full transition",
          pathname === "/login" || pathname === "/account"
            ? "bg-ivory text-maroon"
            : "text-ivory/80 hover:bg-white/10 hover:text-ivory"
        )}
      >
        {user ? (
          <span className="flex h-6 w-6 items-center justify-center rounded-full bg-maroon-soft text-[11px] font-semibold text-ivory">
            {user.name.charAt(0).toUpperCase()}
          </span>
        ) : (
          <User className="h-4 w-4" />
        )}
      </Link>

      <button
        type="button"
        onClick={openCart}
        aria-label={`Open bag (${cartCount})`}
        className="relative flex h-10 items-center gap-1.5 rounded-full border border-ivory/20 bg-white/10 px-3 text-ivory transition hover:bg-ivory hover:text-maroon"
      >
        <ShoppingBag className="h-4 w-4" />
        <span className="text-[11px] font-semibold tabular-nums">{cartCount}</span>
      </button>
    </nav>
  );
}

/** Interactive Before/After Clinical Radiance Comparison Slider */
export function GlowComparisonSlider() {
  const [pos, setPos] = useState(56);

  const glowLift = Math.round(12 + (pos / 100) * 34);
  const barrierGain = Math.round(18 + (pos / 100) * 44);
  const hydrationBoost = Math.round(28 + (pos / 100) * 52);
  const rednessDrop = Math.round(8 + (pos / 100) * 28);

  return (
    <section className="relative overflow-hidden border-t border-ivory/10 bg-[#0a0608] py-20 text-ivory lg:py-28">
      <div className="bg-bio-grid pointer-events-none absolute inset-0 opacity-60" />
      <div
        aria-hidden="true"
        className="animate-aurora pointer-events-none absolute right-0 top-1/4 h-96 w-96 rounded-full bg-maroon/45 blur-[130px]"
      />

      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:items-center">
          {/* Left: Interactive Slider Stage */}
          <div className="lg:col-span-7">
            <div className="glass-panel-strong relative aspect-[16/11] w-full overflow-hidden rounded-3xl p-2 shadow-[0_30px_90px_rgba(0,0,0,0.6)]">
              <div className="relative h-full w-full overflow-hidden rounded-[20px]">
                {/* Base Layer: Day 01 (Muted / Dull) */}
                <Image
                  src="/images/editorial-ritual.jpg"
                  alt="Day 01 baseline skin ritual"
                  fill
                  sizes="(max-width: 1024px) 100vw, 58vw"
                  className="object-cover grayscale-[70%] brightness-75 contrast-90"
                />
                <div className="absolute right-4 top-4 rounded-full border border-ivory/25 bg-ink/80 px-3.5 py-1 text-[10px] font-medium uppercase tracking-[0.2em] text-ivory/80 backdrop-blur-md">
                  Day 01 · Baseline
                </div>

                {/* Revealed Layer: Day 28 (Radiant / Oxblood + Ivory Luminous Finish) */}
                <div
                  style={{ clipPath: `inset(0 ${100 - pos}% 0 0)` }}
                  className="absolute inset-0"
                >
                  <Image
                    src="/images/editorial-ritual.jpg"
                    alt="Day 28 radiant clinical progress"
                    fill
                    sizes="(max-width: 1024px) 100vw, 58vw"
                    className="object-cover brightness-110 contrast-110 saturate-125"
                  />
                  <div className="absolute inset-0 bg-gradient-to-tr from-maroon/25 via-transparent to-ivory/15" />
                  <div className="absolute left-4 top-4 inline-flex items-center gap-1.5 rounded-full border border-ivory/40 bg-maroon/85 px-3.5 py-1 text-[10px] font-medium uppercase tracking-[0.2em] text-ivory backdrop-blur-md">
                    <Sparkles className="h-3 w-3" />
                    Day 28 · LOWKEY Protocol
                  </div>
                </div>

                {/* Draggable Divider Line & Handle */}
                <div
                  style={{ left: `${pos}%` }}
                  className="pointer-events-none absolute inset-y-0 z-20 w-[2px] -translate-x-1/2 bg-ivory shadow-[0_0_20px_rgba(251,235,214,0.9)]"
                >
                  <div className="absolute left-1/2 top-1/2 flex h-11 w-11 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border border-ivory bg-maroon text-ivory shadow-2xl">
                    <MoveHorizontal className="h-4 w-4" />
                  </div>
                </div>

                {/* Invisible accessible range input covers full stage */}
                <input
                  type="range"
                  min={8}
                  max={92}
                  value={pos}
                  onChange={(e) => setPos(Number(e.target.value))}
                  aria-label="Drag to compare Day 01 baseline versus Day 28 radiance"
                  className="absolute inset-0 z-30 h-full w-full cursor-ew-resize opacity-0"
                />
              </div>
            </div>
          </div>

          {/* Right: Live Telemetry Readouts */}
          <div className="lg:col-span-5">
            <p className="inline-flex items-center gap-2 rounded-full border border-ivory/20 bg-white/5 px-3.5 py-1 text-[10px] font-medium uppercase tracking-[0.24em] text-ivory/80">
              <span className="h-1.5 w-1.5 rounded-full bg-maroon-glow shadow-[0_0_10px_#c01f3d]" />
              LAB//03 · Radiance Simulator
            </p>
            <h2 className="text-gradient-ivory mt-4 font-serif text-4xl font-normal leading-tight sm:text-5xl">
              Drag to inspect
              <br />
              the 28-day shift.
            </h2>
            <p className="mt-4 text-sm leading-relaxed text-ivory/70">
              Slide across the clinical viewfinder to visualize how daily 15% Vitamin C + Ceramide Barrier layering transforms hydration, tone clarity, and skin calmness.
            </p>

            {/* 4 Live Dynamic Metrics */}
            <div className="mt-8 grid grid-cols-2 gap-3.5">
              {[
                { label: "Luminosity Lift", value: `+${glowLift}%` },
                { label: "Barrier Integrity", value: `+${barrierGain}%` },
                { label: "Hydration Depth", value: `+${hydrationBoost}%` },
                { label: "Visible Redness", value: `−${rednessDrop}%` },
              ].map((stat) => (
                <div
                  key={stat.label}
                  className="glass-panel rounded-2xl p-4 transition hover:border-ivory/35"
                >
                  <p className="text-[10px] uppercase tracking-[0.2em] text-ivory/60">
                    {stat.label}
                  </p>
                  <p className="mt-1 font-serif text-3xl font-normal tabular-nums text-ivory">
                    {stat.value}
                  </p>
                </div>
              ))}
            </div>

            <p className="mt-5 text-[10px] text-ivory/45">
              *Interactive visual telemetry modeled for storefront demonstration. Drag slider horizontally to adjust progress.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
