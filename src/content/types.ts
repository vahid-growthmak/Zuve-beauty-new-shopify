// Shapes of the content that the page templates render. Copy lives in the
// sibling files (collections.ts, journal.ts, guides.ts …); figures come from
// src/config/policies.ts so they stay consistent (Report 1 Z-12).

import type { Product } from "@/config/products"

export type Link = { label: string; href: string }
export type Faq = { q: string; a: string }
export type Section = { heading: string; paragraphs: string[]; list?: string[] }
export type Table = { caption: string; columns: string[]; rows: string[][]; note?: string }

/** Page-specific blocks on a collection page, rendered below the product grid in order. */
export type CollectionBlock =
  /** Explainers and notes: shape explainer, colour styling note, value framing, what you get, offer terms, safety, stock and size notes. */
  | { type: "note"; top: string; bottom: string; text: string; points?: string[] }
  /** Pinned full-bleed photo band: mood editorial, outfit pairing, occasion styling. */
  | { type: "band"; lines: [string, string]; text: string; image: string; link?: Link }
  /** Numbered tips in cards: long-event tips, Mehndi & Sangeet edit notes. */
  | { type: "tips"; top: string; bottom: string; items: { title: string; text: string }[] }
  /** Delivery cut-off banner. No dates until the client confirms them, so the copy explains shipping times. */
  | { type: "cutoff"; event: string; text: string }
  /** Group, bridal party and gifting orders (email CTA). */
  | { type: "group"; title: string; text: string }
  /** Drop or restock alert sign-up. */
  | { type: "signup"; title: string; text: string }
  /** A curated product rail by slug. */
  | { type: "rail"; top: string; bottom: string; slugs: string[] }
  | { type: "findMySet" }
  | { type: "bundle" }
  /** Longer SEO copy at the foot of the page. */
  | { type: "seo"; heading: string; paragraphs: string[] }

export type CollectionDef = {
  handle: string
  /** <title> text, without the "| Zuve Beauty" suffix. */
  title: string
  description: string
  /** Two-part heading: uppercase sans line, then italic serif line. */
  top: string
  bottom: string
  intro: string
  image: string
  /** Breadcrumb parent (defaults to Shop All). */
  parent?: Link
  match: (product: Product) => boolean
  /** Default sort. "featured" keeps catalogue order with bestsellers first. */
  sort?: "featured" | "newest" | "price-asc"
  /** Shown instead of the grid when nothing in stock matches (kids, toe nails, accessories…). */
  empty?: { title: string; text: string }
  blocks: CollectionBlock[]
  /** Not in sitemap.xml or search results (e.g. empty placeholders). */
  noindex?: boolean
}

export type Article = {
  slug: string
  title: string
  description: string
  /** ISO date, YYYY-MM-DD. */
  date: string
  readMinutes: number
  category: string
  image: string
  intro: string
  sections: Section[]
  table?: Table
  /** Product slugs for the "shop this article" callouts. */
  products: string[]
  faqs: Faq[]
  /** Related article slugs. */
  related: string[]
}

export type Guide = {
  /** Handle under /pages/. */
  handle: string
  title: string
  description: string
  top: string
  bottom: string
  intro: string
  image: string
  /** Numbered visual steps. */
  steps: { title: string; text: string }[]
  sections: Section[]
  table?: Table
  /** Product slugs for "Shop the guide". */
  products: string[]
  /** Related guide handles. */
  related: string[]
  faqs: Faq[]
}

export type FaqCategory = { title: string; items: Faq[] }

export type PolicyDoc = {
  /** Handle under /policies/. */
  handle: string
  title: string
  description: string
  /** Short plain-language summary points shown first. */
  summary: string[]
  sections: Section[]
  /** True when the full legal text still has to come from the client. */
  pendingLegalText?: boolean
}

export type CityPage = {
  /** Handle under /pages/, e.g. press-on-nails-bangalore. */
  handle: string
  city: string
  title: string
  description: string
  intro: string
  metro: boolean
  image: string
  faqs: Faq[]
}

export type KeywordLanding = {
  handle: string
  title: string
  description: string
  top: string
  bottom: string
  intro: string
  image: string
  whatAre: Section
  whySoftGel: Section
  /** Salon vs cheap press-ons vs Zuve, brand-verified figures only. */
  table: Table
  faqs: Faq[]
}
