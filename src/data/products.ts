/**
 * Product catalog — placeholder products. Replace with your own.
 * 商品目录（占位数据）。价格单位为「美分」，例如 3400 = $34.00。
 * 图片放在 public/images/products/ 下，路径写成 "/images/products/xxx.jpg"。
 *
 * Prices here are the single source of truth: the checkout APIs re-read
 * them on the server, so a customer can't tamper with prices in the browser.
 */

export type Category = {
  slug: string;
  name: string;
  description: string;
};

export type Variant = {
  id: string;
  name: string;
  /** Optional per-variant price override (cents) */
  price?: number;
  inStock?: boolean;
};

export type Product = {
  id: string;
  slug: string;
  name: string;
  category: Category["slug"];
  /** Price in cents */
  price: number;
  /** Original price in cents, shown struck-through when on sale */
  compareAtPrice?: number;
  shortDescription: string;
  description: string;
  features: string[];
  images: string[];
  variants?: Variant[];
  badge?: string;
  rating?: { average: number; count: number };
  featured?: boolean;
};

export const categories: Category[] = [
  {
    slug: "home",
    name: "Home",
    description: "Calm, natural pieces that make every room feel considered.",
  },
  {
    slug: "kitchen",
    name: "Kitchen",
    description: "Hard-working tools for people who love to cook and host.",
  },
  {
    slug: "carry",
    name: "Carry",
    description: "Everyday carry built to last — and look better with age.",
  },
];

export const products: Product[] = [
  {
    id: "hp-001",
    slug: "linen-throw-blanket",
    name: "Stonewashed Linen Throw",
    category: "home",
    price: 8900,
    compareAtPrice: 11900,
    shortDescription: "Breathable European flax, softened by a long stonewash.",
    description:
      "Our throw is woven from 100% European flax linen and stonewashed for a lived-in softness from day one. Light enough for summer evenings, cozy enough for layering in winter — and it only gets softer with every wash.",
    features: [
      "100% European flax linen",
      '51" × 67" (130 × 170 cm)',
      "Machine washable, tumble dry low",
      "OEKO-TEX® certified dyes",
    ],
    images: ["/images/products/linen-throw-blanket-1.svg", "/images/products/linen-throw-blanket-2.svg"],
    variants: [
      { id: "oat", name: "Oat" },
      { id: "sage", name: "Sage" },
      { id: "charcoal", name: "Charcoal" },
    ],
    badge: "Best Seller",
    rating: { average: 4.8, count: 312 },
    featured: true,
  },
  {
    id: "hp-002",
    slug: "ceramic-pour-over-set",
    name: "Ceramic Pour-Over Set",
    category: "kitchen",
    price: 5400,
    shortDescription: "Hand-glazed dripper and carafe for a slower morning.",
    description:
      "A hand-glazed stoneware dripper paired with a heat-resistant glass carafe. The spiral ribs inside the dripper keep the filter from sticking, for an even extraction and a cleaner cup.",
    features: [
      "Hand-glazed stoneware dripper",
      "20 oz borosilicate glass carafe",
      "Fits standard #2 cone filters",
      "Dishwasher safe",
    ],
    images: ["/images/products/ceramic-pour-over-set-1.svg", "/images/products/ceramic-pour-over-set-2.svg"],
    variants: [
      { id: "speckled-white", name: "Speckled White" },
      { id: "matte-black", name: "Matte Black" },
    ],
    rating: { average: 4.9, count: 188 },
    featured: true,
  },
  {
    id: "hp-003",
    slug: "full-grain-leather-wallet",
    name: "Full-Grain Leather Card Wallet",
    category: "carry",
    price: 4500,
    shortDescription: "Slim, hand-stitched, and built to develop a rich patina.",
    description:
      "Cut from vegetable-tanned full-grain leather and hand-stitched with waxed thread. Holds 4–8 cards plus folded bills in a profile slim enough for your front pocket.",
    features: [
      "Vegetable-tanned full-grain leather",
      "Holds 4–8 cards + cash",
      "RFID-blocking liner",
      '4.1" × 3" (10.4 × 7.6 cm)',
    ],
    images: ["/images/products/full-grain-leather-wallet-1.svg", "/images/products/full-grain-leather-wallet-2.svg"],
    variants: [
      { id: "tan", name: "Tan" },
      { id: "brown", name: "Brown" },
      { id: "black", name: "Black" },
    ],
    badge: "New",
    rating: { average: 4.7, count: 96 },
    featured: true,
  },
  {
    id: "hp-004",
    slug: "soy-candle-cedar",
    name: "Cedar & Sea Salt Candle",
    category: "home",
    price: 3200,
    shortDescription: "Hand-poured soy wax with a 50-hour clean burn.",
    description:
      "Hand-poured in small batches with a natural soy wax blend and a cotton wick. Notes of Atlantic cedar, sea salt and a hint of bergamot — like an open window on the coast.",
    features: [
      "Natural soy wax blend",
      "50+ hour burn time",
      "Lead-free cotton wick",
      "Reusable amber glass vessel",
    ],
    images: ["/images/products/soy-candle-cedar-1.svg", "/images/products/soy-candle-cedar-2.svg"],
    rating: { average: 4.8, count: 421 },
    featured: true,
  },
  {
    id: "hp-005",
    slug: "acacia-serving-board",
    name: "Acacia Serving Board",
    category: "kitchen",
    price: 3800,
    shortDescription: "One solid piece of acacia, finished with food-safe oil.",
    description:
      "Carved from a single piece of sustainably harvested acacia wood and finished with food-safe mineral oil. Generous enough for a full cheese spread, handsome enough to leave on the counter.",
    features: [
      "Solid acacia wood",
      '18" × 8" (46 × 20 cm)',
      "Food-safe mineral oil finish",
      "Hand wash only",
    ],
    images: ["/images/products/acacia-serving-board-1.svg", "/images/products/acacia-serving-board-2.svg"],
    variants: [
      { id: "medium", name: 'Medium (18")' },
      { id: "large", name: 'Large (24")', price: 5200 },
    ],
    rating: { average: 4.6, count: 74 },
  },
  {
    id: "hp-006",
    slug: "waxed-canvas-tote",
    name: "Waxed Canvas Market Tote",
    category: "carry",
    price: 6800,
    compareAtPrice: 7800,
    shortDescription: "Weather-resistant canvas with leather handles.",
    description:
      "Heavyweight 18 oz waxed cotton canvas that shrugs off light rain and wears in beautifully. Reinforced leather handles, an interior zip pocket, and room for a full grocery run.",
    features: [
      "18 oz waxed cotton canvas",
      "Full-grain leather handles",
      "Interior zip pocket",
      '16" × 14" × 6" (41 × 36 × 15 cm)',
    ],
    images: ["/images/products/waxed-canvas-tote-1.svg", "/images/products/waxed-canvas-tote-2.svg"],
    variants: [
      { id: "olive", name: "Olive" },
      { id: "navy", name: "Navy" },
      { id: "khaki", name: "Khaki", inStock: false },
    ],
    badge: "Sale",
    rating: { average: 4.7, count: 143 },
  },
  {
    id: "hp-007",
    slug: "stoneware-mug-set",
    name: "Stoneware Mug Set of 2",
    category: "kitchen",
    price: 3600,
    shortDescription: "Weighty, reactive-glaze mugs that feel great in hand.",
    description:
      "A pair of 12 oz stoneware mugs with a reactive glaze, so no two are exactly alike. A wide handle and a satisfying weight make them the mug you'll reach for first.",
    features: ["Set of 2 · 12 oz each", "Reactive glaze, each unique", "Microwave & dishwasher safe"],
    images: ["/images/products/stoneware-mug-set-1.svg", "/images/products/stoneware-mug-set-2.svg"],
    rating: { average: 4.9, count: 257 },
  },
  {
    id: "hp-008",
    slug: "brass-key-ring",
    name: "Solid Brass Key Ring",
    category: "carry",
    price: 2200,
    shortDescription: "Machined solid brass with a quick-release clip.",
    description:
      "Machined from solid brass with a quick-release clip so you can split your car key from the rest. It'll darken to a warm patina over time — or polish it back to a shine.",
    features: ["Solid machined brass", "Quick-release clip", "Lifetime guarantee"],
    images: ["/images/products/brass-key-ring-1.svg", "/images/products/brass-key-ring-2.svg"],
    rating: { average: 4.6, count: 58 },
  },
];

export function getProduct(slug: string) {
  return products.find((p) => p.slug === slug);
}

export function getProductById(id: string) {
  return products.find((p) => p.id === id);
}

export function getCategory(slug: string) {
  return categories.find((c) => c.slug === slug);
}

export function getProductsByCategory(slug: string) {
  return products.filter((p) => p.category === slug);
}

export function getVariantPrice(product: Product, variantId?: string) {
  const variant = product.variants?.find((v) => v.id === variantId);
  return variant?.price ?? product.price;
}
