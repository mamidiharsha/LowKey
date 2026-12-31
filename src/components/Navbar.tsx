"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import {
  Heart,
  LogOut,
  Menu,
  ScanFace,
  Search,
  ShoppingBag,
  User,
  X,
} from "lucide-react";
import { BrandLogo } from "@/components/BrandLogo";
import { useStore } from "@/context/StoreContext";
import { cn } from "@/lib/format";

const NAV_LINKS = [
  { href: "/shop", label: "Shop" },
  { href: "/shop?category=cleansers", label: "Cleansers" },
  { href: "/shop?category=serums", label: "Serums" },
  { href: "/#ai-scan", label: "AI Scan" },
  { href: "/#ritual", label: "Ritual" },
];

export function Navbar() {
  const pathname = usePathname();
  const router = useRouter();
  const {
    cartCount,
    wishlist,
    user,
    logout,
    openCart,
    isSearchOpen,
    openSearch,
    closeSearch,
  } = useStore();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    setMobileOpen(false);
  }, [pathname]);

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const q = searchQuery.trim();
    closeSearch();
    if (q) {
      router.push(`/shop?q=${encodeURIComponent(q)}`);
    } else {
      router.push("/shop");
    }
    setSearchQuery("");
  };

  return (
    <>
      {/* Sleek obsidian announcement marquee */}
      <div className="overflow-hidden border-b border-ivory/10 bg-[#070506] py-2 text-ivory">
        <div className="animate-marquee flex items-center gap-12 whitespace-nowrap text-[10px] font-medium uppercase tracking-[0.26em]">
          {Array.from({ length: 2 }).map((_, idx) => (
            <div key={idx} className="flex items-center gap-12 pr-12">
              <span className="inline-flex items-center gap-2">
                <span className="h-1.5 w-1.5 rounded-full bg-maroon-glow shadow-[0_0_8px_#c01f3d]" />
                AI Skin Diagnostic Now Live
              </span>
              <span className="text-ivory/30">✦</span>
              <span>Free Express Shipping Over ₹1,499</span>
              <span className="text-ivory/30">✦</span>
              <span>Code LOWKEY10 · 10% Off Your First Protocol</span>
              <span className="text-ivory/30">✦</span>
              <span>Dermatologist Tested · Fragrance-Free Lab Formulas</span>
              <span className="text-ivory/30">✦</span>
            </div>
          ))}
        </div>
      </div>

      {/* Futuristic Frosted Obsidian Header */}
      <header
        className={cn(
          "sticky top-0 z-40 w-full border-b transition-all duration-300",
          scrolled
            ? "border-ivory/15 bg-[#0c0608]/90 shadow-[0_12px_40px_rgba(0,0,0,0.45)] backdrop-blur-2xl"
            : "border-ivory/10 bg-[#0a0507]/75 backdrop-blur-xl"
        )}
      >
        <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:h-[72px] lg:px-8">
          {/* Mobile menu trigger */}
          <div className="flex items-center lg:hidden">
            <button
              type="button"
              onClick={() => setMobileOpen(true)}
              aria-label="Open navigation menu"
              className="p-1 text-ivory transition hover:text-white"
            >
              <Menu className="h-5 w-5" strokeWidth={1.6} />
            </button>
          </div>

          {/* Left Desktop Navigation */}
          <nav
            aria-label="Primary navigation"
            className="hidden items-center gap-6 lg:flex"
          >
            {NAV_LINKS.map((link) => {
              const active = link.href === "/shop" ? pathname === "/shop" : false;
              const isScan = link.label === "AI Scan";
              return (
                <Link
                  key={link.label}
                  href={link.href}
                  className={cn(
                    "relative inline-flex items-center gap-1.5 text-[11px] font-medium uppercase tracking-[0.2em] transition",
                    isScan
                      ? "rounded-full border border-ivory/25 bg-maroon/70 px-3 py-1.5 text-ivory hover:bg-maroon-soft"
                      : active
                        ? "text-white"
                        : "text-ivory/75 hover:text-white"
                  )}
                >
                  {isScan && <ScanFace className="h-3.5 w-3.5" />}
                  {link.label}
                </Link>
              );
            })}
          </nav>

          {/* Centered Brand Logo */}
          <Link
            href="/"
            aria-label="LOWKEY Home"
            className="absolute left-1/2 -translate-x-1/2 transition-opacity hover:opacity-85"
          >
            <BrandLogo variant="ivory" priority className="h-7 sm:h-8 lg:h-9" />
          </Link>

          {/* Right Utility Actions */}
          <div className="flex items-center gap-1.5 sm:gap-2.5">
            <button
              type="button"
              onClick={() => (isSearchOpen ? closeSearch() : openSearch())}
              aria-label="Search catalog"
              className="flex h-9 w-9 items-center justify-center rounded-full text-ivory/80 transition hover:bg-white/10 hover:text-white"
            >
              {isSearchOpen ? (
                <X className="h-[18px] w-[18px]" strokeWidth={1.6} />
              ) : (
                <Search className="h-[18px] w-[18px]" strokeWidth={1.6} />
              )}
            </button>

            <Link
              href="/wishlist"
              aria-label={`Saved items (${wishlist.length})`}
              className="relative hidden h-9 w-9 items-center justify-center rounded-full text-ivory/80 transition hover:bg-white/10 hover:text-white sm:flex"
            >
              <Heart className="h-[18px] w-[18px]" strokeWidth={1.6} />
              {wishlist.length > 0 && (
                <span className="absolute right-0.5 top-0.5 flex h-4 min-w-[16px] items-center justify-center rounded-full bg-maroon-glow px-1 text-[9px] font-semibold text-white">
                  {wishlist.length}
                </span>
              )}
            </Link>

            {user ? (
              <Link
                href="/account"
                aria-label={`Account (${user.name})`}
                className="flex h-9 items-center gap-2 rounded-full border border-ivory/25 bg-white/10 px-2.5 text-ivory transition hover:bg-ivory hover:text-maroon"
              >
                <span className="flex h-5 w-5 items-center justify-center rounded-full bg-maroon-soft text-[10px] font-semibold text-ivory">
                  {user.name.charAt(0).toUpperCase()}
                </span>
                <span className="hidden text-[10px] font-medium uppercase tracking-[0.16em] sm:inline">
                  {user.name.split(" ")[0]}
                </span>
              </Link>
            ) : (
              <Link
                href="/login"
                aria-label="Sign in"
                className="flex h-9 items-center gap-1.5 rounded-full border border-ivory/20 px-3 text-ivory/90 transition hover:border-ivory hover:bg-ivory hover:text-maroon"
              >
                <User className="h-3.5 w-3.5" strokeWidth={1.8} />
                <span className="hidden text-[10px] font-medium uppercase tracking-[0.18em] sm:inline">
                  Login
                </span>
              </Link>
            )}

            <button
              type="button"
              onClick={openCart}
              aria-label={`Open shopping bag (${cartCount} items)`}
              className="relative flex h-9 items-center gap-1.5 rounded-full bg-ivory px-3 text-maroon shadow-md transition hover:bg-white"
            >
              <ShoppingBag className="h-4 w-4" strokeWidth={1.8} />
              <span className="text-[11px] font-semibold tabular-nums">
                {cartCount}
              </span>
            </button>
          </div>
        </div>

        {/* Expandable Frosted Search Bar */}
        {isSearchOpen && (
          <div className="border-t border-ivory/15 bg-[#12080b]/95 backdrop-blur-2xl">
            <form
              onSubmit={handleSearchSubmit}
              className="mx-auto flex max-w-3xl items-center gap-3 px-4 py-4 sm:px-6"
            >
              <Search className="h-4 w-4 shrink-0 text-ivory/60" />
              <input
                type="search"
                autoFocus
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search Vitamin C serum, gentle facewash, SPF 50, ceramides..."
                className="w-full bg-transparent text-sm text-ivory placeholder:text-ivory/45 focus:outline-none"
              />
              <button
                type="submit"
                className="shrink-0 rounded-full bg-ivory px-5 py-2 text-[11px] font-medium uppercase tracking-[0.18em] text-maroon transition hover:bg-white"
              >
                Search
              </button>
            </form>
          </div>
        )}
      </header>

      {/* Mobile Navigation Drawer */}
      {mobileOpen && (
        <div className="fixed inset-0 z-50 lg:hidden" role="dialog" aria-modal="true">
          <button
            type="button"
            aria-label="Close mobile menu backdrop"
            onClick={() => setMobileOpen(false)}
            className="fixed inset-0 bg-black/75 backdrop-blur-sm"
          />
          <aside className="relative z-10 flex h-full w-80 max-w-[85vw] flex-col bg-gradient-to-b from-maroon via-maroon-deep to-ink text-ivory shadow-2xl">
            <div className="flex items-center justify-between border-b border-ivory/15 px-6 py-5">
              <BrandLogo variant="ivory" className="h-7" />
              <button
                type="button"
                onClick={() => setMobileOpen(false)}
                aria-label="Close menu"
                className="p-1 text-ivory/80 hover:text-ivory"
              >
                <X className="h-5 w-5" />
              </button>
            </div>
            <nav className="flex flex-1 flex-col divide-y divide-ivory/10 px-6 py-4">
              <Link href="/" className="py-4 font-serif text-2xl tracking-wide text-ivory">
                Home
              </Link>
              {NAV_LINKS.map((link) => (
                <Link
                  key={link.label}
                  href={link.href}
                  className="py-4 font-serif text-2xl tracking-wide text-ivory/90 transition hover:text-ivory"
                >
                  {link.label}
                </Link>
              ))}
              <Link
                href="/wishlist"
                className="py-4 font-serif text-2xl tracking-wide text-ivory/90 transition hover:text-ivory"
              >
                Saved ({wishlist.length})
              </Link>
              {user ? (
                <>
                  <Link
                    href="/account"
                    className="py-4 font-serif text-2xl tracking-wide text-ivory"
                  >
                    Account ({user.name.split(" ")[0]})
                  </Link>
                  <button
                    type="button"
                    onClick={() => {
                      logout();
                      setMobileOpen(false);
                    }}
                    className="flex items-center gap-2 py-4 text-left text-xs uppercase tracking-[0.2em] text-ivory/75 hover:text-ivory"
                  >
                    <LogOut className="h-4 w-4" />
                    Sign Out
                  </button>
                </>
              ) : (
                <Link
                  href="/login"
                  className="py-4 font-serif text-2xl tracking-wide text-ivory"
                >
                  Login / Register
                </Link>
              )}
            </nav>
          </aside>
        </div>
      )}
    </>
  );
}
