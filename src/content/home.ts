// Homepage copy, one export per section of 05_Zuve_Sitemap_v2.csv (page 1).
// Brand lines and figures come from Report 2; hooks from Report 3 §3.2.
// Figures are pulled from src/config/policies.ts so they stay consistent.
// Never add review quotes, ratings or press claims the brand doesn't have.

import { claims, formatPrice, offers, policy, priceFrom, salon } from "@/config/policies"

const photo = (name: string) => `/images/photos/${name}.jpg`

/** 1.2 Hero: brand voice + salon-replacement promise, one solid CTA, one text link. */
export const hero = {
  heading: { first: "Soft today.", second: "Bold tomorrow." },
  promise: `Salon-quality soft-gel press-ons in ${claims.applyTime}. No salon, no drilling. From ${formatPrice(priceFrom)}.`,
  primary: { label: "Shop Bestsellers", href: "/collections/bestsellers" },
  secondary: { label: "Find My Set", href: "/pages/find-my-set" },
  word: "ZUVE BEAUTY",
  poster: "/video/zuve-intro-poster.jpg",
}

/** 1.4 Bestsellers rail. */
export const bestsellersRail = {
  top: "Bestsellers",
  bottom: "start here",
  link: { label: "Shop all bestsellers", href: "/collections/bestsellers" },
}

/** 1.5 Shop by shape & length. */
export const shapes = {
  italic: "Shop by",
  top: "Shape & length",
  text: "Five shapes and three lengths, from barely-there short to full-drama long. Pick the silhouette that suits your hands and your day.",
  image: { src: photo("almond-french-drive"), alt: "Almond French-tip press-on nails on a steering wheel" },
}

/** 1.6 Soft Muse vs Dark Siren. */
export const moodsIntro = { top: "Pick your mood", bottom: "Soft Muse or Dark Siren" }

/** 1.7 Salon vs Zuve comparison (brand-verified figures only). */
export const comparison = {
  top: "Salon vs Zuve",
  bottom: "You’ve seen the bill",
  image: { src: photo("floating-nail"), alt: "" },
  cards: [
    {
      label: "Salon extensions",
      price: salon.price,
      unit: "per visit",
      text: "A new salon set, every single time you want new nails.",
      points: [`${salon.time} plus travel and booking`, "Drilling, filing and chemical removal", "Limited to the salon’s designs", "Not reusable"],
      href: "/pages/press-on-nails-vs-nail-extensions",
      tone: "white",
    },
    {
      label: "Cheap press-ons",
      price: "Low upfront",
      unit: "",
      text: "Quick to put on, but they often look like plastic.",
      points: ["Quick to apply", "Often look plastic", "Fit and finish vary", "Sometimes reusable"],
      href: "/pages/press-on-nails-vs-nail-extensions",
      tone: "cloud",
    },
    {
      label: "Zuve soft gel",
      price: `From ${formatPrice(priceFrom)}`,
      unit: `about ${formatPrice(Math.round(priceFrom / claims.reuseCount))} a wear`,
      text: "Salon shapes and finishes in soft gel, done at home.",
      points: [`Done in ${claims.applyTime} at home`, "Adhesive tabs, soak-off removal", "Soft gel, salon shapes and finishes", `Reusable ${claims.reuse}`],
      href: "/collections/bestsellers",
      tone: "slate",
    },
  ],
} as const

/** 1.8 Occasion tiles, seasonal lead edit first (Diwali is the current peak). */
export const occasions = {
  top: "Occasions",
  bottom: "Dressed for every moment",
  link: { label: "All occasions", href: "/pages/occasions" },
  items: [
    {
      name: "The Festive Edit",
      text: "Rich reds, chrome and a little shine for Diwali, Karwa Chauth and every celebration in between.",
      href: "/collections/festive-edit",
      cta: "Shop the Festive Edit",
      image: photo("flatlay"),
    },
    {
      name: "Bridal",
      text: "Soft nudes, pearls and French tips for the bride, the mehndi and the whole bridal party.",
      href: "/collections/occasion-bridal",
      cta: "Shop bridal",
      image: photo("white-silk"),
    },
    {
      name: "Party",
      text: "Deep reds and glossy burgundies that hold their own under the lights.",
      href: "/collections/occasion-party",
      cta: "Shop party",
      image: photo("red-clutch"),
    },
    {
      name: "Everyday",
      text: "Easy shades and comfortable lengths that keep up with errands, coffee and everything after.",
      href: "/collections/occasion-everyday",
      cta: "Shop everyday",
      image: photo("blue-white-bag"),
    },
    {
      name: "Work",
      text: "Polished, practical lengths for presentations, meetings and the long drive home.",
      href: "/collections/occasion-work",
      cta: "Shop work",
      image: photo("burgundy-car"),
    },
  ],
}

/** 1.9 How it works: four steps around the oval media. */
export const howItWorks = {
  heading: ["Salon nails in", "ten minutes. No salon."],
  text: "Everything you need is in the box: nails, adhesive tabs, a file, a cuticle stick and a prep wipe.",
  accent: "how it works",
  // [CONFIRM] Swap for the 15-second real application video when it's shot (sitemap 1.9).
  media: { image: photo("white-french-black-bag"), alt: "Hands wearing white French-tip press-on nails", video: null as string | null },
  steps: [
    { icon: "sparkles", title: "01 Prep", text: "Push back your cuticles, buff lightly and wipe each nail with the alcohol pad." },
    { icon: "ruler", title: "02 Size", text: "Match a nail to each finger. The size guide shows you how." },
    { icon: "press", title: "03 Stick", text: "Press an adhesive tab onto your natural nail, or use nail glue for longer wear." },
    { icon: "check", title: "04 Press", text: "Press from cuticle to tip and hold firmly for a few seconds. Done." },
  ],
  links: [
    { label: "Full application guide", href: "/pages/how-to-apply-press-on-nails" },
    { label: "Find your size", href: "/pages/nail-size-guide" },
  ],
} as const

/** 1.10 Bundle offer: "any 2". [CONFIRM] bundle price with the client. */
export const bundle = {
  aside: `Two sets are the easiest way to reach free shipping, which starts at ${formatPrice(policy.freeShippingFrom)}.`,
  lines: ["Mix any two", "match any mood"],
  statement: "One for the week. One for the weekend.",
  feature: {
    before: "Mood changes,",
    italic: "standards",
    after: "don’t.",
    text: "Pair a Soft Muse nude for workdays with a Dark Siren red for Saturday night. Build a bundle of any two sets and switch whenever the mood does.",
  },
  closing: { italic: "Every shade", rest: "of your femininity." },
  cta: { label: "Build a bundle", href: "/pages/build-your-bundle" },
  image: { src: photo("red-satin"), alt: "Hand with gold rings resting on red satin" },
  offer: offers.bundle,
}

/** 1.11 Reviews & UGC. No fabricated counts: honest until Judge.me reviews arrive. */
export const reviews = {
  top: "Reviews",
  bottom: "Real hands, real words",
  text: "Zuve launched in February 2026, so our reviews are just getting started. Every review you’ll see here comes from a real order. We’ll never invent one.",
  links: [
    { label: "Read reviews", href: "/pages/reviews" },
    { label: "Share your set on Instagram", href: "https://www.instagram.com/zuve.beauty/", external: true },
  ],
}

/** 1.12 Founder note. [CONFIRM] founder names and photography (sitemap open items). */
export const founder = {
  top: "A note from",
  bottom: "our founders",
  paragraphs: [
    "Zuve began with a frustration every salon regular knows: extensions that cost too much, take too long and can’t be worn twice.",
    "We believe you shouldn’t have to choose between convenience and quality. So we made soft-gel press-ons that look salon-done, go on in minutes and come off without the damage, designed for Indian nail sizes and for every version of you.",
  ],
  signoff: "The Zuve founders",
  place: "Kerala & Bangalore",
  link: { label: "Read our story", href: "/pages/about-us" },
  image: { src: photo("mirror-standards"), alt: "Mirror reading “Change your nails. Not your standards.”" },
}

/** 1.13 New In rail. */
export const newInRail = {
  first: "New",
  second: "In",
  text: "The latest drop, straight from the studio. Follow along on Instagram to hear first.",
  link: { label: "Shop New In", href: "/collections/new-in" },
  image: photo("lover-girl-edit"),
}

/** 1.14 Nail School teaser + top FAQs (max 5, Report 1 Z-26). */
export const nailSchool = {
  top: "Nail School",
  bottom: "Learn the ritual",
  link: { label: "View All", href: "/pages/nail-school" },
  guides: [
    {
      title: "How to apply press-on nails",
      text: "Prep, size and press: the steps to a set that looks salon-done and stays put.",
      href: "/pages/how-to-apply-press-on-nails",
      image: photo("leopard-tips-black-jacket"),
    },
    {
      title: "How to remove and reuse your set",
      text: "Take your nails off without damage, clean them up and store them for next time.",
      href: "/pages/how-to-reuse-press-on-nails",
      image: photo("branded-set-velvet"),
    },
  ],
  faqTitle: { top: "Questions", bottom: "answered" },
  faqLink: { label: "All FAQs", href: "/pages/faq" },
}

export const homeFaqs = [
  {
    q: "Will they fit my nails?",
    a: "Every set comes in a range of sizes, designed for Indian nail sizes. Match one to each finger with our Size & Fit Guide, or send us a photo and we’ll help you choose.",
  },
  {
    q: "How long do they last, and can I reuse them?",
    a: `With the adhesive tabs in the box, expect about ${claims.wearWithTabs} of wear; nail glue holds longer. Remove them gently and you can wear the same set again, ${claims.reuse}.`,
  },
  {
    q: "How do I take them off without damaging my nails?",
    a: "Soak your fingertips in warm, soapy water for a few minutes, then ease the edges up with the cuticle stick. Never pull or pry. Clean off the adhesive and store the nails in their box.",
  },
  {
    q: "When will my order arrive? Is cash on delivery available?",
    a: `Orders are processed in ${policy.processing} and delivered in ${policy.delivery}. Cash on delivery is available for a ${formatPrice(policy.codFee)} handling fee, and orders from ${formatPrice(policy.freeShippingFrom)} ship free.`,
  },
  {
    q: "What if my set arrives damaged?",
    a: `Tell us within ${policy.replacementWindow} of delivery with ${policy.replacementProof} and we’ll replace it. For hygiene reasons we can’t accept returns on opened sets.`,
  },
]

/** 1.15 Instagram / Shop the Feed. */
export const follow = {
  top: "Follow us",
  link: { label: "Shop the feed", href: "/pages/shop-the-feed" },
  images: [
    { src: photo("nude-satin"), alt: "Nude press-on nails on satin" },
    { src: photo("leopard-print"), alt: "Leopard-print almond nails" },
    { src: photo("nude-glass"), alt: "Nude French-tip nails holding a glass" },
    { src: photo("champagne-wine"), alt: "Deep red nails holding a champagne glass" },
    { src: photo("mauve-gold-rings"), alt: "Mauve almond nails with gold rings" },
    { src: photo("gold-chrome-satin"), alt: "Chrome nude nails on satin" },
    { src: photo("black-gold-rings"), alt: "Glossy black nails with gold rings" },
  ],
}

/** 1.16 WhatsApp + email capture. */
export const capture = {
  label: "Join the inner circle",
  headline: offers.firstOrder,
  text: "Be first to hear about new drops, restocks and festive order-by dates.",
  image: { src: photo("floating-nails-logo"), alt: "" },
}
