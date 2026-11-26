// In-stock sets from the catalogue snapshot (zuvebeauty.com/products.json,
// 9 Oct 2026, Report 2 Appendix A). Selling prices only: the research flags
// permanent strike-through pricing as a trust problem.
//
// [CONFIRM] Photos, finishes and mood assignments are matched by eye from
// Website Assets until per-product photography and Shopify metafields
// (shape, length, finish, occasion, mood, nails-per-set, sizes) are confirmed.

export { formatPrice } from "@/config/policies"

export type Mood = "soft-muse" | "dark-siren"
export type Colour = "red" | "nude" | "brown" | "burgundy" | "white" | "black" | "pink" | "blue"
export type Occasion = "everyday" | "work" | "party" | "bridal" | "festive"

export type Product = {
  slug: string
  name: string
  mood: Mood
  shape: "Almond" | "Square" | "Coffin" | "Oval" | "Squoval"
  length: "Short" | "Medium" | "Long"
  finish: string
  /** Main colour family, for the /collections/colour-* pages. */
  colour: Colour
  /** Occasions the set suits, for occasion and seasonal collections. */
  occasions: Occasion[]
  nails: number
  /** Distinct sizes in the set, once the metafield is confirmed. */
  sizes?: number
  price: number
  /** Month the product went live (YYYY-MM), for New In ordering. */
  added: string
  /** One line for cards and the product page intro. */
  blurb: string
  image: string
  gallery: string[]
  /** Judge.me summary. A rating only shows with 3+ real reviews (sitemap 1.4, 14.4). */
  reviews?: { average: number; count: number }
}

export const moods: Record<
  Mood,
  { name: string; first: string; second: string; description: string; image: string; href: string }
> = {
  "soft-muse": {
    name: "Soft Muse",
    first: "Soft",
    second: "Muse",
    description: "Nudes, pastels and florals for everyday wear, bridal mornings, mehndi and gifting.",
    image: "/images/photos/pink-french-sweater.jpg",
    href: "/collections/soft-muse",
  },
  "dark-siren": {
    name: "Dark Siren",
    first: "Dark",
    second: "Siren",
    description: "Deep crimsons, burgundies, blacks and bold patterns for evenings out and date nights.",
    image: "/images/photos/lace-glove.jpg",
    href: "/collections/dark-siren",
  },
}

const photo = (name: string) => `/images/photos/${name}.jpg`
const boxShot = photo("branded-set-velvet")

export const products: Product[] = [
  {
    slug: "cloud-french",
    name: "Cloud French",
    mood: "soft-muse",
    shape: "Almond",
    length: "Medium",
    finish: "French",
    colour: "white",
    occasions: ["everyday", "work", "bridal"],
    nails: 15,
    price: 799,
    added: "2026-02",
    blurb: "A milky white French tip on a medium almond.",
    image: photo("white-french-gold-rings"),
    gallery: [photo("white-french-gold-rings"), photo("white-french-black-bag"), boxShot],
  },
  {
    slug: "mauve-me",
    name: "Mauve Me",
    mood: "soft-muse",
    shape: "Almond",
    length: "Medium",
    finish: "Solid",
    colour: "pink",
    occasions: ["everyday", "work"],
    nails: 30,
    price: 799,
    added: "2026-06",
    blurb: "Dusky mauve on a medium almond, with a full 30-nail set.",
    image: photo("mauve-gold-rings"),
    gallery: [photo("mauve-gold-rings"), photo("ceramic-cup"), boxShot],
  },
  {
    slug: "nude-chrome",
    name: "Nude Chrome",
    mood: "soft-muse",
    shape: "Almond",
    length: "Medium",
    finish: "Chrome",
    colour: "nude",
    occasions: ["everyday", "party", "festive"],
    nails: 15,
    price: 799,
    added: "2026-02",
    blurb: "A warm nude with a chrome glow.",
    image: photo("gold-chrome-satin"),
    gallery: [photo("gold-chrome-satin"), photo("nude-satin"), boxShot],
  },
  {
    slug: "toffee-french",
    name: "Toffee French",
    mood: "soft-muse",
    shape: "Almond",
    length: "Medium",
    finish: "French",
    colour: "nude",
    occasions: ["everyday", "work"],
    nails: 15,
    price: 799,
    added: "2026-02",
    blurb: "A toffee-toned French tip for everyday polish.",
    image: photo("nude-glass"),
    gallery: [photo("nude-glass"), photo("ceramic-cup"), boxShot],
  },
  {
    slug: "soft-girl-pearl",
    name: "Soft Girl Pearl",
    mood: "soft-muse",
    shape: "Almond",
    length: "Medium",
    finish: "Shimmer",
    colour: "white",
    occasions: ["everyday", "bridal"],
    nails: 15,
    price: 799,
    added: "2026-02",
    blurb: "A pearly sheen on a medium almond.",
    image: photo("white-silk"),
    gallery: [photo("white-silk"), photo("nude-satin"), boxShot],
  },
  {
    slug: "glazed-blush",
    name: "Glazed Blush",
    mood: "soft-muse",
    shape: "Almond",
    length: "Long",
    finish: "Glazed",
    colour: "pink",
    occasions: ["everyday", "bridal", "party"],
    nails: 30,
    price: 899,
    added: "2026-02",
    blurb: "A glazed blush on a long almond.",
    image: photo("pink-french-sweater"),
    gallery: [photo("pink-french-sweater"), photo("ceramic-cup"), boxShot],
  },
  {
    slug: "ethereal-bloom",
    name: "Ethereal Bloom",
    mood: "soft-muse",
    shape: "Square",
    length: "Short",
    finish: "Floral",
    colour: "pink",
    occasions: ["bridal", "everyday"],
    nails: 30,
    price: 1159,
    added: "2026-06",
    blurb: "Soft florals on a short square.",
    image: photo("ceramic-cup"),
    gallery: [photo("ceramic-cup"), photo("nude-satin"), boxShot],
  },
  {
    slug: "crimson-french",
    name: "Crimson French",
    mood: "dark-siren",
    shape: "Almond",
    length: "Medium",
    finish: "Cat-eye French",
    colour: "red",
    occasions: ["festive", "party", "bridal"],
    nails: 15,
    price: 999,
    added: "2026-02",
    blurb: "A deep crimson cat-eye French tip on a medium almond.",
    image: photo("box-set-red-tips"),
    gallery: [photo("box-set-red-tips"), photo("red-clutch"), photo("champagne-wine"), photo("red-satin"), boxShot],
  },
  {
    slug: "burgundy-with-benefits",
    name: "Burgundy With Benefits",
    mood: "dark-siren",
    shape: "Almond",
    length: "Medium",
    finish: "Solid",
    colour: "burgundy",
    occasions: ["party", "festive", "work"],
    nails: 15,
    price: 899,
    added: "2026-02",
    blurb: "Glossy burgundy on a medium almond.",
    image: photo("burgundy-car"),
    gallery: [photo("burgundy-car"), photo("champagne-wine"), photo("box-set-red-tips")],
  },
  {
    slug: "leopard-chic",
    name: "Leopard Chic",
    mood: "dark-siren",
    shape: "Square",
    length: "Short",
    finish: "Animal print",
    colour: "brown",
    occasions: ["party", "everyday"],
    nails: 30,
    price: 899,
    added: "2026-02",
    blurb: "Leopard print on a short square.",
    image: photo("leopard-print"),
    gallery: [photo("leopard-print"), photo("leopard-tips-black-jacket"), boxShot],
  },
  {
    slug: "kiss-me-red",
    name: "Kiss Me Red",
    mood: "dark-siren",
    shape: "Almond",
    length: "Medium",
    finish: "Solid",
    colour: "red",
    occasions: ["festive", "party", "bridal"],
    nails: 15,
    price: 650,
    added: "2026-02",
    blurb: "A classic red on a medium almond.",
    image: photo("champagne-wine"),
    gallery: [photo("champagne-wine"), photo("red-clutch"), photo("box-set-red-tips")],
  },
  {
    slug: "eyes-that-lie",
    name: "Eyes That Lie",
    mood: "dark-siren",
    shape: "Almond",
    length: "Medium",
    finish: "Cat-eye",
    colour: "pink",
    occasions: ["party", "festive"],
    nails: 30,
    price: 899,
    added: "2026-02",
    blurb: "A shifting cat-eye shimmer on a medium almond.",
    image: photo("lace-glove-portrait"),
    gallery: [photo("lace-glove-portrait"), photo("lace-glove"), boxShot],
  },
  {
    slug: "red-flag-energy",
    name: "Red Flag Energy",
    mood: "dark-siren",
    shape: "Square",
    length: "Medium",
    finish: "Solid",
    colour: "red",
    occasions: ["party", "festive"],
    nails: 30,
    price: 799,
    added: "2026-02",
    blurb: "Statement red on a medium square.",
    image: photo("red-clutch"),
    gallery: [photo("red-clutch"), photo("red-satin"), photo("box-set-red-tips")],
  },
  {
    slug: "prey-for-me",
    name: "Prey For Me",
    mood: "dark-siren",
    shape: "Almond",
    length: "Medium",
    finish: "Cat-eye",
    colour: "black",
    occasions: ["party"],
    nails: 30,
    price: 899,
    added: "2026-06",
    blurb: "A dark, glossy set on a medium almond.",
    image: photo("black-gold-rings"),
    gallery: [photo("black-gold-rings"), photo("leopard-tips-black-jacket"), boxShot],
  },
  {
    slug: "french-kissed",
    name: "French Kissed",
    mood: "soft-muse",
    shape: "Almond",
    length: "Medium",
    finish: "French",
    colour: "nude",
    occasions: ["everyday", "work", "bridal"],
    nails: 15,
    price: 699,
    added: "2026-02",
    blurb: "A classic French tip on a medium almond.",
    image: photo("white-french-black-bag"),
    gallery: [photo("white-french-black-bag"), photo("white-french-gold-rings"), boxShot],
  },
  {
    slug: "peach-french",
    name: "Peach French",
    mood: "soft-muse",
    shape: "Almond",
    length: "Medium",
    finish: "French",
    colour: "nude",
    occasions: ["everyday", "work", "bridal"],
    nails: 15,
    price: 799,
    added: "2026-02",
    blurb: "A soft peach French tip on a medium almond.",
    image: photo("almond-french-drive"),
    gallery: [photo("almond-french-drive"), photo("nude-glass"), boxShot],
  },
  {
    slug: "tiny-blossom",
    name: "Tiny Blossom",
    mood: "soft-muse",
    shape: "Coffin",
    length: "Short",
    finish: "Floral",
    colour: "pink",
    occasions: ["everyday", "work"],
    nails: 10,
    price: 599,
    added: "2026-02",
    blurb: "Delicate florals on a short coffin.",
    image: photo("nude-satin"),
    gallery: [photo("nude-satin"), photo("ceramic-cup"), boxShot],
  },
  {
    slug: "royal-obsession",
    name: "Royal Obsession",
    mood: "dark-siren",
    shape: "Oval",
    length: "Medium",
    finish: "Embellished",
    colour: "red",
    occasions: ["festive", "bridal", "party"],
    nails: 15,
    price: 650,
    added: "2026-02",
    blurb: "Rich red with embellished detail on a medium oval.",
    image: photo("flatlay"),
    gallery: [photo("flatlay"), photo("red-satin"), boxShot],
  },
  {
    slug: "unapologetic-red",
    name: "Unapologetic Red",
    mood: "dark-siren",
    shape: "Almond",
    length: "Medium",
    finish: "Solid",
    colour: "red",
    occasions: ["party", "festive"],
    nails: 15,
    price: 650,
    added: "2026-02",
    blurb: "A bold, unapologetic red on a medium almond.",
    image: photo("red-satin"),
    gallery: [photo("red-satin"), photo("red-clutch"), boxShot],
  },
  {
    slug: "midnight-moo",
    name: "Midnight Moo",
    mood: "dark-siren",
    shape: "Almond",
    length: "Long",
    finish: "Animal print",
    colour: "black",
    occasions: ["party"],
    nails: 12,
    price: 599,
    added: "2026-02",
    blurb: "A black-and-white print on a long almond.",
    image: photo("leopard-tips-black-jacket"),
    gallery: [photo("leopard-tips-black-jacket"), photo("black-gold-rings"), boxShot],
  },
  {
    slug: "espresso-yourself",
    name: "Espresso Yourself",
    mood: "dark-siren",
    shape: "Square",
    length: "Medium",
    finish: "Solid",
    colour: "brown",
    occasions: ["work", "everyday"],
    nails: 15,
    price: 650,
    added: "2026-02",
    blurb: "A deep espresso brown on a medium square.",
    image: photo("leopard-print"),
    gallery: [photo("leopard-print"), photo("burgundy-car"), boxShot],
  },
  {
    slug: "wine-me-up",
    name: "Wine Me Up",
    mood: "dark-siren",
    shape: "Squoval",
    length: "Short",
    finish: "Solid",
    colour: "burgundy",
    occasions: ["party", "work", "festive"],
    nails: 15,
    price: 650,
    added: "2026-02",
    blurb: "A wine-dark shade on a short squoval.",
    image: photo("burgundy-car"),
    gallery: [photo("burgundy-car"), photo("champagne-wine"), boxShot],
  },
]

// [CONFIRM] Replace with Shopify best-selling order. Until then: the sets the
// brand's best-performing Instagram posts featured, then the audited PDPs.
const bestsellerOrder = [
  "toffee-french",
  "cloud-french",
  "crimson-french",
  "burgundy-with-benefits",
  "red-flag-energy",
  "kiss-me-red",
  "leopard-chic",
  "nude-chrome",
]

export function getProduct(slug: string) {
  return products.find((product) => product.slug === slug)
}

export function productsByMood(mood: Mood) {
  return products.filter((product) => product.mood === mood)
}

export function bestsellers(count = 8) {
  return bestsellerOrder.map((slug) => getProduct(slug)!).slice(0, count)
}

/** Newest first; the latest drop is tagged "New" on cards. */
export function newIn(count = 6) {
  return [...products].sort((a, b) => b.added.localeCompare(a.added)).slice(0, count)
}

export const latestDrop = products.reduce((latest, p) => (p.added > latest ? p.added : latest), "")

/** "Complete the mood": other sets in the same mood, then the rest. */
export function relatedProducts(product: Product, count = 4) {
  const others = products.filter((p) => p.slug !== product.slug)
  return [...others.filter((p) => p.mood === product.mood), ...others.filter((p) => p.mood !== product.mood)].slice(
    0,
    count,
  )
}

/** Rating is shown only once a product has 3+ real reviews. */
export function visibleRating(product: Product) {
  return product.reviews && product.reviews.count >= 3 ? product.reviews : undefined
}

/** "Almond · Medium · French · 15 nails" chips (sitemap 14.4). */
export function attributeChips(product: Product) {
  return [
    product.shape,
    product.length,
    product.finish,
    product.sizes ? `${product.nails} nails, ${product.sizes} sizes` : `${product.nails} nails`,
  ]
}
