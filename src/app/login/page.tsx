"use client";

import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { Suspense, useEffect, useState } from "react";
import {
  ArrowRight,
  Check,
  Eye,
  EyeOff,
  Lock,
  ShieldCheck,
  Sparkles,
} from "lucide-react";
import { BrandLogo } from "@/components/BrandLogo";
import { LogoSparkle, SerumDropletField } from "@/components/SkincareMotion";
import { useStore } from "@/context/StoreContext";
import { cn } from "@/lib/format";

function LoginFormContent() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const { user, hydrated, login, register } = useStore();

  const nextUrl = searchParams.get("next") || "/";
  const isCheckoutRedirect = nextUrl.startsWith("/checkout");

  const [mode, setMode] = useState<"login" | "register">("login");
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [skinType, setSkinType] = useState("Combination");
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    if (hydrated && user) {
      router.replace(nextUrl);
    }
  }, [hydrated, user, nextUrl, router]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError("");

    if (!email.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      setError("Please enter a valid email address.");
      return;
    }
    if (password.length < 6) {
      setError("Password must be at least 6 characters.");
      return;
    }

    if (mode === "register") {
      if (!name.trim()) {
        setError("Please enter your full name.");
        return;
      }
      const res = register(name, email, password, skinType);
      if (!res.ok) {
        setError(res.error ?? "Unable to create account.");
        return;
      }
    } else {
      const res = login(email, password);
      if (!res.ok) {
        setError(res.error ?? "Unable to sign in.");
        return;
      }
    }

    router.push(nextUrl);
  };

  const handleDemoLogin = () => {
    setError("");
    const res = login("maya@lowkeyskin.in", "lowkey123");
    if (res.ok) router.push(nextUrl);
  };

  return (
    <section className="mx-auto grid min-h-[calc(100vh-110px)] max-w-7xl grid-cols-1 lg:grid-cols-12">
      {/* Left: Animated Oxblood Brand & Member Perks Panel */}
      <div className="relative flex flex-col justify-between overflow-hidden bg-gradient-to-br from-maroon via-maroon-deep to-ink px-6 py-14 text-ivory sm:px-10 lg:col-span-6 lg:px-14 lg:py-20">
        <SerumDropletField />

        <div className="relative z-10">
          <BrandLogo variant="ivory" className="h-9" />
          <p className="mt-8 inline-flex items-center gap-2 border border-ivory/25 bg-white/5 px-3.5 py-1.5 text-[10px] font-medium uppercase tracking-[0.24em] text-ivory backdrop-blur-sm">
            <LogoSparkle className="h-3 w-3" />
            LOWKEY Member Access
          </p>
          <h1 className="mt-5 font-serif text-4xl font-normal leading-tight sm:text-5xl lg:text-6xl">
            Your calmest skin
            <br />
            starts here.
          </h1>
          <p className="mt-4 max-w-md text-sm leading-relaxed text-ivory/80">
            Sign in to save your morning and evening ritual, unlock member privileges, track orders, and check out seamlessly.
          </p>
        </div>

        <ul className="relative z-10 mt-10 space-y-3 border-t border-ivory/15 pt-8 text-xs text-ivory/85">
          {[
            "Seamless express checkout with saved order history",
            "Unlock code LOWKEY10 for 10% off your first routine",
            "Personalized skin-type care reminders & drop alerts",
          ].map((perk) => (
            <li key={perk} className="flex items-center gap-2.5">
              <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-ivory/15 text-ivory">
                <Check className="h-3 w-3" />
              </span>
              {perk}
            </li>
          ))}
        </ul>
      </div>

      {/* Right: Auth Card */}
      <div className="light-page-surface flex items-center justify-center px-4 py-14 sm:px-8 lg:col-span-6 lg:px-14">
        <div className="w-full max-w-md border border-line bg-white p-7 shadow-xl sm:p-10 animate-fade-up">
          {isCheckoutRedirect && (
            <div className="mb-6 flex items-start gap-2.5 border border-maroon/25 bg-maroon-tint/70 px-4 py-3 text-xs text-maroon">
              <Lock className="mt-0.5 h-3.5 w-3.5 shrink-0" />
              <span>
                Please sign in or create an account to complete your purchase. Your bag is safely saved.
              </span>
            </div>
          )}

          {/* Mode tabs */}
          <div className="grid grid-cols-2 border border-line bg-surface p-1">
            <button
              type="button"
              onClick={() => {
                setMode("login");
                setError("");
              }}
              className={cn(
                "py-2.5 text-[11px] font-medium uppercase tracking-[0.18em] transition",
                mode === "login"
                  ? "bg-maroon text-ivory shadow-sm"
                  : "text-ink-muted hover:text-ink"
              )}
            >
              Sign In
            </button>
            <button
              type="button"
              onClick={() => {
                setMode("register");
                setError("");
              }}
              className={cn(
                "py-2.5 text-[11px] font-medium uppercase tracking-[0.18em] transition",
                mode === "register"
                  ? "bg-maroon text-ivory shadow-sm"
                  : "text-ink-muted hover:text-ink"
              )}
            >
              Create Account
            </button>
          </div>

          <h2 className="mt-7 font-serif text-3xl font-normal text-ink">
            {mode === "login" ? "Welcome back" : "Join LOWKEY"}
          </h2>
          <p className="mt-1 text-xs text-ink-muted">
            {mode === "login"
              ? "Enter your member credentials to continue."
              : "Set up your account in under 30 seconds."}
          </p>

          <form onSubmit={handleSubmit} noValidate className="mt-6 space-y-4">
            {mode === "register" && (
              <div>
                <label className="mb-1.5 block text-[11px] font-medium uppercase tracking-[0.14em] text-ink-muted">
                  Full Name
                </label>
                <input
                  type="text"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Maya Kapoor"
                  className="w-full border border-line bg-canvas px-4 py-3 text-sm text-ink transition focus:border-maroon focus:bg-white focus:outline-none"
                />
              </div>
            )}

            <div>
              <label className="mb-1.5 block text-[11px] font-medium uppercase tracking-[0.14em] text-ink-muted">
                Email Address
              </label>
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="you@example.com"
                className="w-full border border-line bg-canvas px-4 py-3 text-sm text-ink transition focus:border-maroon focus:bg-white focus:outline-none"
              />
            </div>

            <div>
              <label className="mb-1.5 block text-[11px] font-medium uppercase tracking-[0.14em] text-ink-muted">
                Password
              </label>
              <div className="relative">
                <input
                  type={showPassword ? "text" : "password"}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="Minimum 6 characters"
                  className="w-full border border-line bg-canvas px-4 py-3 pr-11 text-sm text-ink transition focus:border-maroon focus:bg-white focus:outline-none"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword((v) => !v)}
                  aria-label={showPassword ? "Hide password" : "Show password"}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-ink-muted hover:text-maroon"
                >
                  {showPassword ? (
                    <EyeOff className="h-4 w-4" />
                  ) : (
                    <Eye className="h-4 w-4" />
                  )}
                </button>
              </div>
            </div>

            {mode === "register" && (
              <div>
                <label className="mb-1.5 block text-[11px] font-medium uppercase tracking-[0.14em] text-ink-muted">
                  Primary Skin Type
                </label>
                <select
                  value={skinType}
                  onChange={(e) => setSkinType(e.target.value)}
                  className="w-full border border-line bg-canvas px-4 py-3 text-sm text-ink transition focus:border-maroon focus:bg-white focus:outline-none"
                >
                  <option value="Combination">Combination</option>
                  <option value="Oily & Blemish-Prone">Oily &amp; Blemish-Prone</option>
                  <option value="Dry & Dehydrated">Dry &amp; Dehydrated</option>
                  <option value="Sensitive & Barrier-Stressed">
                    Sensitive &amp; Barrier-Stressed
                  </option>
                  <option value="Normal">Normal</option>
                </select>
              </div>
            )}

            {error && (
              <p className="border border-maroon/25 bg-maroon-tint/70 px-3.5 py-2.5 text-xs text-maroon">
                {error}
              </p>
            )}

            <button
              type="submit"
              className="btn-sheen mt-2 flex w-full items-center justify-center gap-2 bg-ink py-3.5 text-xs font-medium uppercase tracking-[0.2em] text-ivory transition hover:bg-maroon"
            >
              {mode === "login" ? "Sign In & Continue" : "Create Account"}
              <ArrowRight className="h-3.5 w-3.5" />
            </button>
          </form>

          {/* One-click Demo Sign-In */}
          <div className="mt-6 border-t border-line pt-5">
            <button
              type="button"
              onClick={handleDemoLogin}
              className="flex w-full items-center justify-center gap-2 border border-maroon/30 bg-maroon-tint/40 py-3 text-[11px] font-medium uppercase tracking-[0.16em] text-maroon transition hover:bg-maroon hover:text-ivory"
            >
              <Sparkles className="h-3.5 w-3.5" />
              Try Demo Member (maya@lowkeyskin.in)
            </button>
            <p className="mt-3 flex items-center justify-center gap-1.5 text-[10px] text-ink-muted">
              <ShieldCheck className="h-3 w-3 text-maroon" />
              Local browser demo authentication · No external servers
            </p>
          </div>

          <p className="mt-5 text-center text-xs text-ink-muted">
            <Link
              href="/shop"
              className="underline-offset-4 transition hover:text-maroon hover:underline"
            >
              Continue browsing formulas
            </Link>
          </p>
        </div>
      </div>
    </section>
  );
}

export default function LoginPage() {
  return (
    <Suspense
      fallback={
        <div className="py-24 text-center text-xs uppercase tracking-[0.2em] text-ink-muted">
          Loading member access...
        </div>
      }
    >
      <LoginFormContent />
    </Suspense>
  );
}
