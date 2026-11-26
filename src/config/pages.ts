import type { Metadata } from "next"

// Metadata for the hand-built pages in 05_Zuve_Sitemap_v2.csv. Content-driven
// pages carry their own titles: collections (src/content/collections.ts),
// guides, city and keyword landings, journal articles, policies and products.

type PageSpec = {
  title: string
  description: string
  /** Utility pages that should stay out of search results and the sitemap. */
  noindex?: boolean
}

export const pages = {
  // The home title is used as-is, without the "| Zuve Beauty" suffix.
  "/": {
    title: "Zuve Beauty | Reusable Soft-Gel Press-On Nails",
    description:
      "Reusable soft-gel press-on nails, designed in India for every mood. Salon-quality nails in under ten minutes, with free shipping from ₹1,500.",
  },
  "/pages/occasions": {
    title: "Press-On Nails for Every Occasion",
    description: "Press-on nails for Diwali, Karwa Chauth, weddings, work and nights out, with an order-by calculator so your set arrives in time.",
  },
  "/pages/nail-school": {
    title: "Nail School: Press-On Nail Guides",
    description: "How to size, apply, remove and reuse press-on nails, plus how they compare with salon extensions. Guides and tutorials from Zuve.",
  },
  "/pages/reviews": {
    title: "Reviews",
    description: "Real reviews of Zuve press-on nails from real orders. We never invent reviews or ratings.",
  },
  "/pages/about-us": {
    title: "Our Story",
    description: "Zuve is an Indian press-on nail brand from Kerala and Bangalore making reusable soft-gel sets. Our story, values and business details.",
  },
  "/pages/find-my-set": {
    title: "Find My Set: Press-On Nail Quiz",
    description: "Answer four quick questions about your occasion, mood, length and shape, and we’ll match you to a Zuve press-on set.",
  },
  "/pages/build-your-bundle": {
    title: "Build a Bundle",
    description: "Mix any two Zuve press-on sets in any mood, and get closer to free shipping from ₹1,500.",
  },
  "/pages/shop-the-feed": {
    title: "Shop the Feed",
    description: "Shop the Zuve Instagram feed: tap a photo to shop the press-on set in it.",
  },
  "/pages/gifting": {
    title: "Press-On Nail Gifts",
    description: "Press-on nails make an easy gift: every set includes a range of sizes and everything needed to apply it. Group and bridesmaid orders welcome.",
  },
  "/pages/faq": {
    title: "FAQ",
    description: "Answers on fit, wear time, application, delivery, cash on delivery and replacements for Zuve press-on nails.",
  },
  "/pages/contact": {
    title: "Contact",
    description: "Contact Zuve Beauty by email or phone for help with sizing, orders, replacements and group orders.",
  },
  "/pages/track-order": {
    title: "Track Your Order",
    description: "Track your Zuve order with the tracking number from your shipping email.",
    noindex: true,
  },
  "/pages/wishlist": { title: "Wishlist", description: "Your saved Zuve press-on sets.", noindex: true },
  "/search": { title: "Search", description: "Search Zuve press-on nails by name, colour, shape or finish.", noindex: true },
  "/cart": { title: "Your Bag", description: "Your Zuve bag.", noindex: true },
  "/account": { title: "Account", description: "Your Zuve orders and account.", noindex: true },
} satisfies Record<string, PageSpec>

export type PagePath = keyof typeof pages

export function getPage(path: PagePath): PageSpec {
  return pages[path]
}

export function isPagePath(path: string): path is PagePath {
  return path in pages
}

/** Handles of the hand-built /pages/* entries. */
export function pageHandles() {
  return (Object.keys(pages) as PagePath[]).filter((path) => path.startsWith("/pages/")).map((path) => path.slice("/pages/".length))
}

/** Static-page metadata: title, self-canonical URL, and noindex for utility pages. */
export function pageMetadata(path: PagePath): Metadata {
  const page = getPage(path)
  return {
    title: path === "/" ? { absolute: page.title } : page.title,
    description: page.description,
    alternates: { canonical: path },
    robots: page.noindex ? { index: false, follow: true } : undefined,
  }
}
