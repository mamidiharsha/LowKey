# LOWKEY — HealthCare & Beauty E-Commerce Storefront

A Next.js App Router e-commerce storefront for **LOWKEY**, a clinical HealthCare & Beauty brand offering dermatologist-tested facewashes, Vitamin C serums, ceramide barrier creams, mineral SPF, and daily wellness essentials. Styled in the brand's oxblood maroon (`#480612`), warm ivory (`#FBEBD6`), and obsidian black (`#0E0B0C`) palette sampled directly from the provided logo.

## Tech Stack

- **Framework:** Next.js 16 (App Router, TypeScript)
- **Styling:** Tailwind CSS v4 with centralized theme tokens in `src/app/globals.css`
- **Typography:** Cormorant Garamond (display serif) + Inter (body/UI sans) via `next/font/google`
- **Icons:** Lucide React
- **State:** React Context (`StoreContext`) persisted in `localStorage` for shopping bag and wishlist

## Getting Started

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

### Scripts

- `npm run dev` — Start the development server
- `npm run build` — Build for production
- `npm run start` — Serve the production build
- `npm run typecheck` — TypeScript check (`tsc --noEmit`)

## Project Structure

```text
src/
├── app/
│   ├── layout.tsx              # Fonts, StoreProvider, Navbar, CartDrawer, Footer, Toast
│   ├── globals.css             # Tailwind v4 @theme brand palette & animations
│   ├── page.tsx                # Split editorial hero, categories, bestsellers, routine split
│   ├── shop/page.tsx           # Full catalog with search, category/concern filters & sorting
│   ├── product/[slug]/page.tsx # Statically generated formula detail page
│   ├── wishlist/page.tsx       # Saved routine shortlist
│   ├── checkout/page.tsx       # Auth-gated checkout with validation, promo codes & order log
│   ├── login/page.tsx          # Split-screen Sign In / Register member page
│   ├── account/page.tsx        # Member profile, skin type & order history
│   ├── not-found.tsx           # Custom 404 screen
│   └── icon.png                # Brand emblem favicon
├── components/                 # Modular UI components (Navbar, Footer, CartDrawer, etc.)
├── context/StoreContext.tsx    # Cart, wishlist, drawer & toast state + localStorage sync
├── data/products.ts            # Single source of truth for all 12 products, categories & promos
└── lib/format.ts               # INR currency formatter, free shipping threshold & class helper
```

## Quick Customization Guide

Common live-evaluation modifications are intentionally isolated:

- **Add or edit a product:** Update `PRODUCTS` in `src/data/products.ts`.
- **Add or edit a promo code:** Update `PROMO_CODES` in `src/data/products.ts` (demo codes: `LOWKEY10`, `GLOW15`).
- **Change free-shipping threshold or currency:** Edit `src/lib/format.ts` (currently `₹1,499`).
- **Adjust brand colors:** Edit `@theme inline` tokens in `src/app/globals.css`.
- **Modify cart drawer or quick-add behavior:** Edit `src/components/CartDrawer.tsx` or `src/context/StoreContext.tsx`.
- **Demo member login:** `maya@lowkeyskin.in` / `lowkey123` (or create a new account directly on `/login`).
- **Adjust skincare animations:** Edit keyframes in `src/app/globals.css` or motion modules in `src/components/SkincareMotion.tsx`.

## Brand Assets

The provided `LOWKEY` logo JPEG was processed into transparent PNG variants in `public/images/` (`logo-maroon.png`, `logo-ivory.png`, `logo-white.png`, `logo-black.png`) plus a square emblem (`brand-icon.png`) for crisp rendering on both light and dark surfaces.

## Limitations & Next Steps

- Checkout, newsletter signup, and inventory counts are client-side simulations with no backend or payment processor wired up.
- For production, connect `PRODUCTS` to a CMS/database, add server-side payment sessions (Razorpay/Stripe), enable user authentication for synced wishlists, and wire transactional email receipts.
