/**
 * Product catalog — placeholder products. Replace with your own.
 * 商品目录：中国非遗手工艺品（占位数据）。
 * 商品目录（占位数据）。价格单位为「美分」，例如 3400 = $34.00。
 * 图片放在 public/images/products/ 下，路径写成 "/images/products/xxx.jpg"。
 *
 * Prices here are the single source of truth: the checkout APIs re-read
 * them on the server, so a customer can't tamper with prices in the browser.
 */

export type Category = {
  slug: string;
  name: string;
  /** Two-character Chinese label shown on category cards */
  chineseName: string;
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
  /** Optional .glb for the interactive 3D viewer, e.g. "/models/bowl.glb" */
  model?: string;
  variants?: Variant[];
  badge?: string;
  /** Only add a rating once you have real reviews (it is shown in Google results). */
  rating?: { average: number; count: number };
  /** The heritage craft behind the product, shown in "The Craft" section. */
  heritage?: {
    chineseName: string;
    pinyin: string;
    origin: string;
    listing: string;
    story: string;
  };
  featured?: boolean;
};

export const categories: Category[] = [
  {
    slug: "textiles",
    chineseName: "刺绣",
    name: "Embroidery & Textiles",
    description: "Silk embroidery, indigo batik and resist-dyed cloth, made by hand.",
  },
  {
    slug: "ceramics",
    chineseName: "瓷器",
    name: "Porcelain & Tea Ware",
    description: "Wheel-thrown, kiln-fired pieces from China's great ceramic towns.",
  },
  {
    slug: "paper",
    chineseName: "纸竹",
    name: "Paper & Bamboo",
    description: "Hand-cut paper art and oil-paper umbrellas on bamboo frames.",
  },
  {
    slug: "metalwork",
    chineseName: "珐琅",
    name: "Cloisonné",
    description: "Copper and enamel worked by hand in the Beijing cloisonné tradition.",
  },
];

/*
 * Placeholder catalog of Chinese intangible cultural heritage (非遗) crafts.
 * 下面的工艺介绍是真实的非遗项目，但商品、价格、尺寸都是占位数据。
 * 上线前请按你真实合作的工坊/传承人修改：只写你能证明的产地和工艺
 * （例如「非遗传承人亲手制作」需要有依据，否则不要写）。
 */
export const products: Product[] = [
  {
    id: "lh-001",
    slug: "suzhou-silk-embroidery-koi",
    name: "Suzhou Silk Embroidery — Koi & Lotus",
    category: "textiles",
    price: 28900,
    shortDescription: "Hand-embroidered silk panel from Suzhou, framed and ready to hang.",
    description:
      "Suzhou embroidery is known for stitches so fine the work reads like a painting. Each strand of silk is split into finer filaments and laid down by hand, shading the koi's scales and the lotus petals in dozens of tones. A single panel takes the embroiderer several weeks to complete.",
    features: [
      "Silk thread on silk ground, embroidered by hand",
      "Made in Suzhou, Jiangsu",
      "Comes in a solid-wood frame, ready to hang",
      "Each piece is unique; small variations are part of the craft",
    ],
    images: ["/images/products/suzhou-silk-embroidery-koi-1.svg", "/images/products/suzhou-silk-embroidery-koi-2.svg"],
    variants: [
      { id: "8in", name: '8" round frame' },
      { id: "12in", name: '12" round frame', price: 45900 },
    ],
    badge: "Signature",
    heritage: {
      chineseName: "苏绣",
      pinyin: "Sū xiù",
      origin: "Suzhou, Jiangsu",
      listing: "National Intangible Cultural Heritage of China",
      story:
        "Embroidery has been practiced around Suzhou for more than two thousand years. It is one of China's four great embroidery traditions, prized for its fine stitches and soft, even shading.",
    },
    featured: true,
  },
  {
    id: "lh-002",
    slug: "miao-indigo-batik-table-runner",
    name: "Miao Indigo Batik Table Runner",
    category: "textiles",
    price: 7900,
    shortDescription: "Hand-drawn beeswax patterns, dyed in natural indigo in Guizhou.",
    description:
      "Miao artisans in Guizhou draw each pattern freehand with molten beeswax and a small copper knife, then dip the cotton again and again in fermented indigo. When the wax is boiled away, the design appears in white against deep blue, with the fine crackle lines that mark real hand-made batik.",
    features: [
      "Handwoven cotton, natural plant indigo",
      '14" × 72" (35 × 183 cm)',
      "Hand wash cold, separately; indigo may soften over time",
    ],
    images: ["/images/products/miao-indigo-batik-table-runner-1.svg", "/images/products/miao-indigo-batik-table-runner-2.svg"],
    heritage: {
      chineseName: "苗族蜡染",
      pinyin: "Miáozú làrǎn",
      origin: "Danzhai, Guizhou",
      listing: "National Intangible Cultural Heritage of China",
      story:
        "For Miao communities, batik patterns record family history and myth: butterflies, birds, fish and spirals are passed from mother to daughter and drawn from memory, never from a template.",
    },
    featured: true,
  },
  {
    id: "lh-003",
    slug: "nantong-blue-calico-scarf",
    name: "Nantong Blue Calico Scarf",
    category: "textiles",
    price: 5900,
    shortDescription: "Soft cotton printed by hand with a paste-resist stencil.",
    description:
      "A paste of soybean and lime is pressed through a hand-cut stencil onto the cloth, which is then dyed in indigo. Where the paste sat, the cotton stays white, leaving the crisp floral patterns that have decorated homes in the Yangtze delta for centuries.",
    features: ["100% cotton", '27" × 70" (70 × 180 cm)', "Indigo resist-dyed by hand"],
    images: ["/images/products/nantong-blue-calico-scarf-1.svg", "/images/products/nantong-blue-calico-scarf-2.svg"],
    heritage: {
      chineseName: "南通蓝印花布",
      pinyin: "Nántōng lán yìnhuābù",
      origin: "Nantong, Jiangsu",
      listing: "National Intangible Cultural Heritage of China",
      story:
        "Blue calico was once everyday cloth for quilts, aprons and bundles in rural Jiangsu. A few workshops in Nantong still cut the stencils and mix the resist paste by hand.",
    },
  },
  {
    id: "lh-004",
    slug: "jingdezhen-blue-white-tea-cups",
    name: "Jingdezhen Blue & White Tea Cups, Set of 2",
    category: "ceramics",
    price: 6800,
    shortDescription: "Hand-painted cobalt on thin, translucent porcelain.",
    description:
      "Thrown on the wheel in Jingdezhen, then painted freehand in cobalt blue before glazing and firing at high temperature. The porcelain is thin enough to glow when you hold it up to the light, and every brushstroke is a little different.",
    features: ["Set of 2 · 3.4 oz (100 ml) each", "Hand-painted underglaze cobalt", "Dishwasher safe; not for microwave"],
    images: ["/images/products/jingdezhen-blue-white-tea-cups-1.svg", "/images/products/jingdezhen-blue-white-tea-cups-2.svg"],
    variants: [
      { id: "lotus", name: "Lotus scroll" },
      { id: "landscape", name: "Mountain landscape" },
    ],
    badge: "Best Seller",
    heritage: {
      chineseName: "景德镇手工制瓷技艺",
      pinyin: "Jǐngdézhèn shǒugōng zhìcí jìyì",
      origin: "Jingdezhen, Jiangxi",
      listing: "National Intangible Cultural Heritage of China",
      story:
        "Jingdezhen has made porcelain for more than a thousand years and supplied the imperial court for centuries. A single piece passes through dozens of hands, from clay preparation to throwing, painting and firing.",
    },
    featured: true,
  },
  {
    id: "lh-005",
    slug: "longquan-celadon-tea-bowl",
    name: "Longquan Celadon Tea Bowl",
    category: "ceramics",
    price: 8800,
    shortDescription: "A thick, jade-green glaze from the kilns of Longquan.",
    description:
      "Longquan potters apply glaze in several layers to build its depth, then fire the bowl in a reducing kiln to bring out the soft green of jade. Look closely and you'll see light pooling in the glaze where it gathers at the foot.",
    features: ["Stoneware with celadon glaze", "4.7\" (12 cm) diameter", "Hand wash recommended"],
    images: ["/images/products/longquan-celadon-tea-bowl-1.svg", "/images/products/longquan-celadon-tea-bowl-2.svg"],
    variants: [
      { id: "plum-green", name: "Plum green (梅子青)" },
      { id: "powder-blue", name: "Powder blue (粉青)" },
    ],
    heritage: {
      chineseName: "龙泉青瓷传统烧制技艺",
      pinyin: "Lóngquán qīngcí",
      origin: "Longquan, Zhejiang",
      listing: "UNESCO Representative List of the Intangible Cultural Heritage of Humanity (2009)",
      story:
        "Celadon has been fired in Longquan for over a thousand years. In 2009 it became the first ceramic tradition inscribed on UNESCO's Representative List of Intangible Cultural Heritage.",
    },
    featured: true,
  },
  {
    id: "lh-006",
    slug: "jian-ware-tenmoku-tea-bowl",
    name: "Jian Ware Tea Bowl",
    category: "ceramics",
    price: 12800,
    shortDescription: "Iron-rich glaze that blooms into hare's fur or oil-spot patterns in the kiln.",
    description:
      "Jian ware is made from iron-rich local clay and glaze. In the heat of the kiln, the iron rises through the glaze and crystallizes into fine streaks (hare's fur) or silvery droplets (oil spot). The patterns can't be painted on: every bowl comes out of the kiln different.",
    features: ["Iron-rich stoneware and glaze", "Approx. 3.9\" (10 cm) diameter, 5 oz (150 ml)", "Hand wash only"],
    images: ["/images/products/jian-ware-tenmoku-tea-bowl-1.svg", "/images/products/jian-ware-tenmoku-tea-bowl-2.svg"],
    variants: [
      { id: "hares-fur", name: "Hare's fur (兔毫)" },
      { id: "oil-spot", name: "Oil spot (油滴)", price: 16800 },
    ],
    heritage: {
      chineseName: "建窑建盏烧制技艺",
      pinyin: "Jiànyáo jiànzhǎn",
      origin: "Jianyang, Fujian",
      listing: "National Intangible Cultural Heritage of China",
      story:
        "Jian bowls were the favorite of Song dynasty tea masters, whose whisked tea looked best against a dark glaze. Monks carried them to Japan, where they became known as tenmoku.",
    },
  },
  {
    id: "lh-007",
    slug: "chinese-paper-cut-art",
    name: "Hand-Cut Chinese Paper Art, Framed",
    category: "paper",
    price: 4900,
    shortDescription: "Cut freehand from a single sheet of red xuan paper.",
    description:
      "Using only scissors and a carving knife, the artist cuts the whole design from one sheet of paper. Nothing is printed and nothing is glued together. The piece is mounted on cream card and framed, ready to give as a gift.",
    features: ["Red xuan paper, cut by hand", '10" × 10" (25 × 25 cm) wooden frame', "Keep out of direct sunlight"],
    images: ["/images/products/chinese-paper-cut-art-1.svg", "/images/products/chinese-paper-cut-art-2.svg"],
    variants: [
      { id: "peony", name: "Peony (富贵)" },
      { id: "double-happiness", name: "Double Happiness (囍)" },
      { id: "koi", name: "Koi (年年有余)" },
    ],
    badge: "Gift Idea",
    heritage: {
      chineseName: "中国剪纸",
      pinyin: "Jiǎnzhǐ",
      origin: "Practiced across China",
      listing: "UNESCO Representative List of the Intangible Cultural Heritage of Humanity (2009)",
      story:
        "Paper-cuts decorate windows and doors for Spring Festival and weddings. Each motif carries a wish: peonies for prosperity, fish for abundance, the double-happiness character for a happy marriage.",
    },
    featured: true,
  },
  {
    id: "lh-008",
    slug: "fenshui-oil-paper-umbrella",
    name: "Hand-Painted Oil-Paper Umbrella",
    category: "paper",
    price: 9800,
    shortDescription: "Bamboo ribs, mulberry paper and tung oil, painted by hand.",
    description:
      "Made in Fenshui, Sichuan, through dozens of hand steps: splitting and drilling the bamboo ribs, stretching mulberry-bark paper over the frame, painting it, and sealing it with tung oil. It's beautiful hung on a wall and works in light rain too.",
    features: [
      "Bamboo frame, mulberry paper, tung-oil finish",
      '35" (90 cm) canopy diameter',
      "Let dry open after use in rain",
    ],
    images: ["/images/products/fenshui-oil-paper-umbrella-1.svg", "/images/products/fenshui-oil-paper-umbrella-2.svg"],
    variants: [
      { id: "plum-blossom", name: "Plum blossom" },
      { id: "crane", name: "Cranes", inStock: false },
    ],
    heritage: {
      chineseName: "油纸伞制作技艺（分水油纸伞）",
      pinyin: "Yóuzhǐ sǎn",
      origin: "Fenshui, Luzhou, Sichuan",
      listing: "National Intangible Cultural Heritage of China",
      story:
        "In Chinese, \"oil-paper\" (油纸) sounds like \"to have a child\" (有子), so the umbrellas were once part of a bride's dowry as a blessing for the family.",
    },
  },
  {
    id: "lh-009",
    slug: "beijing-cloisonne-vase",
    name: "Beijing Cloisonné Vase",
    category: "metalwork",
    price: 16800,
    shortDescription: "Copper wire and vitreous enamel, fired and polished by hand.",
    description:
      "Fine copper wire is bent by hand and soldered onto the vase to outline each flower. The spaces are filled with colored enamel, fired, refilled and fired again, then polished smooth and gilded. A small vase like this goes through more than a hundred steps.",
    features: ['Copper body, enamel, gilt rim', '8" (20 cm) tall', "Decorative; not for water"],
    images: ["/images/products/beijing-cloisonne-vase-1.svg", "/images/products/beijing-cloisonne-vase-2.svg"],
    heritage: {
      chineseName: "景泰蓝制作技艺",
      pinyin: "Jǐngtàilán",
      origin: "Beijing",
      listing: "National Intangible Cultural Heritage of China",
      story:
        "Cloisonné flourished in Beijing under the Ming Jingtai emperor, whose name it still carries. Its signature turquoise blue has been an imperial favorite for six hundred years.",
    },
  },
  {
    id: "lh-010",
    slug: "cloisonne-bangle",
    name: "Cloisonné Enamel Bangle",
    category: "metalwork",
    price: 7200,
    shortDescription: "A wearable piece of Beijing cloisonné.",
    description:
      "Made with the same wire-and-enamel technique as the imperial vases, scaled down to wear every day. The enamel is fired hard and polished, so the colors stay bright for years.",
    features: ["Copper, enamel, gold-tone finish", '2.5" (64 mm) inner diameter', "Avoid knocks on hard surfaces"],
    images: ["/images/products/cloisonne-bangle-1.svg", "/images/products/cloisonne-bangle-2.svg"],
    variants: [
      { id: "turquoise", name: "Turquoise" },
      { id: "cinnabar", name: "Cinnabar red" },
    ],
    heritage: {
      chineseName: "景泰蓝制作技艺",
      pinyin: "Jǐngtàilán",
      origin: "Beijing",
      listing: "National Intangible Cultural Heritage of China",
      story:
        "Cloisonné flourished in Beijing under the Ming Jingtai emperor, whose name it still carries.",
    },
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
