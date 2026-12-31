export type CategoryId = "all" | "cleansers" | "serums" | "moisturizers" | "rituals";

export interface CategoryMeta {
  id: CategoryId;
  label: string;
  description: string;
  image: string;
}

export interface ProductVariant {
  name: string;
  hex: string;
}

export interface Product {
  id: string;
  slug: string;
  name: string;
  subtitle: string;
  category: Exclude<CategoryId, "all">;
  price: number;
  compareAtPrice?: number;
  image: string;
  gallery: string[];
  colors: ProductVariant[]; // Finish, scent, or formula focus
  sizes: string[]; // Volume / count
  skinType: string;
  keyActives: string[];
  routineStep: string;
  badge?: "New" | "Bestseller" | "Limited" | "Dermatologist Tested";
  isFeatured?: boolean;
  isNewArrival?: boolean;
  inStock: boolean;
  stockCount: number;
  fabric: string; // Full formula highlights (kept key name clean or renamed? Using clean formula field!)
  origin: string;
  fit: string; // How to use
  care: string; // Storage & safety
  description: string;
  details: string[];
}

export const CATEGORIES: CategoryMeta[] = [
  {
    id: "cleansers",
    label: "Cleansers",
    description: "pH-balanced gel facewashes and purifying clay formulas.",
    image: "/images/sku-facewash.jpg",
  },
  {
    id: "serums",
    label: "Serums",
    description: "Clinical-strength Vitamin C, Niacinamide, and Hydration drops.",
    image: "/images/sku-vitc-serum.jpg",
  },
  {
    id: "moisturizers",
    label: "Moisturizers",
    description: "Barrier-restoring ceramide creams, night balms, and mineral SPF.",
    image: "/images/sku-cream.jpg",
  },
  {
    id: "rituals",
    label: "Body & Wellness",
    description: "Lip peptides, scalp tonics, botanical body care, and daily supplements.",
    image: "/images/sku-wellness.jpg",
  },
];

export const PROMO_CODES: Record<string, { discountPercent: number; label: string }> = {
  LOWKEY10: { discountPercent: 10, label: "10% off your routine" },
  GLOW15: { discountPercent: 15, label: "15% welcome privilege" },
};

export const PRODUCTS: Product[] = [
  {
    id: "lk-001",
    slug: "vitamin-c-radiance-serum",
    name: "15% Vitamin C Radiance Serum",
    subtitle: "L-Ascorbic Acid + Ferulic · Brightening",
    category: "serums",
    price: 1290,
    compareAtPrice: 1550,
    image: "/images/sku-vitc-serum.jpg",
    gallery: ["/images/sku-vitc-serum.jpg", "/images/editorial-ritual.jpg"],
    colors: [
      { name: "15% Active Glow", hex: "#B55D1E" },
      { name: "10% Sensitive Gentle", hex: "#E5C185" },
    ],
    sizes: ["30 ml", "50 ml"],
    skinType: "All Skin Types",
    keyActives: ["15% Ethyl Ascorbic Acid", "0.5% Ferulic Acid", "Vitamin E"],
    routineStep: "Step 02 · AM Treat",
    badge: "Bestseller",
    isFeatured: true,
    isNewArrival: true,
    inStock: true,
    stockCount: 18,
    fabric: "Water-light antioxidant serum · Fragrance-free · pH 3.6",
    origin: "Formulated in Bengaluru · Dermatologist Tested",
    fit: "Apply 3–4 drops onto clean, dry skin every morning before moisturizer and SPF.",
    care: "Store upright in a cool, dark place. Tighten dropper cap after each use.",
    description:
      "A stabilized, non-sticky Vitamin C serum engineered to visibly brighten dullness, soften post-blemish marks, and shield skin from daily urban oxidative stress without irritation.",
    details: [
      "Visibly improves luminosity and uneven tone within 2–4 weeks",
      "Stabilized with Ferulic Acid & Vitamin E for prolonged potency",
      "Zero added fragrance, silicones, essential oils, or parabens",
      "UV-protective amber glass dropper bottle preserves active integrity",
    ],
  },
  {
    id: "lk-002",
    slug: "velvet-gel-facewash",
    name: "Velvet Gel Daily Facewash",
    subtitle: "Amino Acids + Ceramides · Gentle Cleanse",
    category: "cleansers",
    price: 690,
    image: "/images/sku-facewash.jpg",
    gallery: ["/images/sku-facewash.jpg", "/images/sku-cleanser-duo.jpg"],
    colors: [
      { name: "Fragrance-Free", hex: "#F3E8D8" },
      { name: "Cooling Tea Tree", hex: "#480612" },
    ],
    sizes: ["100 ml", "200 ml"],
    skinType: "Normal, Dry & Sensitive",
    keyActives: ["Oat Amino Acids", "Ceramide NP", "Panthenol (B5)"],
    routineStep: "Step 01 · AM & PM Cleanse",
    badge: "Bestseller",
    isFeatured: true,
    inStock: true,
    stockCount: 34,
    fabric: "Sulfate-free low-foam gel cleanser · Skin-balanced pH 5.5",
    origin: "Formulated in Bengaluru · Non-Comedogenic",
    fit: "Massage 1–2 pumps onto damp skin for 45 seconds. Rinse thoroughly with lukewarm water.",
    care: "Keep away from direct shower spray. For external use only.",
    description:
      "Lifts sunscreen, excess oil, and city buildup in one rinse without leaving that tight, stripped feeling. Powered by coconut-derived amino acids and barrier-cushioning panthenol.",
    details: [
      "100% SLS/SLES sulfate-free and soap-free surfactant system",
      "Respects the natural acid mantle at pH 5.5",
      "Ophthalmologist-tested around the delicate eye area",
      "Recyclable matte pump bottle with twist-lock collar",
    ],
  },
  {
    id: "lk-003",
    slug: "ceramide-barrier-cream",
    name: "Ceramide Cloud Barrier Cream",
    subtitle: "5-Ceramide Complex + Squalane · Deep Moisture",
    category: "moisturizers",
    price: 990,
    compareAtPrice: 1190,
    image: "/images/sku-cream.jpg",
    gallery: ["/images/sku-cream.jpg", "/images/sku-night-balm.jpg"],
    colors: [
      { name: "Rich Whipped", hex: "#F5EFE6" },
      { name: "Gel-Cream Light", hex: "#FFFFFF" },
    ],
    sizes: ["50 ml", "100 ml"],
    skinType: "Dry, Combination & Barrier-Stressed",
    keyActives: ["5-Ceramide Complex", "Plant Squalane", "Niacinamide 2%"],
    routineStep: "Step 03 · AM & PM Moisturize",
    badge: "Bestseller",
    isFeatured: true,
    isNewArrival: true,
    inStock: true,
    stockCount: 22,
    fabric: "Biomimetic lamellar cream · Non-greasy satin finish",
    origin: "Formulated in Mumbai · Vegan & Cruelty-Free",
    fit: "Smooth a pearl-sized amount over damp face and neck morning and night.",
    care: "Store below 30°C with lid sealed tightly.",
    description:
      "A cushiony yet breathable daily moisturizer that mimics the skin's natural lipid ratio to calm redness, seal in hydration for 72 hours, and sit smoothly beneath makeup or SPF.",
    details: [
      "Clinically balanced 3:1:1 ceramide, cholesterol, and fatty acid matrix",
      "Soothes post-retinoid flaking and wind/AC dryness overnight",
      "Non-comedogenic formula won't clog congested pores",
      "Refillable heavy-wall cosmetic jar",
    ],
  },
  {
    id: "lk-004",
    slug: "invisible-mineral-spf-50",
    name: "Invisible Mineral SPF 50 Fluid",
    subtitle: "PA++++ · Broad Spectrum · Zero White Cast",
    category: "moisturizers",
    price: 890,
    image: "/images/sku-spf.jpg",
    gallery: ["/images/sku-spf.jpg", "/images/sku-cleanser-duo.jpg"],
    colors: [
      { name: "Sheer Translucent", hex: "#FAF5EE" },
      { name: "Warm Tint", hex: "#C89B7B" },
    ],
    sizes: ["50 ml", "100 ml"],
    skinType: "All Skin Tones & Sensitive Skin",
    keyActives: ["Non-Nano Zinc Oxide", "Ectoin", "Centella Asiatica"],
    routineStep: "Step 04 · AM Protect",
    badge: "New",
    isFeatured: true,
    isNewArrival: true,
    inStock: true,
    stockCount: 29,
    fabric: "Weightless milk fluid · Natural velvet matte finish",
    origin: "In-vivo Tested in India · Reef-Safe",
    fit: "Apply two finger-lengths evenly over face, ears, and neck 15 minutes before sun exposure. Reapply every 3 hours outdoors.",
    care: "Shake well before use. Keep cap tightly closed.",
    description:
      "Daily UV protection designed specifically for Indian humidity and deeper skin tones. Glides on like a hydrating emulsion, leaves zero chalky residue, and never stings the eyes.",
    details: [
      "Broad-spectrum UVA/UVB SPF 50 PA++++ certified protection",
      "Enriched with Ectoin to defend against blue light and pollution",
      "Sweat-resistant for up to 80 minutes without pilling",
      "Travel-friendly squeeze tube with precision nozzle",
    ],
  },
  {
    id: "lk-005",
    slug: "niacinamide-clarify-serum",
    name: "10% Niacinamide Clarity Serum",
    subtitle: "Zinc PCA + Green Tea · Pore Refining",
    category: "serums",
    price: 840,
    image: "/images/sku-niacinamide.jpg",
    gallery: ["/images/sku-niacinamide.jpg", "/images/editorial-ritual.jpg"],
    colors: [
      { name: "10% Clarifying", hex: "#0E0B0C" },
      { name: "5% Balanced", hex: "#D6CEC2" },
    ],
    sizes: ["30 ml", "50 ml"],
    skinType: "Oily, Combination & Blemish-Prone",
    keyActives: ["10% Niacinamide (B3)", "1% Zinc PCA", "EGCG Green Tea"],
    routineStep: "Step 02 · AM & PM Treat",
    badge: "Bestseller",
    inStock: true,
    stockCount: 26,
    fabric: "Ultra-fluid aqueous serum · Fast-absorbing matte feel",
    origin: "Formulated in Bengaluru · Dermatologist Tested",
    fit: "Press 2–3 drops into skin after cleansing, focusing on the T-zone and enlarged pores.",
    care: "Avoid combining in the same step with high-strength exfoliating acids if sensitive.",
    description:
      "Balances excess shine, refines the appearance of congested pores, and calms active redness without drying out surrounding skin.",
    details: [
      "Pharmaceutical-grade niacinamide low in residual nicotinic acid",
      "1% Zinc PCA regulates sebum production throughout the day",
      "Layers seamlessly under Vitamin C, moisturizer, and SPF",
    ],
  },
  {
    id: "lk-006",
    slug: "charcoal-bha-clay-cleanser",
    name: "Charcoal & BHA Purifying Facewash",
    subtitle: "1.5% Salicylic Acid · Deep Pore Cleanse",
    category: "cleansers",
    price: 750,
    image: "/images/sku-clay-wash.jpg",
    gallery: ["/images/sku-clay-wash.jpg", "/images/sku-facewash.jpg"],
    colors: [
      { name: "Obsidian Charcoal", hex: "#0E0B0C" },
      { name: "Oxblood Red Clay", hex: "#480612" },
    ],
    sizes: ["100 ml", "150 ml"],
    skinType: "Oily & Acne-Prone",
    keyActives: ["1.5% Salicylic Acid (BHA)", "Kaolin Clay", "Allantoin"],
    routineStep: "Step 01 · PM Deep Cleanse",
    badge: "New",
    isNewArrival: true,
    inStock: true,
    stockCount: 15,
    fabric: "Whipped mineral clay-to-foam cleanser · pH 5.2",
    origin: "Formulated in Mumbai · Non-Comedogenic",
    fit: "Lather a small coin-sized amount onto wet skin once daily in the evening. Leave on for 30 seconds before rinsing for extra decongesting benefit.",
    care: "Follow with moisturizer and daily sunscreen.",
    description:
      "A gentle decongesting treatment wash that dissolves trapped sebum, blackheads, and daily grime while soothing skin with allantoin.",
    details: [
      "Encapsulated salicylic acid minimizes over-drying",
      "Double-acts as a 2-minute express purifying mask",
      "No plastic microbeads or harsh physical scrubs",
    ],
  },
  {
    id: "lk-007",
    slug: "hyaluronic-hydration-drops",
    name: "Multi-Weight Hyaluronic Drops",
    subtitle: "5D Hyaluronic + Polyglutamic · Plumping",
    category: "serums",
    price: 920,
    image: "/images/sku-hyaluronic.jpg",
    gallery: ["/images/sku-hyaluronic.jpg", "/images/sku-vitc-serum.jpg"],
    colors: [
      { name: "Pure Aqua", hex: "#F8F6F2" },
      { name: "Dewy Peptide", hex: "#480612" },
    ],
    sizes: ["30 ml", "50 ml"],
    skinType: "Dehydrated & All Skin Types",
    keyActives: ["5-Weight Hyaluronic Acid", "Polyglutamic Acid", "Vitamin B5"],
    routineStep: "Step 02 · AM & PM Hydrate",
    isNewArrival: true,
    inStock: true,
    stockCount: 31,
    fabric: "Silky bounce serum · Instant cooling slip",
    origin: "Formulated in Bengaluru · Fragrance-Free",
    fit: "Pat 3 drops onto slightly damp skin immediately after cleansing, then seal with moisturizer.",
    care: "Store away from direct sunlight.",
    description:
      "Five molecular weights of hyaluronic acid pull moisture deep across surface and lower epidermis layers for visibly plumper, calmer, glass-smooth skin.",
    details: [
      "Polyglutamic acid locks in 4× more hydration than HA alone",
      "Zero tackiness — absorbs cleanly in under 20 seconds",
      "Safe to pair with retinoids, AHAs, BHAs, and Vitamin C",
    ],
  },
  {
    id: "lk-008",
    slug: "overnight-peptide-repair-balm",
    name: "Overnight Peptide Repair Cream",
    subtitle: "Copper Peptides + Shea Butter · Restore",
    category: "moisturizers",
    price: 1450,
    image: "/images/sku-night-balm.jpg",
    gallery: ["/images/sku-night-balm.jpg", "/images/sku-cream.jpg"],
    colors: [
      { name: "Unscented Balm", hex: "#F3E8D8" },
      { name: "Botanical Night", hex: "#480612" },
    ],
    sizes: ["50 ml"],
    skinType: "Dry, Mature & Compromised Barrier",
    keyActives: ["Copper Tripeptide-1", "Bio-Retinol (Bakuchiol)", "Shea Esters"],
    routineStep: "Step 03 · PM Repair",
    badge: "Limited",
    inStock: true,
    stockCount: 7,
    fabric: "Velvet cocooning night balm · Non-suffocating",
    origin: "Small-Batch Formulated in Bengaluru",
    fit: "Press gently over face and neck as the final step of your evening routine.",
    care: "Do not layer directly over strong L-Ascorbic Acid in the same step.",
    description:
      "Our richest evening treatment melts on contact to replenish depleted lipids while supporting firmer, rested skin texture by morning.",
    details: [
      "Bakuchiol offers gentle smoothing without traditional retinol irritation",
      "Zero synthetic fragrance, mineral oil, or drying alcohols",
      "Packaged in UV-protective matte ceramic jar",
    ],
  },
  {
    id: "lk-009",
    slug: "oxblood-fig-body-wash",
    name: "Botanical Velvet Body Cleanser",
    subtitle: "Black Fig + Niacinamide · Soft Cleanse",
    category: "rituals",
    price: 790,
    image: "/images/sku-body-wash.jpg",
    gallery: ["/images/sku-body-wash.jpg", "/images/sku-facewash.jpg"],
    colors: [
      { name: "Black Fig & Cedar", hex: "#480612" },
      { name: "Unscented Pure", hex: "#F3E8D8" },
    ],
    sizes: ["250 ml", "500 ml"],
    skinType: "All Skin Types",
    keyActives: ["Niacinamide 2%", "Glycerin", "Cold-Pressed Fig Seed"],
    routineStep: "Daily Shower Ritual",
    inStock: true,
    stockCount: 28,
    fabric: "Conditioning gel wash · Low-residue lather",
    origin: "Formulated in Mumbai · Sulfate-Free",
    fit: "Massage across damp skin with hands or a soft loofah and rinse cleanly.",
    care: "Keep bottle upright in a dry corner when possible.",
    description:
      "Skincare-grade body cleansing scented subtly with crushed black fig, warm amber, and quiet cedarwood — turning daily showers into a restorative five-minute reset.",
    details: [
      "Niacinamide & glycerin keep skin supple post-shower",
      "Zero harsh sulfates or synthetic dyes",
      "Refillable apothecary-style pump dispenser",
    ],
  },
  {
    id: "lk-010",
    slug: "peptide-silk-lip-treatment",
    name: "Peptide Silk Lip Treatment",
    subtitle: "Tripeptides + Cupuaçu Butter · Glossy Balm",
    category: "rituals",
    price: 540,
    image: "/images/sku-lip-balm.jpg",
    gallery: ["/images/sku-lip-balm.jpg", "/images/sku-wellness.jpg"],
    colors: [
      { name: "Oxblood Berry Tint", hex: "#480612" },
      { name: "Sheer Ivory Clear", hex: "#FBEBD6" },
      { name: "Cocoa Espresso", hex: "#2A1815" },
    ],
    sizes: ["12 ml"],
    skinType: "Dry & Chapped Lips",
    keyActives: ["Palmitoyl Tripeptide-1", "Cupuaçu Butter", "Vitamin E"],
    routineStep: "Anytime Hydration",
    badge: "New",
    isNewArrival: true,
    inStock: true,
    stockCount: 41,
    fabric: "Rich cushion balm · High-shine non-sticky finish",
    origin: "Formulated in Bengaluru · Dermatologist Tested",
    fit: "Swipe generously during the day for sheer polish or layer thickly as an overnight lip mask.",
    care: "Keep away from extreme heat.",
    description:
      "Softens flakes immediately while peptides visibly smooth fine vertical lip lines over time. Available in our signature sheer oxblood berry tint and pure clear.",
    details: [
      "Vegan plant-butter alternative to lanolin and petroleum",
      "Cushiony angled applicator for effortless mess-free glide",
      "Pocket-sized weighted matte tube",
    ],
  },
  {
    id: "lk-011",
    slug: "botanical-cleanser-duo",
    name: "Essential Cleanse & Hydrate Duo",
    subtitle: "Facewash + SPF Travel Set · Curated Kit",
    category: "cleansers",
    price: 1390,
    compareAtPrice: 1580,
    image: "/images/sku-cleanser-duo.jpg",
    gallery: ["/images/sku-cleanser-duo.jpg", "/images/sku-spf.jpg"],
    colors: [
      { name: "Daily Sensitive Set", hex: "#F5EFE6" },
      { name: "Clarifying Set", hex: "#0E0B0C" },
    ],
    sizes: ["2 × 100 ml"],
    skinType: "All Skin Types",
    keyActives: ["Amino Acids", "Ceramide NP", "Non-Nano Zinc"],
    routineStep: "Complete AM Starter Set",
    badge: "Limited",
    inStock: true,
    stockCount: 12,
    fabric: "Two full-size staples · Signature gift sleeve",
    origin: "Curated in Bengaluru",
    fit: "Cleanse first with the Velvet Gel Facewash, then protect with Mineral SPF 50 every morning.",
    care: "See individual bottles for storage instructions.",
    description:
      "Our two foundational morning essentials paired at a quiet bundle saving — ideal for minimalists starting a disciplined skincare routine or packing carry-on ready.",
    details: [
      "Includes Velvet Gel Facewash (100 ml) & Mineral SPF 50 (100 ml)",
      "Saves ₹190 versus purchasing separately",
      "Presented in signature LOWKEY oxblood gift box",
    ],
  },
  {
    id: "lk-012",
    slug: "daily-glow-vitamins",
    name: "Daily Radiance Vitamin Complex",
    subtitle: "Vitamin C + Biotin + Zinc · 60 Capsules",
    category: "rituals",
    price: 1190,
    image: "/images/sku-wellness.jpg",
    gallery: ["/images/sku-wellness.jpg", "/images/editorial-ritual.jpg"],
    colors: [
      { name: "60-Day Supply", hex: "#480612" },
      { name: "30-Day Starter", hex: "#D6CEC2" },
    ],
    sizes: ["60 Capsules", "30 Capsules"],
    skinType: "Skin, Hair & Immunity Support",
    keyActives: ["Natural Vitamin C 500mg", "Biotin 30mcg", "Zinc + Selenium"],
    routineStep: "Daily AM Wellness",
    badge: "Dermatologist Tested",
    inStock: true,
    stockCount: 19,
    fabric: "Plant-based delayed-release vegan capsules · Zero sugar",
    origin: "FSSAI Certified · Third-Party Lab Tested",
    fit: "Take 1–2 capsules daily with breakfast and a full glass of water.",
    care: "Store in a cool, dry place below 25°C. Keep out of reach of children. Dietary supplement, not intended to diagnose or cure disease.",
    description:
      "Beauty starts upstream. A clean, filler-free daily supplement combining plant-derived Vitamin C, biotin, and bioavailable zinc to support collagen synthesis, stronger nails, and everyday immunity.",
    details: [
      "Zero added sugar, artificial colors, gluten, or gelatin",
      "Third-party purity & heavy-metal batch tested",
      "Amber UV-shielded glass apothecary bottle",
    ],
  },
];

export function getProductBySlug(slug: string): Product | undefined {
  return PRODUCTS.find((p) => p.slug === slug);
}

export function getProductsByCategory(category: CategoryId): Product[] {
  if (category === "all") return PRODUCTS;
  return PRODUCTS.filter((p) => p.category === category);
}
