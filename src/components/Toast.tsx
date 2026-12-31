"use client";

import { Check, X } from "lucide-react";
import { useStore } from "@/context/StoreContext";

export function Toast() {
  const { toast, dismissToast } = useStore();
  if (!toast) return null;

  return (
    <div
      key={toast.id}
      role="status"
      aria-live="polite"
      className="fixed bottom-6 right-6 z-50 flex max-w-sm items-start gap-3 border border-maroon/20 bg-ink px-4 py-3.5 text-ivory shadow-2xl animate-fade-up"
    >
      <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-maroon text-ivory">
        <Check className="h-3 w-3" strokeWidth={2.5} />
      </span>
      <div className="min-w-0 flex-1">
        <p className="text-xs font-medium uppercase tracking-[0.14em] text-ivory">
          {toast.title}
        </p>
        {toast.description && (
          <p className="mt-0.5 truncate text-xs text-ivory/75">
            {toast.description}
          </p>
        )}
      </div>
      <button
        type="button"
        onClick={dismissToast}
        aria-label="Dismiss notification"
        className="text-ivory/60 transition hover:text-ivory"
      >
        <X className="h-4 w-4" />
      </button>
    </div>
  );
}
