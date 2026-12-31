"use client";

import { useState } from "react";
import { ArrowRight, Check } from "lucide-react";

export function HomeNewsletter() {
  const [email, setEmail] = useState("");
  const [status, setStatus] = useState<"idle" | "error" | "subscribed">("idle");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      setStatus("error");
      return;
    }
    setStatus("subscribed");
    setEmail("");
  };

  return (
    <section className="relative overflow-hidden border-t border-ivory/10 bg-[#0a0507] px-4 py-20 text-ivory sm:px-6 lg:py-24">
      <div
        aria-hidden="true"
        className="animate-aurora pointer-events-none absolute left-1/2 top-1/2 h-96 w-96 -translate-x-1/2 -translate-y-1/2 rounded-full bg-maroon/50 blur-[120px]"
      />
      <div className="glass-panel-strong relative z-10 mx-auto max-w-3xl rounded-3xl px-6 py-14 text-center sm:px-12">
        <p className="text-[11px] font-medium uppercase tracking-[0.26em] text-ivory/75">
          Private Lab Dispatch
        </p>
        <h2 className="text-gradient-ivory mt-3 font-serif text-4xl font-normal tracking-tight sm:text-5xl">
          First word on quiet drops.
        </h2>
        <p className="mx-auto mt-4 max-w-md text-sm leading-relaxed text-ivory/70">
          Early access to seasonal clinical formulations, member skin diagnostics, and 10% off your first routine.
        </p>

        {status === "subscribed" ? (
          <div className="mx-auto mt-8 inline-flex items-center gap-2.5 rounded-full border border-ivory/30 bg-maroon/70 px-6 py-3.5 text-sm text-ivory">
            <Check className="h-4 w-4" />
            <span>
              You&apos;re in. Use code <strong>LOWKEY10</strong> at checkout.
            </span>
          </div>
        ) : (
          <form
            onSubmit={handleSubmit}
            noValidate
            className="mx-auto mt-8 flex max-w-md flex-col gap-3 sm:flex-row"
          >
            <input
              type="email"
              value={email}
              onChange={(e) => {
                setEmail(e.target.value);
                if (status === "error") setStatus("idle");
              }}
              placeholder="Enter your email address"
              aria-label="Email address"
              className="flex-1 rounded-full border border-ivory/25 bg-white/[0.06] px-5 py-3.5 text-sm text-ivory placeholder:text-ivory/45 backdrop-blur-md transition focus:border-ivory focus:outline-none"
            />
            <button
              type="submit"
              className="btn-sheen inline-flex items-center justify-center gap-2 rounded-full bg-ivory px-7 py-3.5 text-xs font-medium uppercase tracking-[0.2em] text-maroon transition hover:bg-white"
            >
              Join
              <ArrowRight className="h-3.5 w-3.5" />
            </button>
          </form>
        )}

        {status === "error" && (
          <p className="mt-3 text-xs text-ivory/90">
            Please enter a valid email address.
          </p>
        )}
      </div>
    </section>
  );
}
