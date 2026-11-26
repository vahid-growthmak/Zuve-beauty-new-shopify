// Collection pages (/collections/[handle]), one entry per sitemap page in
// 05_Zuve_Sitemap_v2.csv (pages 2–8, 10, 11, 13, 17, 47–75). The template
// renders the header, filter & sort bar, product grid and pagination; `blocks`
// are the page-specific sections that follow, in CSV order.
//
// Figures come from src/config/policies.ts. Never add reviews, ratings,
// press, scarcity or discount claims here.

import { claims, formatPrice, offers, policy, priceFrom, salon } from "@/config/policies"
import { bestsellers, latestDrop, type Product } from "@/config/products"
import type { CollectionBlock, CollectionDef, Link } from "@/content/types"

const photo = (name: string) => `/images/photos/${name}.jpg`

const shopAll: Link = { label: "Shop All", href: "/collections/all" }
const occasionsHub: Link = { label: "Occasions", href: "/pages/occasions" }
const colourHub: Link = { label: "Shop by colour", href: "/collections/shop-by-colour" }

const bestsellerSlugs = new Set(bestsellers().map((p) => p.slug))

const bundle: CollectionBlock = { type: "bundle" }
const findMySet: CollectionBlock = { type: "findMySet" }

// No order-by dates until the client sets them each cycle; explain the timeline instead.
// [CONFIRM] order-by dates
function cutoff(event: string): CollectionBlock {
  return {
    type: "cutoff",
    event,
    text: `Orders are processed in ${policy.processing} and delivered in ${policy.delivery}. Order at least two weeks before ${event} to leave room for sizing and a practice fit.`,
  }
}

const groupGifting = (occasion: string): CollectionBlock => ({
  type: "group",
  title: `Buying for the whole ${occasion} group?`,
  text: `Ordering several sets for family or friends? Email us with the sets and quantities and we'll help you put the order together. Orders from ${formatPrice(policy.freeShippingFrom)} ship free.`,
})

const longEventTips: CollectionBlock = {
  type: "tips",
  top: "Long-event",
  bottom: "wear tips",
  items: [
    {
      title: "Use glue for the big day",
      text: `The adhesive tabs in the box suit about ${claims.wearWithTabs} of wear. For a long function, nail glue holds better.`,
    },
    { title: "Apply the night before", text: "Give the set a calm evening to settle, rather than a rushed morning." },
    { title: "Prep properly", text: "Push back cuticles and wipe each nail with the alcohol pad so nothing stops the grip." },
    { title: "Pack the spares", text: "Keep a few tabs and the cuticle stick in your clutch for quick fixes." },
  ],
}

function seo(heading: string, ...paragraphs: string[]): CollectionBlock {
  return { type: "seo", heading, paragraphs }
}

// ---------------------------------------------------------------------------
// Core
// ---------------------------------------------------------------------------

const core: CollectionDef[] = [
  {
    handle: "all",
    title: "Shop All Press-On Nails",
    description: `Every in-stock Zuve set: reusable soft-gel press-on nails in almond, square, coffin, oval and squoval shapes, from ${formatPrice(priceFrom)}.`,
    top: "Shop all",
    bottom: "every set, every mood",
    intro: `Every set we have in stock, from barely-there nudes to full-drama reds. Filter by shape, length and finish to find yours, then press on in ${claims.applyTime}.`,
    image: photo("box-set-red-tips"),
    parent: { label: "Home", href: "/" },
    match: () => true,
    sort: "featured",
    blocks: [findMySet, bundle],
  },
  {
    handle: "bestsellers",
    title: "Bestselling Press-On Nails",
    description: "The Zuve sets shoppers start with: salon-finish soft-gel press-ons in French tips, nudes and reds.",
    top: "Bestsellers",
    bottom: "start here",
    intro: "The sets most shoppers start with. French tips for every day, rich reds for evenings out, and a few nudes that go with everything.",
    image: photo("white-french-gold-rings"),
    match: (p) => bestsellerSlugs.has(p.slug),
    sort: "featured",
    // Review Highlights (CSV 3.5) is omitted until there are 3+ real reviews.
    blocks: [bundle],
  },
  {
    handle: "new-in",
    title: "New In: Latest Press-On Nail Drops",
    description: "The latest Zuve drop: new soft-gel press-on nail sets, fresh from the studio.",
    top: "New",
    bottom: "in",
    intro: "The latest drop, straight from the studio. New shades and shapes land here first, so check back after every Instagram announcement.",
    image: photo("lover-girl-edit"),
    match: (p) => p.added === latestDrop,
    sort: "newest",
    blocks: [
      {
        type: "signup",
        title: "Hear about the next drop first",
        text: `Join the list and we'll tell you when new sets land, plus ${offers.firstOrder}.`,
      },
      bundle,
    ],
  },
]

// ---------------------------------------------------------------------------
// Shape
// ---------------------------------------------------------------------------

const shapes: CollectionDef[] = [
  {
    handle: "shape-almond",
    title: "Almond Press-On Nails",
    description: "Almond press-on nails in India: soft-gel sets with a tapered, rounded tip that lengthens the fingers.",
    top: "Almond",
    bottom: "press-on nails",
    intro: "Our most-loved shape. A slim, rounded point that makes fingers look longer, from French tips to deep reds.",
    image: photo("mauve-gold-rings"),
    parent: shopAll,
    match: (p) => p.shape === "Almond",
    blocks: [
      {
        type: "note",
        top: "Who almond",
        bottom: "suits",
        text: "Almond flatters almost every hand. The tapered sides slim the nail bed, and the rounded tip is less likely to catch than a sharp point.",
        points: ["Lengthens shorter fingers", "Works at short, medium and long", "Dressy enough for weddings, easy enough for work"],
      },
      bundle,
    ],
  },
  {
    handle: "shape-square",
    title: "Square Press-On Nails",
    description: "Square press-on nails: soft-gel sets with a straight tip and crisp corners, for a clean, bold look.",
    top: "Square",
    bottom: "press-on nails",
    intro: "A straight tip and crisp corners. Square gives prints and bold shades a wide canvas, and reads modern at any length.",
    image: photo("leopard-print"),
    parent: shopAll,
    match: (p) => p.shape === "Square",
    blocks: [
      {
        type: "note",
        top: "Who square",
        bottom: "suits",
        text: "Square suits longer, slimmer nail beds and anyone who likes a graphic, editorial look.",
        points: ["Best canvas for prints and patterns", "Strong tip that's easy to type with", "Looks sharp in short lengths"],
      },
      bundle,
    ],
  },
  {
    handle: "shape-coffin",
    title: "Coffin Press-On Nails",
    description: "Coffin (ballerina) press-on nails: tapered sides with a flat tip, in reusable soft gel.",
    top: "Coffin",
    bottom: "press-on nails",
    intro: "Tapered sides and a flat tip, also called ballerina. A playful, fashion-forward shape that still works kept short.",
    image: photo("nude-satin"),
    parent: shopAll,
    match: (p) => p.shape === "Coffin",
    blocks: [
      {
        type: "note",
        top: "Who coffin",
        bottom: "suits",
        text: "Coffin suits slim fingers and anyone who wants a statement shape. Short coffin keeps the look wearable day to day.",
        points: ["Fashion-forward silhouette", "Florals and solids both work", "Try it short first"],
      },
      bundle,
    ],
  },
  {
    handle: "shape-oval",
    title: "Oval Press-On Nails",
    description: "Oval press-on nails: a soft, rounded shape in reusable soft gel. Classic and easy to wear.",
    top: "Oval",
    bottom: "press-on nails",
    intro: "A softly rounded tip that follows the natural curve of the nail. Classic, feminine and easy to wear.",
    image: photo("flatlay"),
    parent: shopAll,
    match: (p) => p.shape === "Oval",
    blocks: [
      {
        type: "note",
        top: "Who oval",
        bottom: "suits",
        text: "Oval suits wider nail beds and shorter fingers, and it's the most forgiving shape if you're new to press-ons.",
        points: ["Rounded edges catch less", "Elongates without a sharp point", "Pairs well with embellished designs"],
      },
      bundle,
    ],
  },
  {
    handle: "shape-squoval",
    title: "Squoval Press-On Nails",
    description: "Squoval press-on nails: a square shape with softened corners, in reusable soft gel.",
    top: "Squoval",
    bottom: "press-on nails",
    intro: "Square with softened corners. The most practical shape we make: neat, sturdy and easy to live with.",
    image: photo("burgundy-car"),
    parent: shopAll,
    match: (p) => p.shape === "Squoval",
    blocks: [
      {
        type: "note",
        top: "Who squoval",
        bottom: "suits",
        text: "Squoval suits busy hands. The rounded corners catch less than square, and it looks polished in short lengths.",
        points: ["The low-maintenance choice", "Office-friendly at short length", "Works with deep, glossy shades"],
      },
      bundle,
    ],
  },
]

// ---------------------------------------------------------------------------
// Length
// ---------------------------------------------------------------------------

const lengths: CollectionDef[] = [
  {
    handle: "length-short",
    title: "Short Press-On Nails",
    description: "Short press-on nails: easy-to-wear soft-gel sets for work, everyday and first-time wearers.",
    top: "Short",
    bottom: "press-on nails",
    intro: "Polished without the length. Short sets are the easiest to type, cook and work in, and a good first set if you're new to press-ons.",
    image: photo("nude-satin"),
    parent: shopAll,
    match: (p) => p.length === "Short",
    blocks: [bundle],
  },
  {
    handle: "length-medium",
    title: "Medium Press-On Nails",
    description: "Medium-length press-on nails: the everyday sweet spot, in reusable soft gel.",
    top: "Medium",
    bottom: "press-on nails",
    intro: "The sweet spot. Enough length to look done, short enough to forget you're wearing them. Most of our sets come in medium.",
    image: photo("white-french-gold-rings"),
    parent: shopAll,
    match: (p) => p.length === "Medium",
    blocks: [bundle],
  },
  {
    handle: "length-long",
    title: "Long Press-On Nails",
    description: "Long press-on nails: statement soft-gel sets for events, nights out and photos.",
    top: "Long",
    bottom: "press-on nails",
    intro: "Full drama for events, nights out and anything with a camera. Long sets make the boldest statement.",
    image: photo("pink-french-sweater"),
    parent: shopAll,
    match: (p) => p.length === "Long",
    blocks: [bundle],
  },
]

// ---------------------------------------------------------------------------
// Finish
// ---------------------------------------------------------------------------

function finish(handle: string, label: string, test: (p: Product) => boolean, intro: string, image: string): CollectionDef {
  return {
    handle: `finish-${handle}`,
    title: `${label} Press-On Nails`,
    description: `${label} press-on nails from Zuve: reusable soft-gel sets in a ${label.toLowerCase()} finish.`,
    top: label,
    bottom: "finish",
    intro,
    image: photo(image),
    parent: shopAll,
    match: test,
    blocks: [bundle],
  }
}

const finishes: CollectionDef[] = [
  finish(
    "french",
    "French Tip",
    (p) => p.finish.includes("French"),
    "The French tip, done every way we like it: milky white, toffee, peach and a deep crimson cat-eye. Clean enough for work, special enough for weddings.",
    "white-french-gold-rings",
  ),
  finish(
    "cat-eye",
    "Cat-Eye",
    (p) => p.finish.includes("Cat-eye"),
    "A shifting, magnetic shimmer that moves as your hands do. Our most elevated finish, made for evenings and photos.",
    "lace-glove-portrait",
  ),
  finish(
    "chrome",
    "Chrome",
    (p) => p.finish.includes("Chrome"),
    "A mirror-like glow over a warm base. Chrome catches the light at every angle without shouting.",
    "gold-chrome-satin",
  ),
  finish(
    "floral",
    "Floral",
    (p) => p.finish.includes("Floral"),
    "Hand-painted-look florals on soft bases. Pretty for mehndi, brunches and every spring-to-summer moment.",
    "nude-satin",
  ),
  finish(
    "solid",
    "Solid Colour",
    (p) => p.finish === "Solid",
    "One shade, done perfectly. From mauve and espresso to wine and statement red, solids are the easiest sets to style.",
    "champagne-wine",
  ),
  finish(
    "shimmer",
    "Shimmer",
    (p) => p.finish.includes("Shimmer"),
    "A soft, pearly sheen that looks lit from within. Subtle enough for every day, special enough for a bride.",
    "white-silk",
  ),
  finish(
    "animal-print",
    "Animal Print",
    (p) => p.finish.includes("Animal"),
    "Leopard and bold monochrome prints for the days you want your nails to start the conversation.",
    "leopard-print",
  ),
]

// ---------------------------------------------------------------------------
// Mood
// ---------------------------------------------------------------------------

const moodCollections: CollectionDef[] = [
  {
    handle: "soft-muse",
    title: "Soft Muse: Nude, Pastel & Floral Press-On Nails",
    description: "Soft Muse by Zuve: nudes, pastels and florals in reusable soft-gel press-on nails, for everyday, bridal and gifting.",
    top: "Soft",
    bottom: "Muse",
    intro: "Soft today. Nudes, pastels, pearls and florals for workdays, bridal mornings, mehndi and the days you want your hands to whisper.",
    image: photo("pink-french-sweater"),
    parent: shopAll,
    match: (p) => p.mood === "soft-muse",
    blocks: [
      {
        type: "band",
        lines: ["Soft today", "every day"],
        text: "Pair a milky French or a pearly sheen with ivory, blush and gold jewellery. Soft Muse goes from office to mehndi without a second thought.",
        image: photo("white-silk"),
        link: { label: "Shop the bridal edit", href: "/collections/occasion-bridal" },
      },
      bundle,
    ],
  },
  {
    handle: "dark-siren",
    title: "Dark Siren: Red, Burgundy & Black Press-On Nails",
    description: "Dark Siren by Zuve: deep crimsons, burgundies, blacks and bold prints in reusable soft-gel press-on nails.",
    top: "Dark",
    bottom: "Siren",
    intro: "Bold tomorrow. Deep crimsons, burgundies, blacks and bold prints for date nights, parties and the days you want to be noticed.",
    image: photo("lace-glove"),
    parent: shopAll,
    match: (p) => p.mood === "dark-siren",
    blocks: [
      {
        type: "band",
        lines: ["Bold tomorrow", "every night"],
        text: "Wear crimson with black lace, burgundy with gold, leopard with denim. Dark Siren is for the version of you that walks in last and gets remembered.",
        image: photo("champagne-wine"),
        link: { label: "Shop the party edit", href: "/collections/occasion-party" },
      },
      bundle,
    ],
  },
]

// ---------------------------------------------------------------------------
// Occasions
// ---------------------------------------------------------------------------

const occasions: CollectionDef[] = [
  {
    handle: "occasion-festive",
    title: "Festive Press-On Nails",
    description: "Festive press-on nails for Diwali, Eid and every celebration: reds, chrome and cat-eye soft-gel sets.",
    top: "Festive",
    bottom: "nails",
    intro: "Reds, chrome and a little shine for Diwali, Eid and every celebration in between. Done at home in ten minutes, ready before the guests arrive.",
    image: photo("flatlay"),
    parent: occasionsHub,
    match: (p) => p.occasions.includes("festive"),
    blocks: [
      {
        type: "band",
        lines: ["Dressed up", "down to the nails"],
        text: "Crimson French with a red saree and gold bangles. Chrome with an ivory lehenga. Pick the set that matches your outfit, not the other way round.",
        image: photo("red-satin"),
      },
      longEventTips,
      bundle,
    ],
  },
  {
    handle: "occasion-bridal",
    title: "Bridal Press-On Nails",
    description: "Bridal press-on nails: soft nudes, pearls, French tips and reds for the bride, mehndi and bridal party.",
    top: "Bridal",
    bottom: "nails",
    intro: "Soft nudes, pearls and French tips for the bride, the mehndi and the whole bridal party, with rich reds for the wedding day itself.",
    image: photo("white-silk"),
    parent: occasionsHub,
    match: (p) => p.occasions.includes("bridal"),
    blocks: [
      {
        type: "band",
        lines: ["Ready for", "every function"],
        text: "Pearl and nude for the haldi, florals for the mehndi, crimson for the pheras. Order a set per function and switch in minutes.",
        image: photo("ceramic-cup"),
        link: { label: "Brides & bridesmaids", href: "/collections/brides-and-bridesmaids" },
      },
      longEventTips,
      bundle,
    ],
  },
  {
    handle: "occasion-party",
    title: "Party Press-On Nails",
    description: "Party press-on nails: deep reds, glossy burgundies, cat-eye and prints in reusable soft gel.",
    top: "Party",
    bottom: "nails",
    intro: "Deep reds, glossy burgundies and cat-eye shimmer that hold their own under the lights. Press on before you head out.",
    image: photo("red-clutch"),
    parent: occasionsHub,
    match: (p) => p.occasions.includes("party"),
    blocks: [
      {
        type: "band",
        lines: ["Last in", "first noticed"],
        text: "Red with a little black dress, burgundy with gold hoops, cat-eye with sequins. Dark Siren was made for nights like this.",
        image: photo("champagne-wine"),
      },
      longEventTips,
      bundle,
    ],
  },
  {
    handle: "occasion-everyday",
    title: "Everyday Press-On Nails",
    description: "Everyday press-on nails: easy nudes, French tips and soft shades in comfortable lengths.",
    top: "Everyday",
    bottom: "nails",
    intro: "Easy shades and comfortable lengths that keep up with errands, coffee runs and everything after.",
    image: photo("blue-white-bag"),
    parent: occasionsHub,
    match: (p) => p.occasions.includes("everyday"),
    blocks: [
      {
        type: "band",
        lines: ["Done nails", "zero effort"],
        text: "A nude or soft French goes with denim, kurtas and gym wear alike. Keep one set on and one in the drawer.",
        image: photo("nude-glass"),
      },
      longEventTips,
      bundle,
    ],
  },
  {
    handle: "occasion-work",
    title: "Work Press-On Nails",
    description: "Press-on nails for work: polished, practical nudes, French tips and deep shades for the office.",
    top: "Work",
    bottom: "nails",
    intro: "Polished, practical lengths for presentations, meetings and the long drive home.",
    image: photo("burgundy-car"),
    parent: occasionsHub,
    match: (p) => p.occasions.includes("work"),
    blocks: [
      {
        type: "band",
        lines: ["Boardroom", "ready"],
        text: "Toffee French with a blazer, mauve with a crisp white shirt, wine for Friday drinks. Quietly done, every day.",
        image: photo("white-french-black-bag"),
        link: { label: "Office & workwear nails", href: "/collections/office-nails" },
      },
      longEventTips,
      bundle,
    ],
  },
  {
    handle: "festive-edit",
    title: "The Festive Edit",
    description: "The Zuve Festive Edit: reds, chrome and cat-eye press-on nails for the festival and wedding season.",
    top: "The Festive",
    bottom: "Edit",
    intro: "Our pick for the festival and wedding season: reds, chrome and cat-eye shimmer that photograph beautifully and go on in ten minutes.",
    image: photo("box-set-red-tips"),
    parent: occasionsHub,
    match: (p) => p.occasions.includes("festive"),
    sort: "featured",
    blocks: [cutoff("your celebration"), bundle],
  },
]

// ---------------------------------------------------------------------------
// Accessories and drops
// ---------------------------------------------------------------------------

const accessoriesAndDrops: CollectionDef[] = [
  {
    handle: "accessories",
    title: "Press-On Nail Accessories",
    description: "Nail glue, glue remover and cuticle oil to help your Zuve press-ons wear longer and reuse well.",
    top: "Accessories",
    bottom: "for longer wear",
    intro: "Glue, remover and cuticle oil to help your sets wear longer and come off cleanly for the next time.",
    image: photo("branded-set-velvet"),
    parent: shopAll,
    match: () => false,
    empty: {
      title: "Accessories are coming soon",
      text: `We don't sell accessories yet. Every set already comes with ${policy.inTheBox.join(", ").toLowerCase()}; nail glue isn't included.`,
    },
    blocks: [
      {
        type: "signup",
        title: "Tell me when accessories land",
        text: "Join the list and we'll let you know when glue, remover and cuticle oil are in stock.",
      },
      bundle,
    ],
    noindex: true,
  },
  {
    handle: "drop-june-2026",
    title: "The June 2026 Drop",
    description: "The June 2026 Zuve drop: new soft-gel press-on nail sets, from soft florals to dark cat-eye.",
    top: "The June",
    bottom: "drop",
    intro: "Three new sets for the season: a dusky mauve, soft florals on a short square, and a dark, glossy almond for the nights.",
    image: photo("lover-girl-edit"),
    parent: { label: "New In", href: "/collections/new-in" },
    match: (p) => p.added === "2026-06",
    sort: "newest",
    blocks: [bundle],
  },
]

// ---------------------------------------------------------------------------
// Colour (CSV 47–54)
// ---------------------------------------------------------------------------

function colour(
  handle: string,
  label: string,
  test: (p: Product) => boolean,
  intro: string,
  image: string,
  note: { text: string; points: string[] },
  seoCopy: string[],
): CollectionDef {
  return {
    handle: `colour-${handle}`,
    title: `${label} Press-On Nails`,
    description: `${label} press-on nails in India: reusable soft-gel sets from Zuve, from ${formatPrice(priceFrom)}.`,
    top: label,
    bottom: "press-on nails",
    intro,
    image: photo(image),
    parent: colourHub,
    match: test,
    blocks: [
      { type: "note", top: "How to", bottom: `wear ${label.toLowerCase()}`, text: note.text, points: note.points },
      bundle,
      seo(`${label} press-on nails, done in ${claims.applyTime}`, ...seoCopy),
    ],
  }
}

const reusable = `Every Zuve set is soft gel, goes on in ${claims.applyTime} with the adhesive tabs in the box, and can be worn again ${claims.reuse} with gentle removal.`
const shipping = `Orders ship across India in ${policy.processing}, arrive in ${policy.delivery}, and ship free from ${formatPrice(policy.freeShippingFrom)}.`

const colours: CollectionDef[] = [
  colour(
    "red",
    "Red",
    (p) => p.colour === "red",
    "Red press-on nails for every kind of red moment: a crimson cat-eye French, a classic lipstick red and a festive red with embellished detail.",
    "red-clutch",
    {
      text: "Red suits every skin tone. Blue-based reds brighten deeper skin; warmer, tomato reds glow on fair skin. Gold jewellery makes either one look festive.",
      points: ["Wear with gold for weddings", "Wear with black for evenings", "Short red reads chic; long red reads drama"],
    },
    [
      "Red is the most-requested nail colour for festivals, weddings and date nights, and it's the shade that shows a salon finish most clearly. Our red press-on nails range from a deep crimson French tip to bold, glossy solids.",
      reusable,
      shipping,
    ],
  ),
  colour(
    "nude",
    "Nude",
    (p) => p.colour === "nude",
    "Nude press-on nails that look like your own nails, only better. Toffee, peach and chrome-glazed nudes in French tips and solids.",
    "nude-glass",
    {
      text: "The right nude sits close to your skin tone or a shade deeper. Warm, peachy nudes suit golden skin; toffee and caramel nudes suit deeper tones.",
      points: ["Office-safe every day", "Makes fingers look longer", "Goes with every outfit"],
    },
    [
      "Nude nails are the everyday choice: polished enough for meetings, quiet enough to wear with anything. Our nude press-on nails come as French tips and solids, mostly in a medium almond.",
      reusable,
      shipping,
    ],
  ),
  colour(
    "brown",
    "Brown & Mocha",
    (p) => p.colour === "brown",
    "Brown press-on nails in espresso solids and leopard print. Warm, rich and quietly bold.",
    "leopard-print",
    {
      text: "Mocha and espresso flatter warm and deep skin tones, and they're the easiest dark shade to wear to work.",
      points: ["A softer alternative to black", "Pairs with gold and tortoiseshell", "Autumn and winter favourite"],
    },
    [
      "Brown nails have become an everyday favourite: richer than nude, softer than black. Our brown and mocha press-on nails include a deep espresso solid and a leopard print on a short square.",
      reusable,
      shipping,
    ],
  ),
  colour(
    "burgundy",
    "Burgundy & Wine",
    (p) => p.colour === "burgundy",
    "Burgundy press-on nails in glossy wine and oxblood shades. The deep red that works from the office to the after-party.",
    "burgundy-car",
    {
      text: "Burgundy looks expensive on every skin tone. Wear it short and glossy for work, or pair it with gold for festivals.",
      points: ["Deeper and moodier than red", "Office-friendly when short", "A winter-season staple"],
    },
    [
      "Burgundy and wine nails are the grown-up red: deep, glossy and easy to wear. Our burgundy press-on nails come in a medium almond and a short squoval.",
      reusable,
      shipping,
    ],
  ),
  colour(
    "white",
    "White & Pearl",
    (p) => p.colour === "white",
    "White and pearl press-on nails: a milky French tip and a pearly sheen, made for brides and clean everyday looks.",
    "white-silk",
    {
      text: "Milky white and pearl suit every skin tone and every outfit. They're the classic bridal choice and the cleanest everyday look.",
      points: ["The bridal classic", "Looks fresh with white and ivory", "Pairs with silver or gold"],
    },
    [
      "White and pearl nails are timeless: crisp, clean and right for weddings. Our white press-on nails include a milky French tip and a pearly shimmer on a medium almond.",
      reusable,
      shipping,
    ],
  ),
  colour(
    "black",
    "Black",
    (p) => p.colour === "black",
    "Black press-on nails, glossy and print, for the nights you want your nails to do the talking.",
    "black-gold-rings",
    {
      text: "Black looks sharpest with gold rings and a glossy finish. Keep it short for edge, long for drama.",
      points: ["Pairs with gold and silver", "Statement for parties and concerts", "Monochrome prints add play"],
    },
    [
      "Black nails never go out of style. Our black press-on nails include a glossy dark almond and a monochrome print on a long almond.",
      reusable,
      shipping,
    ],
  ),
  colour(
    "pink",
    "Pink & Mauve",
    (p) => p.colour === "pink",
    "Pink press-on nails from blush to mauve, with florals, glazed finishes and a cat-eye shimmer.",
    "mauve-gold-rings",
    {
      text: "Blush and mauve flatter almost every skin tone. Dustier mauves look polished at work; glazed blush is made for photos.",
      points: ["Soft enough for every day", "Lovely for mehndi and haldi", "Pairs with rose gold"],
    },
    [
      "Pink nails cover everything from barely-there blush to dusky mauve. Our pink press-on nails include florals, a glazed blush and a cat-eye shimmer.",
      reusable,
      shipping,
    ],
  ),
  {
    handle: "colour-blue",
    title: "Blue & Lilac Press-On Nails",
    description: "Blue and lilac press-on nails from Zuve. Our blue and lilac sets are currently sold out.",
    top: "Blue & Lilac",
    bottom: "press-on nails",
    intro: "Icy blues and soft lilacs for when you want something different. Our blue and lilac sets are sold out right now.",
    image: photo("blue-white-bag"),
    parent: colourHub,
    match: () => false,
    empty: {
      title: "Blue and lilac are sold out",
      text: "Our blue and lilac sets have sold out. Join the restock list and we'll let you know when they're back.",
    },
    blocks: [
      { type: "signup", title: "Get the restock alert", text: "We'll tell you as soon as blue and lilac sets are back in stock." },
      bundle,
    ],
    noindex: true,
  },
]

// ---------------------------------------------------------------------------
// Seasonal (CSV 55–62). Permanent URLs; copy stays evergreen between cycles.
// ---------------------------------------------------------------------------

type SeasonalCopy = {
  handle: string
  title: string
  label: string
  description: string
  top: string
  bottom: string
  intro: string
  image: string
  test: (p: Product) => boolean
  band: { lines: [string, string]; text: string; image: string }
  group: string
  seoHeading: string
  seoCopy: string[]
}

function seasonal(s: SeasonalCopy): CollectionDef {
  return {
    handle: s.handle,
    title: s.title,
    description: s.description,
    top: s.top,
    bottom: s.bottom,
    intro: s.intro,
    image: photo(s.image),
    parent: occasionsHub,
    match: s.test,
    sort: "featured",
    blocks: [
      cutoff(s.label),
      { type: "band", lines: s.band.lines, text: s.band.text, image: photo(s.band.image) },
      groupGifting(s.group),
      bundle,
      seo(s.seoHeading, ...s.seoCopy, shipping),
    ],
  }
}

const red = (p: Product) => p.colour === "red" || p.colour === "burgundy"

const seasons: CollectionDef[] = [
  seasonal({
    handle: "karwa-chauth-nails",
    title: "Karwa Chauth Press-On Nails",
    label: "Karwa Chauth",
    description: "Karwa Chauth press-on nails: reds, maroons and festive sets in reusable soft gel, done at home in ten minutes.",
    top: "Karwa Chauth",
    bottom: "nails",
    intro: "Karwa Chauth press-on nails in the reds and maroons the day calls for. Press on in ten minutes on the morning of the fast and keep your hands mehndi-ready all day.",
    image: "red-satin",
    test: (p) => p.occasions.includes("festive") && red(p),
    band: {
      lines: ["Red, gold", "and you"],
      text: "Pair a crimson French or a festive red with your red or maroon outfit and gold bangles. The look is complete before the moon is up.",
      image: "box-set-red-tips",
    },
    group: "family",
    seoHeading: "Karwa Chauth press-on nails, ready in minutes",
    seoCopy: [
      "Karwa Chauth is one of the busiest nail days of the year, and salon slots go fast. Press-on nails let you get a salon finish at home the evening before or the morning of the fast.",
      reusable,
    ],
  }),
  seasonal({
    handle: "diwali-nails",
    title: "Diwali Press-On Nails India",
    label: "Diwali",
    description: "Diwali press-on nails in India: festive reds, chrome and cat-eye soft-gel sets for every puja and party.",
    top: "Diwali",
    bottom: "nails",
    intro: "Diwali press-on nails for every puja, card party and family dinner of the festival week. Reds, chrome and cat-eye shimmer that catch the diya light.",
    image: "flatlay",
    test: (p) => p.occasions.includes("festive"),
    band: {
      lines: ["Light it up", "to the fingertips"],
      text: "Chrome with an ivory lehenga, crimson with a red saree, cat-eye with sequins for the card party. One set per night, switched in minutes.",
      image: "champagne-wine",
    },
    group: "family",
    seoHeading: "Diwali press-on nails for every festival night",
    seoCopy: [
      "Diwali week means several outfits and several events. Press-on nails let you match each one without a salon visit every day, and soft gel looks salon-done in photos.",
      reusable,
    ],
  }),
  seasonal({
    handle: "navratri-nails",
    title: "Navratri Press-On Nails",
    label: "Navratri",
    description: "Navratri press-on nails: festive soft-gel sets for nine nights of garba and dandiya.",
    top: "Navratri",
    bottom: "nails",
    intro: "Navratri press-on nails for nine nights of garba and dandiya. Bright, festive sets that keep up with the dancing.",
    image: "red-clutch",
    test: (p) => p.occasions.includes("festive"),
    band: {
      lines: ["Nine nights", "nine looks"],
      text: "Match your chaniya choli night by night. Short lengths and squoval shapes stay comfortable through hours of dandiya.",
      image: "red-satin",
    },
    group: "garba",
    seoHeading: "Navratri press-on nails that dance all night",
    seoCopy: [
      "Navratri is nine nights of colour. Press-on nails let you switch looks without nine salon visits, and shorter shapes are easier to dance in.",
      reusable,
    ],
  }),
  seasonal({
    handle: "christmas-nails",
    title: "Christmas & Secret Santa Nail Sets",
    label: "Christmas",
    description: "Christmas press-on nails and Secret Santa nail sets: reds, burgundy, pearl and chrome soft-gel sets.",
    top: "Christmas",
    bottom: "& Secret Santa",
    intro: "Christmas press-on nails for parties and an easy Secret Santa gift. Reds, burgundy, pearl and chrome, each set boxed and ready to give.",
    image: "box-set-red-tips",
    test: (p) => red(p) || p.colour === "white" || p.finish.includes("Chrome"),
    band: {
      lines: ["Merry", "and bright"],
      text: "Crimson for the office party, pearl for Christmas Eve, wine for New Year's. A set in its box makes an easy Secret Santa gift.",
      image: "champagne-wine",
    },
    group: "Secret Santa",
    seoHeading: "Christmas nails and Secret Santa gifts",
    seoCopy: [
      "Press-on nails make a thoughtful Secret Santa gift: every set arrives boxed with everything needed to apply it. For a gift, a set with plenty of sizes is the safest choice.",
      reusable,
    ],
  }),
  seasonal({
    handle: "valentines-nails",
    title: "Valentine's Press-On Nails India",
    label: "Valentine's Day",
    description: "Valentine's Day press-on nails in India: reds and pinks in reusable soft gel for date night.",
    top: "Valentine's",
    bottom: "nails",
    intro: "Valentine's press-on nails in reds and pinks, for date night or a night in. Press on in ten minutes, no booking needed.",
    image: "pink-french-sweater",
    test: (p) => p.colour === "red" || p.colour === "pink",
    band: {
      lines: ["Date night", "sorted"],
      text: "A classic red with a little black dress, or blush florals for a brunch date. Both go on in ten minutes.",
      image: "red-clutch",
    },
    group: "galentine's",
    seoHeading: "Valentine's nails, red or pink",
    seoCopy: [
      "Valentine's week is a busy salon week. Press-on nails give you a salon finish at home, in a classic red or a softer pink.",
      reusable,
    ],
  }),
  seasonal({
    handle: "summer-nails",
    title: "Summer & Vacation Press-On Nails",
    label: "your trip",
    description: "Summer and vacation press-on nails: nudes, pinks and pearl in easy lengths, packed in a box that travels.",
    top: "Summer",
    bottom: "& vacation",
    intro: "Summer press-on nails in nudes, pinks and pearl, in lengths that keep up with beach days and airport queues. The box packs flat in a carry-on.",
    image: "ceramic-cup",
    test: (p) => (p.colour === "nude" || p.colour === "pink" || p.colour === "white") && p.length !== "Long",
    band: {
      lines: ["Packed", "and polished"],
      text: "Pack two sets and switch halfway through the trip. Light shades look fresh with linen, white and sun-kissed skin.",
      image: "nude-glass",
    },
    group: "girls' trip",
    seoHeading: "Summer and vacation press-on nails",
    seoCopy: [
      "Holiday nails should be easy. Press-ons travel in their box, go on in minutes and come off when you're home. Shorter lengths are the most practical for swimming and packing.",
      reusable,
    ],
  }),
  {
    ...seasonal({
      handle: "monsoon-nails",
      title: "Monsoon Press-On Nails",
      label: "the rains",
      description: "Monsoon press-on nails: short, practical soft-gel sets and tips for wearing press-ons through the rainy season.",
      top: "Monsoon",
      bottom: "nails",
      intro: "Short, practical sets for the rainy season, plus how to wear press-ons when everything is damp.",
      image: "nude-satin",
      test: (p) => p.length === "Short",
      band: {
        lines: ["Rain-day", "nails"],
        text: "Short squoval and square shapes are the easiest to live with through the monsoon. Deeper shades hide the splashes.",
        image: "burgundy-car",
      },
      group: "monsoon",
      seoHeading: "Wearing press-on nails in the monsoon",
      seoCopy: [
        "Damp weather and wet hands are hard on any manicure. Shorter lengths catch less, and good prep helps the adhesive hold.",
        reusable,
      ],
    }),
    // No humidity-proof claims: the CSV title is kept out of the copy until wear is tested.
    blocks: [
      cutoff("the rains"),
      {
        type: "tips",
        top: "Monsoon",
        bottom: "wear tips",
        items: [
          { title: "Prep on dry hands", text: "Apply indoors on fully dry hands, after wiping each nail with the alcohol pad." },
          { title: "Go shorter", text: "Short lengths catch less on umbrellas, bags and car doors." },
          { title: "Consider glue", text: "Nail glue holds better than tabs if your hands are often wet." },
          { title: "Dry off quickly", text: "Pat your hands dry after washing rather than leaving them damp." },
        ],
      },
      groupGifting("monsoon"),
      bundle,
      seo(
        "Wearing press-on nails in the monsoon",
        "Damp weather and wet hands are hard on any manicure. Shorter lengths catch less, and good prep helps the adhesive hold.",
        reusable,
        shipping,
      ),
    ],
  },
  seasonal({
    handle: "winter-nails",
    title: "Winter Press-On Nails India",
    label: "the season",
    description: "Winter press-on nails in India: burgundy, espresso, black and leopard soft-gel sets for the cold months.",
    top: "Winter",
    bottom: "nails",
    intro: "Winter press-on nails in burgundy, espresso, black and leopard. Deep, glossy shades for wedding season and long nights.",
    image: "lace-glove",
    test: (p) => p.colour === "burgundy" || p.colour === "brown" || p.colour === "black",
    band: {
      lines: ["Deep shades", "cold nights"],
      text: "Wine with a wool coat, espresso with a pashmina, black with velvet. Winter is the season for your darkest sets.",
      image: "leopard-tips-black-jacket",
    },
    group: "wedding-season",
    seoHeading: "Winter nails in deep, glossy shades",
    seoCopy: [
      "Winter is wedding season across India and the time for richer shades. Burgundy, espresso and black look their best against winter fabrics.",
      reusable,
    ],
  }),
]

// ---------------------------------------------------------------------------
// Value, format and audience collections (CSV 63–75)
// ---------------------------------------------------------------------------

const value: CollectionDef[] = [
  {
    handle: "sale",
    title: "Press-On Nails Sale",
    description: "Zuve doesn't run inflated discounts. Our prices stay honest; check back here for genuine offers.",
    top: "Sale",
    bottom: "honest prices only",
    intro: "We don't inflate prices to fake a discount. There's no sale running right now; when there's a genuine offer, it will be here.",
    image: photo("branded-set-velvet"),
    parent: shopAll,
    match: () => false,
    empty: {
      title: "No sale right now",
      text: `Our prices start at ${formatPrice(priceFrom)} and stay honest year-round. For the best value, build a bundle: orders from ${formatPrice(policy.freeShippingFrom)} ship free.`,
    },
    blocks: [
      {
        type: "note",
        top: "Quality",
        bottom: "over hype",
        text: "We'd rather price fairly every day than mark prices up to mark them down. Any saving we show will be against a real price.",
      },
      { type: "signup", title: "Hear about genuine offers", text: `Join the list for ${offers.firstOrder} and first word on real offers.` },
      bundle,
    ],
    noindex: true,
  },
  {
    handle: "last-chance",
    title: "Last Chance Press-On Nails",
    description: "Last-chance press-on nail sets from Zuve. Nothing is being discontinued right now.",
    top: "Last",
    bottom: "chance",
    intro: "Sets we're retiring, so you can grab them one last time. Nothing is being discontinued right now.",
    image: photo("mirror-standards"),
    parent: shopAll,
    match: () => false,
    empty: {
      title: "Nothing is leaving yet",
      text: "There are no last-chance sets right now. When we retire a design, it'll appear here with an honest note on stock.",
    },
    blocks: [
      {
        type: "note",
        top: "Genuine",
        bottom: "stock notes",
        text: "We only say stock is low when it really is. No countdown timers, no 'only 1 left' unless it's true.",
      },
      bundle,
    ],
    noindex: true,
  },
  {
    handle: "under-699",
    title: "Press-On Nails Under ₹699",
    description: `Press-on nails under ₹699: reusable soft-gel sets from ${formatPrice(priceFrom)}, salon-finish for less than one salon visit.`,
    top: "Under ₹699",
    bottom: "salon nails, less",
    intro: `Soft-gel press-on nails from ${formatPrice(priceFrom)}. Every set here costs less than a single salon extension visit, and you can wear it again.`,
    image: photo("champagne-wine"),
    parent: shopAll,
    match: (p) => p.price <= 699,
    sort: "price-asc",
    blocks: [
      {
        type: "note",
        top: "Think in",
        bottom: "cost per wear",
        text: `A salon set costs ${salon.price} per visit. A Zuve set from ${formatPrice(priceFrom)}, worn ${claims.reuse}, works out to about ${formatPrice(Math.round(priceFrom / claims.reuseCount))} a wear.`,
        points: [`Salon: ${salon.price}, ${salon.time}`, `Zuve: from ${formatPrice(priceFrom)}, ${claims.applyTime}`, `Reusable ${claims.reuse}`],
      },
      bundle,
      seo(
        "Affordable press-on nails, without the plastic look",
        "Cheap press-ons often look like plastic. Our sets under ₹699 are the same soft gel as the rest of the range, in salon shapes and finishes.",
        reusable,
        shipping,
      ),
    ],
  },
  {
    handle: "bundle-deals",
    title: "Press-On Nail Bundle Deals",
    description: `Press-on nail bundles from Zuve: pick ${offers.bundle} and reach free shipping from ${formatPrice(policy.freeShippingFrom)}.`,
    top: "Bundle",
    bottom: "deals",
    intro: `Pick ${offers.bundle} and mix moods: one for the week, one for the weekend. Bundle pricing is on its way.`,
    image: photo("branded-set-velvet"),
    parent: shopAll,
    // [CONFIRM] bundle offer value and eligible sets.
    match: () => false,
    empty: {
      title: "Bundle pricing is coming",
      text: `There's no bundle discount yet, but two sets are the easiest way to free shipping from ${formatPrice(policy.freeShippingFrom)}. Build your own in the bundle builder.`,
    },
    blocks: [
      {
        type: "note",
        top: "How",
        bottom: "bundles work",
        text: `Pick ${offers.bundle}. Orders from ${formatPrice(policy.freeShippingFrom)} ship free; below that, shipping is a flat ${formatPrice(policy.flatShipping)}.`,
        points: ["Mix Soft Muse and Dark Siren", "Any shape, any length", "Bundle pricing to be announced"],
      },
      bundle,
    ],
    noindex: true,
  },
  {
    handle: "restocked",
    title: "Back in Stock Press-On Nails",
    description: "Restocked Zuve press-on nail sets, and restock alerts for sold-out favourites.",
    top: "Back in",
    bottom: "stock",
    intro: "Sold-out favourites, back on the shelf. Join the list to hear when the ones you missed return.",
    image: photo("box-set-red-tips"),
    parent: shopAll,
    match: () => false,
    empty: {
      title: "No restocks this week",
      text: "Nothing has come back in yet. Join the restock list and we'll tell you the moment a sold-out set returns.",
    },
    blocks: [
      {
        type: "signup",
        title: "Get restock alerts",
        text: "Tell us your email and we'll message you when sold-out sets like Berry Bloom, Lilac Frost and Sweetheart Szn are back.",
      },
      bundle,
    ],
    noindex: true,
  },
  {
    handle: "30-piece-sets",
    title: "30-Nail Press-On Sets",
    description: "30-nail press-on sets from Zuve: more nails and more sizes per box, in reusable soft gel.",
    top: "30-nail",
    bottom: "sets",
    intro: "Our fullest boxes: 30 soft-gel nails per set, for a closer size match on every finger and spares for later.",
    image: photo("mauve-gold-rings"),
    parent: shopAll,
    match: (p) => p.nails === 30,
    blocks: [
      {
        type: "note",
        top: "What",
        bottom: "you get",
        // [CONFIRM] sizes per 30-nail set from the Shopify metafield.
        text: "Every 30-nail set comes with:",
        points: ["30 soft-gel nails in a range of sizes", ...policy.inTheBox, "Nail glue isn't included"],
      },
      bundle,
      seo(
        "30-piece press-on nail sets",
        "More nails means more sizes, so it's easier to find a close fit on every finger, with spares if one gets lost.",
        reusable,
        shipping,
      ),
    ],
  },
  {
    handle: "15-piece-sets",
    title: "15-Nail Press-On Sets",
    description: "15-nail press-on sets from Zuve: one full set plus spares, in reusable soft gel.",
    top: "15-nail",
    bottom: "sets",
    intro: "One full set plus spares. Our 15-nail boxes cover most of the range, from French tips to deep reds.",
    image: photo("white-french-gold-rings"),
    parent: shopAll,
    match: (p) => p.nails === 15,
    blocks: [
      {
        type: "note",
        top: "What",
        bottom: "you get",
        text: "Every 15-nail set comes with:",
        points: ["15 soft-gel nails in a range of sizes", ...policy.inTheBox, "Nail glue isn't included"],
      },
      bundle,
      seo(
        "15-piece press-on nail sets",
        "A 15-nail set gives you a full manicure with spares. Use the size guide to match a nail to each finger before you apply.",
        reusable,
        shipping,
      ),
    ],
  },
  {
    handle: "office-nails",
    title: "Office & Workwear Press-On Nails",
    description: "Short nude nails for office and work: polished, practical press-on nails in nudes, French tips and deep shades.",
    top: "Office",
    bottom: "& workwear",
    intro: "Short nude nails for office days, plus French tips and deep, glossy shades for client meetings and Friday drinks.",
    image: photo("white-french-black-bag"),
    parent: occasionsHub,
    match: (p) => p.occasions.includes("work") && p.length !== "Long",
    blocks: [
      {
        type: "note",
        top: "Made for",
        bottom: "the workday",
        text: "Short and medium lengths keep typing easy, and nudes, French tips and deep solids look polished in any workplace.",
        points: ["Short and medium lengths only", "Nudes and French tips for client-facing days", "Burgundy and espresso for a little edge"],
      },
      bundle,
      seo(
        "Press-on nails for the office",
        "The best office nails look done without drawing attention. A short nude or a French tip is right for presentations, interviews and long days at a keyboard.",
        reusable,
        shipping,
      ),
    ],
  },
  {
    handle: "brides-and-bridesmaids",
    title: "Brides & Bridesmaids Press-On Nails",
    description: "Bridal press-on nails for brides and bridesmaids: French tips, pearls and reds, with group orders for the bridal party.",
    top: "Brides",
    bottom: "& bridesmaids",
    intro: "Bridal press-on nails for the bride and her whole party: French tips, pearls and reds that match from the haldi to the reception.",
    image: photo("white-silk"),
    parent: occasionsHub,
    match: (p) => p.occasions.includes("bridal"),
    sort: "featured",
    blocks: [
      {
        type: "group",
        title: "Ordering for the bridal party?",
        // [CONFIRM] group pricing.
        text: `Email us with the sets and how many you need, and we'll help coordinate the order. Orders from ${formatPrice(policy.freeShippingFrom)} ship free.`,
      },
      {
        type: "tips",
        top: "Mehndi",
        bottom: "& Sangeet edit",
        items: [
          { title: "Haldi", text: "Soft nudes and pearl: they won't stain-show and they photograph clean." },
          { title: "Mehndi", text: "Florals and blush to sit beside the henna, in a short or medium length." },
          { title: "Sangeet", text: "Cat-eye shimmer and chrome for the dance floor." },
          { title: "Wedding & reception", text: "Crimson French or a festive red, applied with glue for the long day." },
        ],
      },
      bundle,
      seo(
        "Bridal press-on nails for the whole party",
        "Matching nails for the bride and bridesmaids is easier with press-ons: everyone applies their own set at home, and you can switch between functions.",
        reusable,
        shipping,
      ),
    ],
  },
  {
    handle: "kids-nails",
    title: "Press-On Nails for Kids & Girls",
    description: "Zuve doesn't make press-on nails for children yet. Our sets are designed for adults.",
    top: "Kids",
    bottom: "& girls",
    intro: "We don't make a kids range yet. Our sets are sized and designed for adult nails.",
    image: photo("ceramic-cup"),
    parent: shopAll,
    match: () => false,
    empty: {
      title: "No kids range yet",
      text: "Our press-on nails are made for adults. Our Terms require shoppers to be 18 or older, or supervised by a parent or guardian.",
    },
    blocks: [
      {
        type: "note",
        top: "Safety",
        bottom: "first",
        text: "We'll only launch a kids range once the adhesive and sizing are right for younger hands. Until then, please don't apply our sets to children.",
      },
      { type: "signup", title: "Hear if we launch a kids range", text: "Join the list and we'll let you know." },
    ],
    noindex: true,
  },
  {
    handle: "toe-nails",
    title: "Press-On Toe Nails",
    description: "Press-on toe nails from Zuve are coming soon. Shop matching hand sets in the meantime.",
    top: "Toe",
    bottom: "nails",
    intro: "Matching press-on toe nails are on our list. For now, pair a hand set with your pedicure.",
    image: photo("nude-satin"),
    parent: shopAll,
    match: () => false,
    empty: {
      title: "Toe nails are coming soon",
      text: "We don't make press-on toe nails yet. Join the list to hear when they arrive.",
    },
    blocks: [
      {
        type: "rail",
        top: "Pedicure",
        bottom: "pairing",
        slugs: ["toffee-french", "cloud-french", "kiss-me-red", "nude-chrome", "wine-me-up"],
      },
      { type: "signup", title: "Tell me when toe nails launch", text: "Join the list and we'll let you know." },
      bundle,
    ],
    noindex: true,
  },
  {
    handle: "replacement-nails",
    title: "Replacement & Single Press-On Nails",
    description: "Single replacement press-on nails from Zuve are coming soon.",
    top: "Replacement",
    bottom: "nails",
    intro: "Lost one nail? Single replacements are on our list. Every set already includes spare sizes.",
    image: photo("branded-set-velvet"),
    parent: shopAll,
    match: () => false,
    empty: {
      title: "Single nails aren't available yet",
      text: "We can't sell single replacement nails yet. Most sets include more nails than fingers, so check your box for a spare in the right size.",
    },
    blocks: [
      {
        type: "note",
        top: "Which size",
        bottom: "do I need?",
        text: "Hold a nail against the bare one to match it: it should cover your nail from side to side without touching the skin.",
        points: ["Check your box for spares first", "See the Size & Fit Guide", `Arrived damaged? Tell us within ${policy.replacementWindow} with ${policy.replacementProof}`],
      },
      { type: "signup", title: "Hear when single nails launch", text: "Join the list and we'll let you know." },
      bundle,
    ],
    noindex: true,
  },
  {
    handle: "gift-sets",
    title: "Nail Gift Sets",
    description: "Nail gift sets from Zuve: boxed soft-gel press-on nails with everything needed to apply them.",
    top: "Nail",
    bottom: "gift sets",
    intro: "Every Zuve set arrives boxed with everything needed to apply it, so any set makes a gift. Start with our bestsellers.",
    image: photo("branded-set-velvet"),
    parent: { label: "Gifting", href: "/pages/gifting" },
    match: () => true,
    sort: "featured",
    blocks: [
      {
        type: "note",
        top: "Gift",
        bottom: "wrap",
        // [CONFIRM] gift wrap is not offered yet.
        text: "Gift wrap is coming soon. Until then, every set arrives in its own Zuve box.",
      },
      {
        type: "note",
        top: "Not sure",
        bottom: "of their size?",
        text: "Choose a 30-nail set for the widest range of sizes, or a softer shape like almond or oval that suits most hands.",
        points: ["30-nail sets give the most sizes", "Almond and oval suit most hands", "Nudes and French tips suit any style"],
      },
      bundle,
      seo(
        "Press-on nail gift sets in India",
        "A boxed set of press-on nails is an easy, personal gift for birthdays, festivals and Secret Santa. Each set includes adhesive tabs, a file, a cuticle stick and a prep wipe.",
        shipping,
      ),
    ],
  },
]

export const collections: CollectionDef[] = [
  ...core,
  ...shapes,
  ...lengths,
  ...finishes,
  ...moodCollections,
  ...occasions,
  ...accessoriesAndDrops,
  ...colours,
  ...seasons,
  ...value,
]

export function getCollection(handle: string) {
  return collections.find((collection) => collection.handle === handle)
}
