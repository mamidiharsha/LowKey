import Link from "next/link";
import { ArrowRight } from "lucide-react";

export default function NotFound() {
  return (
    <div className="mx-auto flex max-w-xl flex-col items-center justify-center px-4 py-28 text-center sm:px-6">
      <p className="text-[11px] font-medium uppercase tracking-[0.26em] text-maroon">
        Error 404
      </p>
      <h1 className="mt-3 font-serif text-5xl font-normal text-ink">
        Page not found
      </h1>
      <p className="mt-3 text-sm leading-relaxed text-ink-muted">
        The piece or page you&apos;re looking for has moved or is no longer part of this edit.
      </p>
      <Link
        href="/shop"
        className="mt-8 inline-flex items-center gap-2 bg-maroon px-7 py-3.5 text-xs font-medium uppercase tracking-[0.2em] text-ivory transition hover:bg-maroon-deep"
      >
        Return to Collection
        <ArrowRight className="h-3.5 w-3.5" />
      </Link>
    </div>
  );
}
