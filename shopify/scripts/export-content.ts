/*
 * Export the Next.js content into Shopify's data model (migration guide §7).
 *
 *   npm run export      (from shopify/; tsx resolves the repo's `@/` imports)
 *
 * Reads the single sources of truth in src/config and src/content and writes:
 *   data/products.json     products, variants, tags, metafields, image files
 *   data/collections.json  smart rules (derived and verified) or manual members
 *   data/pages.json        Shopify pages + metafields (hand-built, guides, cities, landing, reserved)
 *   data/articles.json     blog "news" (Journal) articles + metafields
 *   data/policies.json     the four legal policies (literal figures)
 *   data/menus.json        main-menu + footer menus
 *   data/redirects.json    URL redirects
 *   data/files.json        every image/video to upload to Shopify Files
 *   theme/templates/collection.<handle>.json  one per collection with page blocks
 *
 * See shopify/CONTRACT.md for the shape of everything written here.
 */
import { existsSync, mkdirSync, readFileSync, readdirSync, unlinkSync, writeFileSync } from "node:fs"
import { dirname, join, resolve } from "node:path"
import { fileURLToPath } from "node:url"

import { pages as pageSpecs } from "@/config/pages"
import { claims, formatPrice, offers, policy, priceFrom, salon } from "@/config/policies"
import { bestsellers, latestDrop, moods, products, type Product } from "@/config/products"
import { footerColumns, legalNav, mainNav, siteConfig } from "@/config/site"
import { cityPages } from "@/content/cities"
import { collections } from "@/content/collections"
import { guides } from "@/content/guides"
import { articles } from "@/content/journal"
import { pressOnNailsIndia } from "@/content/landing"
import { policyDocs } from "@/content/policies-content"
import type { CollectionBlock, CollectionDef, Faq, Section } from "@/content/types"

const here = dirname(fileURLToPath(import.meta.url))
const shopifyDir = resolve(here, "..")
const repoDir = resolve(shopifyDir, "..")
const dataDir = join(shopifyDir, "data")
const templatesDir = join(shopifyDir, "theme", "templates")
const assetsDir = join(shopifyDir, "theme", "assets")
mkdirSync(dataDir, { recursive: true })

const warnings: string[] = []
const warn = (message: string) => warnings.push(message)

// ---------------------------------------------------------------------------
// Helpers
// ---------------------------------------------------------------------------

const PRODUCT_TYPE = "Press-On Nails"
const VENDOR = siteConfig.name

const handleize = (value: string) =>
  value
    .toLowerCase()
    .normalize("NFKD")
    .replace(/[̀-ͯ]/g, "")
    .replace(/&/g, " and ")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "")

const capitalise = (value: string) => value.charAt(0).toUpperCase() + value.slice(1)

const escapeHtml = (value: string) => value.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;")

/** `/images/photos/red-satin.jpg` → `red-satin.jpg` (theme asset + Files filename). */
const assetName = (path: string) => path.split("/").pop()!

const photoPath = (path: string) => {
  const file = join(repoDir, "public", path.replace(/^\//, ""))
  if (!existsSync(file)) warn(`Missing image file: ${path}`)
  if (!existsSync(join(assetsDir, assetName(path)))) warn(`Image not in theme/assets: ${assetName(path)}`)
  return file
}

type Metafield = { namespace: string; key: string; type: string; value: string }
const mf = (key: string, type: string, value: unknown, namespace = "custom"): Metafield | null => {
  if (value === undefined || value === null || value === "") return null
  if (Array.isArray(value) && value.length === 0) return null
  const serialised = typeof value === "string" ? value : JSON.stringify(value)
  return { namespace, key, type, value: serialised }
}
const compact = <T>(list: (T | null | undefined | false)[]) => list.filter(Boolean) as T[]
const text = (key: string, value?: string) => mf(key, "single_line_text_field", value)
const multiline = (key: string, value?: string) => mf(key, "multi_line_text_field", value)
const json = (key: string, value: unknown) => mf(key, "json", value)
const hidden = (noindex?: boolean) => (noindex ? mf("hidden", "number_integer", "1", "seo") : null)

// ---------------------------------------------------------------------------
// Policy tokens (theme snippet `policy-text` fills them from Theme settings).
// Only figures that can mean one thing are tokenised. "₹100" is both the COD fee
// and flat shipping, so it stays literal. Product descriptions, SEO fields and
// legal policies are never tokenised (they're read outside the theme).
// ---------------------------------------------------------------------------

const metroDelivery = `${policy.deliveryDays.metro[0]}–${policy.deliveryDays.metro[1]} business days`
const inTheBox = policy.inTheBox.join(", ").toLowerCase()
const perWear = formatPrice(Math.round(priceFrom / claims.reuseCount))

const tokenRules: [RegExp, string][] = [
  [new RegExp(escapeRe(policy.delivery), "g"), "[delivery]"],
  [new RegExp(escapeRe(policy.processing), "g"), "[processing]"],
  [new RegExp(escapeRe(metroDelivery), "g"), "[metro_delivery]"],
  [new RegExp(escapeRe(formatPrice(policy.freeShippingFrom)), "g"), "[free_shipping_from]"],
  [new RegExp(escapeRe(claims.applyTime), "g"), "[apply_time]"],
  [new RegExp(escapeRe(claims.wearWithTabs), "g"), "[wear_time]"],
  [new RegExp(escapeRe(claims.reuse), "g"), "[reuse]"],
  [new RegExp(escapeRe(offers.firstOrder), "g"), "[first_order_offer]"],
  [new RegExp(escapeRe(offers.bundle), "g"), "[bundle_offer]"],
  [new RegExp(escapeRe(policy.replacementProof), "g"), "[replacement_proof]"],
  [new RegExp(`within ${escapeRe(policy.replacementWindow)}`, "g"), "within [replacement_window]"],
  [new RegExp(escapeRe(policy.paymentGateway), "g"), "[payment_gateway]"],
  [new RegExp(escapeRe(salon.price), "g"), "[salon_price]"],
  [new RegExp(escapeRe(salon.time), "g"), "[salon_time]"],
  [new RegExp(escapeRe(inTheBox), "g"), "[in_the_box]"],
  [new RegExp(`([Ff]rom) ${escapeRe(formatPrice(priceFrom))}`, "g"), "$1 [price_from]"],
  [new RegExp(`${escapeRe(perWear)}(?= (?:a|per) wear)`, "g"), "[price_per_wear]"],
  [new RegExp(escapeRe(siteConfig.email), "g"), "[email]"],
  [new RegExp(escapeRe(siteConfig.instagram.handle), "g"), "[instagram]"],
]
const tokenCounts = new Map<string, number>()

function escapeRe(value: string) {
  return value.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")
}

function tokenize(value: string): string
function tokenize(value: string | undefined): string | undefined
function tokenize(value: string | undefined) {
  if (!value) return value
  let out = value
  for (const [re, token] of tokenRules) {
    out = out.replace(re, (...args) => {
      tokenCounts.set(token.replace("$1 ", ""), (tokenCounts.get(token.replace("$1 ", "")) ?? 0) + 1)
      return token.replace("$1", args[1] ?? "")
    })
  }
  return out
}

const tokenizeDeep = <T>(value: T): T => JSON.parse(JSON.stringify(value), (_k, v) => (typeof v === "string" ? tokenize(v) : v))

const sectionsHtml = (sections: Section[]) =>
  sections
    .map((section) =>
      [
        `<h2>${escapeHtml(tokenize(section.heading))}</h2>`,
        ...section.paragraphs.map((p) => `<p>${escapeHtml(tokenize(p))}</p>`),
        section.list?.length ? `<ul>${section.list.map((li) => `<li>${escapeHtml(tokenize(li))}</li>`).join("")}</ul>` : "",
      ].join(""),
    )
    .join("")

const faqsJson = (faqs: Faq[]) => faqs.map((f) => ({ q: tokenize(f.q), a: tokenize(f.a) }))

// ---------------------------------------------------------------------------
// Files to upload (products, collection images, article images, hero film)
// ---------------------------------------------------------------------------

type FileSpec = { filename: string; path: string; alt: string; contentType: "IMAGE" | "VIDEO" }
const files = new Map<string, FileSpec>()
const addFile = (path: string, alt: string, contentType: FileSpec["contentType"] = "IMAGE") => {
  const filename = assetName(path)
  if (!files.has(filename)) files.set(filename, { filename, path: photoPath(path), alt, contentType })
  return filename
}

// ---------------------------------------------------------------------------
// Products
// ---------------------------------------------------------------------------

const bestsellerSlugs = bestsellers(products.length).map((p) => p.slug)
const finishFamilies = ["French", "Cat-eye", "Chrome", "Floral", "Solid", "Shimmer", "Animal print", "Glazed", "Embellished"]

/** Tags drive the smart collections (contract: namespaced, handleized). */
function productTags(p: Product) {
  const families = finishFamilies.filter((family) => (family === "Solid" ? p.finish === "Solid" : p.finish.includes(family)))
  return [
    `mood:${p.mood}`,
    `shape:${handleize(p.shape)}`,
    `length:${handleize(p.length)}`,
    ...(families.length ? families : [p.finish]).map((f) => `finish:${handleize(f)}`),
    `colour:${p.colour}`,
    ...p.occasions.map((o) => `occasion:${o}`),
    `nails:${p.nails}`,
    `drop:${p.added}`,
    ...(p.added === latestDrop ? ["new-in"] : []),
    ...(bestsellerSlugs.slice(0, 8).includes(p.slug) ? ["bestseller"] : []),
  ]
}

const tagsBySlug = new Map(products.map((p) => [p.slug, productTags(p)]))

// Created oldest drop first, and within a drop in reverse catalogue order, so
// Shopify's "Newest" (CREATED_DESC) reproduces the Next.js newest-first sort.
const creationOrder = [...products]
  .map((p, i) => ({ p, i }))
  .sort((a, b) => a.p.added.localeCompare(b.p.added) || b.i - a.i)
  .map(({ p }) => p)

const productData = creationOrder.map((p) => {
  const gallery = [...new Set(p.gallery.length ? p.gallery : [p.image])]
  return {
    handle: p.slug,
    title: p.name,
    descriptionHtml: `<p>${escapeHtml(p.blurb)}</p>`,
    productType: PRODUCT_TYPE,
    vendor: VENDOR,
    status: "ACTIVE",
    tags: tagsBySlug.get(p.slug),
    price: p.price.toFixed(2),
    sku: `ZUVE-${p.slug.toUpperCase()}`,
    seo: {
      // Long, descriptive SEO title; the page itself shows the short name (Report 1 Z-19).
      title: `${p.name} Reusable Soft-Gel Press-On Nails, ${p.length} ${p.shape}, ${p.nails} Pc`,
      description: `${p.blurb} ${p.nails} reusable soft-gel press-on nails, ${formatPrice(p.price)}. Free shipping from ${formatPrice(policy.freeShippingFrom)}.`,
    },
    images: gallery.map((src, i) => ({
      file: addFile(src, `${p.name} press-on nails`),
      alt: `${p.name} press-on nails, photo ${i + 1} of ${gallery.length}`,
    })),
    metafields: compact<Metafield>([
      text("mood", moods[p.mood].name),
      text("shape", p.shape),
      text("length", p.length),
      text("finish", p.finish),
      text("colour", capitalise(p.colour)),
      mf("occasions", "list.single_line_text_field", p.occasions.map(capitalise)),
      mf("nails", "number_integer", String(p.nails)),
      p.sizes ? mf("sizes", "number_integer", String(p.sizes)) : null,
      text("blurb", p.blurb),
      text("added", p.added),
    ]),
  }
})

// ---------------------------------------------------------------------------
// Collections: derive smart rules and verify them against def.match
// ---------------------------------------------------------------------------

type Rule = { column: "TAG" | "TYPE" | "VARIANT_PRICE"; relation: "EQUALS" | "NOT_EQUALS" | "LESS_THAN" | "GREATER_THAN"; condition: string }
type RuleSet = { appliedDisjunctively: boolean; rules: Rule[] }

const allTags = [...new Set(products.flatMap((p) => tagsBySlug.get(p.slug)!))].sort()
const prices = [...new Set(products.map((p) => p.price))].sort((a, b) => a - b)

const ruleMatches = (rule: Rule, p: Product) => {
  const tags = tagsBySlug.get(p.slug)!
  switch (rule.column) {
    case "TAG":
      return rule.relation === "EQUALS" ? tags.includes(rule.condition) : !tags.includes(rule.condition)
    case "TYPE":
      return rule.condition === PRODUCT_TYPE
    case "VARIANT_PRICE":
      return rule.relation === "LESS_THAN" ? p.price < Number(rule.condition) : p.price > Number(rule.condition)
  }
}
const ruleSetMatches = (set: RuleSet, p: Product) =>
  set.appliedDisjunctively ? set.rules.some((r) => ruleMatches(r, p)) : set.rules.every((r) => ruleMatches(r, p))

const sameSet = (a: string[], b: Set<string>) => a.length === b.size && a.every((x) => b.has(x))

/** How well a tag describes the collection handle, to choose between equal rules. */
const relevance = (handle: string, tag: string) => {
  const [ns, value = ns] = tag.includes(":") ? tag.split(":") : [tag, tag]
  return (handle.includes(value) ? 2 : 0) + (handle.includes(ns) ? 1 : 0)
}

function deriveRuleSet(handle: string, members: Set<string>): { ruleSet: RuleSet; tier: string } | null {
  const tag = (condition: string, relation: Rule["relation"] = "EQUALS"): Rule => ({ column: "TAG", relation, condition })
  const tries: { tier: string; set: RuleSet; score: number }[] = []
  const test = (tier: string, set: RuleSet, score = 0) => {
    const selected = products.filter((p) => ruleSetMatches(set, p)).map((p) => p.slug)
    if (sameSet(selected, members)) tries.push({ tier, set, score })
  }
  const best = () => {
    tries.sort((a, b) => b.score - a.score)
    return tries.length ? { ruleSet: tries[0].set, tier: tries[0].tier } : null
  }

  for (const t of allTags) test("tag", { appliedDisjunctively: false, rules: [tag(t)] }, relevance(handle, t))
  if (tries.length) return best()

  test("type", { appliedDisjunctively: false, rules: [{ column: "TYPE", relation: "EQUALS", condition: PRODUCT_TYPE }] })
  if (tries.length) return best()

  for (const price of prices) {
    test("price", { appliedDisjunctively: false, rules: [{ column: "VARIANT_PRICE", relation: "LESS_THAN", condition: String(price + 1) }] })
    test("price", { appliedDisjunctively: false, rules: [{ column: "VARIANT_PRICE", relation: "GREATER_THAN", condition: String(price - 1) }] })
  }
  if (tries.length) return best()

  for (let i = 0; i < allTags.length; i++)
    for (let j = i + 1; j < allTags.length; j++)
      test("tag AND tag", { appliedDisjunctively: false, rules: [tag(allTags[i]), tag(allTags[j])] }, relevance(handle, allTags[i]) + relevance(handle, allTags[j]))
  if (tries.length) return best()

  for (let i = 0; i < allTags.length; i++)
    for (let j = i + 1; j < allTags.length; j++) {
      test("tag OR tag", { appliedDisjunctively: true, rules: [tag(allTags[i]), tag(allTags[j])] })
      for (let k = j + 1; k < allTags.length; k++)
        test("tag OR tag OR tag", { appliedDisjunctively: true, rules: [tag(allTags[i]), tag(allTags[j]), tag(allTags[k])] })
    }
  if (tries.length) return best()

  for (const a of allTags)
    for (const b of allTags)
      if (a !== b) test("tag AND NOT tag", { appliedDisjunctively: false, rules: [tag(a), tag(b, "NOT_EQUALS")] }, relevance(handle, a))
  return best()
}

const SORTS = { featured: "BEST_SELLING", newest: "CREATED_DESC", "price-asc": "PRICE_ASC" } as const

/** Next.js "Featured" sort: bestsellers first, then catalogue order. */
const featuredOrder = (list: Product[]) => {
  const rank = (p: Product) => (bestsellerSlugs.includes(p.slug) ? bestsellerSlugs.indexOf(p.slug) : bestsellerSlugs.length + products.indexOf(p))
  return [...list].sort((a, b) => rank(a) - rank(b))
}
const sortMembers = (list: Product[], sort: CollectionDef["sort"]) => {
  if (sort === "newest") return [...list].sort((a, b) => b.added.localeCompare(a.added))
  if (sort === "price-asc") return [...list].sort((a, b) => a.price - b.price)
  return featuredOrder(list)
}

const ruleTable: { handle: string; kind: string; rule: string; count: number }[] = []
const describeRuleSet = (set: RuleSet) =>
  set.rules.map((r) => `${r.column} ${r.relation} ${r.condition}`).join(set.appliedDisjunctively ? " OR " : " AND ")

function collectionMetafields(def: { top: string; bottom: string; image: string; parent?: { label: string; href: string }; empty?: { title: string; text: string }; noindex?: boolean; handle: string }) {
  const parent = def.handle === "all" || def.parent?.href === "/" ? undefined : (def.parent ?? { label: "Shop All", href: "/collections/all" })
  return compact<Metafield>([
    text("heading_top", def.top),
    text("heading_bottom", def.bottom),
    text("parent_label", parent?.label),
    text("parent_url", parent?.href),
    text("empty_title", def.empty?.title),
    multiline("empty_text", def.empty?.text && tokenize(def.empty.text)),
    text("image_asset", assetName(def.image)),
    hidden(def.noindex),
  ])
}

const collectionData = collections.map((def) => {
  const membersList = sortMembers(products.filter(def.match), def.sort)
  const members = new Set(membersList.map((p) => p.slug))
  const base = {
    handle: def.handle,
    title: def.title,
    descriptionHtml: `<p>${escapeHtml(tokenize(def.intro))}</p>`,
    seo: { title: def.title, description: def.description },
    image: { file: addFile(def.image, def.title), alt: def.title },
    metafields: collectionMetafields(def),
    hidden: Boolean(def.noindex),
    templateSuffix: def.blocks.length ? def.handle : null,
    expectedCount: members.size,
    members: membersList.map((p) => p.slug),
  }

  if (def.handle === "bestsellers") {
    ruleTable.push({ handle: def.handle, kind: "manual", rule: "curated bestsellerOrder", count: members.size })
    return { ...base, kind: "manual" as const, sortOrder: "MANUAL", products: membersList.map((p) => p.slug) }
  }

  if (members.size === 0) {
    const ruleSet: RuleSet = { appliedDisjunctively: false, rules: [{ column: "TAG", relation: "EQUALS", condition: `collection:${def.handle}` }] }
    ruleTable.push({ handle: def.handle, kind: "smart", rule: `${describeRuleSet(ruleSet)} (empty until tagged)`, count: 0 })
    return { ...base, kind: "smart" as const, sortOrder: SORTS[def.sort ?? "featured"], ruleSet }
  }

  const derived = deriveRuleSet(def.handle, members)
  if (derived) {
    ruleTable.push({ handle: def.handle, kind: "smart", rule: `${describeRuleSet(derived.ruleSet)}  [${derived.tier}]`, count: members.size })
    // Smart collections keep the manual member list so seed.mjs can fall back
    // to a manual collection if the store rejects a relation (e.g. TAG NOT_EQUALS).
    return { ...base, kind: "smart" as const, sortOrder: SORTS[def.sort ?? "featured"], ruleSet: derived.ruleSet, fallbackProducts: base.members }
  }

  ruleTable.push({ handle: def.handle, kind: "manual", rule: "no tag/price rule reproduces def.match", count: members.size })
  // Manual collections can be ordered by hand, so they keep the exact Next.js order.
  return { ...base, kind: "manual" as const, sortOrder: def.sort && def.sort !== "featured" ? SORTS[def.sort] : "MANUAL", products: membersList.map((p) => p.slug) }
})

// Shop by Colour hub (sitemap 46): an empty collection rendered by the colour-hub template.
collectionData.push({
  handle: "shop-by-colour",
  title: "Shop Press-On Nails by Colour",
  descriptionHtml:
    "<p>Press-on nails by colour: from everyday nudes and pearly whites to crimson reds and wine-dark burgundies. Pick a shade family to see every set in it.</p>",
  seo: {
    title: "Shop Press-On Nails by Colour",
    description: "Press-on nails by colour: nudes, whites, reds, burgundies, browns, blacks and pinks. Reusable soft-gel sets from Zuve Beauty.",
  },
  image: { file: addFile("/images/photos/flatlay.jpg", "Shop by colour"), alt: "Shop by colour" },
  metafields: collectionMetafields({ handle: "shop-by-colour", top: "Shop by", bottom: "colour", image: "/images/photos/flatlay.jpg", parent: { label: "Home", href: "/" } }),
  hidden: false,
  templateSuffix: "colour-hub",
  expectedCount: 0,
  members: [],
  kind: "smart" as const,
  sortOrder: "BEST_SELLING",
  ruleSet: { appliedDisjunctively: false, rules: [{ column: "TAG", relation: "EQUALS", condition: "collection:shop-by-colour" }] },
})
ruleTable.push({ handle: "shop-by-colour", kind: "smart", rule: "TAG EQUALS collection:shop-by-colour (hub, colour-hub template)", count: 0 })

// ---------------------------------------------------------------------------
// Collection templates: main-collection + the def's blocks as sections
// ---------------------------------------------------------------------------

type TemplateSection = { type: string; settings: Record<string, unknown>; blocks?: Record<string, { type: string; settings: Record<string, unknown> }>; block_order?: string[] }

function blockToSection(block: CollectionBlock): TemplateSection | null {
  switch (block.type) {
    case "note":
      return { type: "note-block", settings: { top: block.top, bottom: block.bottom, text: tokenize(block.text), points: (block.points ?? []).map((p) => tokenize(p)).join("\n") } }
    case "band":
      return {
        type: "photo-band",
        settings: {
          line_1: block.lines[0],
          line_2: block.lines[1],
          text: tokenize(block.text),
          image_asset: assetName(block.image),
          ...(block.link ? { link_label: block.link.label, link_url: block.link.href } : {}),
        },
      }
    case "tips": {
      if (block.items.length > 8) warn(`Tips "${block.top} ${block.bottom}" has ${block.items.length} tips; tips-block takes 8`)
      const ids = block.items.slice(0, 8).map((_, i) => `tip-${i + 1}`)
      return {
        type: "tips-block",
        settings: { top: block.top, bottom: block.bottom },
        blocks: Object.fromEntries(block.items.map((item, i) => [ids[i], { type: "tip", settings: { title: tokenize(item.title), text: tokenize(item.text) } }])),
        block_order: ids,
      }
    }
    case "cutoff":
      return { type: "cutoff-banner", settings: { event: block.event, text: tokenize(block.text) } }
    case "group":
      return { type: "group-prompt", settings: { title: block.title, text: tokenize(block.text) } }
    case "signup":
      return { type: "signup-prompt", settings: { title: block.title, text: tokenize(block.text), show_when: "always" } }
    case "rail": {
      const handles = block.slugs.filter((slug) => products.some((p) => p.slug === slug))
      if (handles.length !== block.slugs.length) warn(`Rail "${block.top} ${block.bottom}" references unknown products`)
      if (!handles.length) return null
      return { type: "product-rail", settings: { top: block.top, bottom: block.bottom, products: handles, limit: Math.min(24, Math.max(2, handles.length)) } }
    }
    case "findMySet":
      return { type: "find-my-set-prompt", settings: {} }
    case "bundle":
      return { type: "bundle-prompt", settings: {} }
    case "seo":
      return { type: "seo-copy", settings: { heading: tokenize(block.heading), text: block.paragraphs.map((p) => `<p>${escapeHtml(tokenize(p))}</p>`).join("") } }
  }
}

const GENERATED_HEADER = "/*\n * Generated by shopify/scripts/export-content.ts"

// Remove templates from a previous export so deleted collections don't linger.
for (const file of readdirSync(templatesDir)) {
  if (!file.startsWith("collection.") || !file.endsWith(".json")) continue
  const body = readFileSync(join(templatesDir, file), "utf8")
  if (body.startsWith(GENERATED_HEADER)) unlinkSync(join(templatesDir, file))
}

let templateCount = 0
for (const def of collections) {
  if (!def.blocks.length) continue
  const sections: Record<string, TemplateSection> = { main: { type: "main-collection", settings: {} } }
  const order = ["main"]
  const add = (id: string, section: TemplateSection | null) => {
    if (!section) return
    sections[id] = section
    order.push(id)
  }
  def.blocks.forEach((block, i) => add(`${block.type.toLowerCase()}-${i + 1}`, blockToSection(block)))
  if (!def.blocks.some((b) => b.type === "signup")) {
    add("empty-signup", {
      type: "signup-prompt",
      settings: { title: "Hear when it lands", text: "Join our list and we’ll tell you as soon as new sets arrive.", show_when: "collection_empty" },
    })
  }
  add("empty-bestsellers", {
    type: "product-rail",
    settings: {
      top: "Bestsellers",
      bottom: "start here",
      collection: "bestsellers",
      limit: 8,
      link_label: "Shop all bestsellers",
      link_url: "/collections/bestsellers",
      show_when: "collection_empty",
    },
  })
  const header = `${GENERATED_HEADER} from src/content/collections.ts (${def.handle}).\n * Re-running \`npm run export\` overwrites it; after launch, edit in the Theme Editor instead.\n */\n`
  writeFileSync(join(templatesDir, `collection.${def.handle}.json`), header + JSON.stringify({ sections, order }, null, 2) + "\n")
  templateCount++
}

// ---------------------------------------------------------------------------
// Pages
// ---------------------------------------------------------------------------

type PageData = {
  handle: string
  title: string
  bodyHtml: string
  templateSuffix: string
  seo: { title: string; description: string }
  hidden: boolean
  metafields: Metafield[]
}

const pageData: PageData[] = []

// Hand-built pages: content lives in their page.<handle>.json templates.
for (const [path, spec] of Object.entries(pageSpecs)) {
  if (!path.startsWith("/pages/")) continue
  const handle = path.slice("/pages/".length)
  const noindex = "noindex" in spec && Boolean(spec.noindex)
  pageData.push({
    handle,
    title: spec.title,
    bodyHtml: "",
    templateSuffix: handle,
    seo: { title: spec.title, description: spec.description },
    hidden: noindex,
    metafields: compact([hidden(noindex)]),
  })
}

const sharedPageMetafields = (p: { top: string; bottom: string; intro: string; image?: string; parent?: { label: string; href: string }; faqs?: Faq[] }) =>
  compact<Metafield>([
    text("heading_top", p.top),
    text("heading_bottom", p.bottom),
    multiline("intro", tokenize(p.intro)),
    text("image_asset", p.image && assetName(p.image)),
    text("parent_label", p.parent?.label),
    text("parent_url", p.parent?.href),
    p.faqs?.length ? json("faqs", faqsJson(p.faqs)) : null,
  ])

for (const guide of guides) {
  pageData.push({
    handle: guide.handle,
    title: guide.title,
    bodyHtml: sectionsHtml(guide.sections),
    templateSuffix: "guide",
    seo: { title: guide.title, description: guide.description },
    hidden: false,
    metafields: [
      ...sharedPageMetafields({ ...guide, parent: { label: "Nail School", href: "/pages/nail-school" } }),
      ...compact<Metafield>([
        text("description", guide.description),
        json("steps", tokenizeDeep(guide.steps)),
        guide.table ? json("table", tokenizeDeep(guide.table)) : null,
        json("product_handles", guide.products),
        json("related_handles", guide.related),
      ]),
    ],
  })
}

for (const city of cityPages) {
  pageData.push({
    handle: city.handle,
    title: city.title,
    bodyHtml: "",
    templateSuffix: "city",
    seo: { title: city.title, description: city.description },
    hidden: false,
    metafields: [
      ...sharedPageMetafields({ top: "Press-on nails", bottom: `in ${city.city}`, intro: city.intro, image: city.image, faqs: city.faqs }),
      ...compact<Metafield>([text("city", city.city), mf("metro", "boolean", String(city.metro))]),
    ],
  })
}
const landing = pressOnNailsIndia
pageData.push({
  handle: landing.handle,
  title: landing.title,
  bodyHtml: "",
  templateSuffix: "landing",
  seo: { title: landing.title, description: landing.description },
  hidden: false,
  metafields: [
    ...sharedPageMetafields(landing),
    ...compact<Metafield>([
      json("what_are", tokenizeDeep(landing.whatAre)),
      json("why_soft_gel", tokenizeDeep(landing.whySoftGel)),
      json("table", tokenizeDeep(landing.table)),
    ]),
  ],
})

/**
 * Reserved pages live in a React component file (reserved-page.tsx) whose
 * imports (next/link, lucide-react) don't resolve outside Next.js, so the two
 * data literals are read from the source text and evaluated on their own.
 * They're plain object literals, so this stays a single source of truth.
 */
type ReservedSpec = {
  handle: string
  title: string
  description: string
  top: string
  bottom: string
  intro: string
  image?: string
  points: string[]
  enquiry?: string
  signup?: { title: string; text: string }
  noindex?: boolean
  href?: string
  parent?: { label: string; href: string }
}
function readLiteral<T>(source: string, marker: string): T {
  const start = source.indexOf(marker)
  if (start < 0) throw new Error(`reserved-page.tsx: can't find ${marker}`)
  const open = source.indexOf(marker.trim().endsWith("[") ? "[" : "{", start + marker.length - 1)
  const close = { "[": "]", "{": "}" }[source[open] as "[" | "{"]
  let depth = 0
  let quote: string | null = null
  for (let i = open; i < source.length; i++) {
    const ch = source[i]
    if (quote) {
      if (ch === "\\") i++
      else if (ch === quote) quote = null
      continue
    }
    if (ch === '"' || ch === "'" || ch === "`") quote = ch
    else if (ch === source[open]) depth++
    else if (ch === close && --depth === 0) return new Function(`return (${source.slice(open, i + 1)})`)() as T
  }
  throw new Error(`reserved-page.tsx: unbalanced literal after ${marker}`)
}
const reservedSource = readFileSync(join(repoDir, "src/components/static/reserved-page.tsx"), "utf8")
const reservedPages = readLiteral<ReservedSpec[]>(reservedSource, "export const reservedPages: ReservedSpec[] = [")
const giftCard = readLiteral<ReservedSpec>(reservedSource, "export const giftCard: ReservedSpec = {")

for (const spec of [...reservedPages, giftCard]) {
  pageData.push({
    handle: spec.handle,
    title: spec.title,
    bodyHtml: "",
    templateSuffix: "reserved",
    seo: { title: spec.title, description: spec.description },
    hidden: Boolean(spec.noindex),
    metafields: [
      ...sharedPageMetafields(spec),
      ...compact<Metafield>([
        json("points", spec.points.map((p) => tokenize(p))),
        text("enquiry", spec.enquiry),
        text("signup_title", spec.signup?.title),
        multiline("signup_text", spec.signup && tokenize(spec.signup.text)),
        hidden(spec.noindex),
      ]),
    ],
  })
}

const pageHandles = pageData.map((p) => p.handle)
if (new Set(pageHandles).size !== pageHandles.length) warn("Duplicate page handles")

// ---------------------------------------------------------------------------
// Articles (blog "news", titled Journal)
// ---------------------------------------------------------------------------

const articleData = articles.map((a) => ({
  handle: a.slug,
  title: a.title,
  publishDate: `${a.date}T09:00:00+05:30`,
  summaryHtml: `<p>${escapeHtml(a.description)}</p>`,
  // The theme lifts the first <p> as the intro under the H1; the table renders from custom.table.
  bodyHtml: `<p>${escapeHtml(tokenize(a.intro))}</p>${sectionsHtml(a.sections)}`,
  tags: [a.category],
  author: VENDOR,
  image: { file: addFile(a.image, a.title), alt: a.title },
  seo: { title: a.title, description: a.description },
  metafields: compact<Metafield>([
    mf("read_minutes", "number_integer", String(a.readMinutes)),
    a.table ? json("table", tokenizeDeep(a.table)) : null,
    text("category", a.category),
    json("product_handles", a.products),
    a.faqs.length ? json("faqs", faqsJson(a.faqs)) : null,
    json("related_handles", a.related),
    text("image_asset", assetName(a.image)),
  ]),
}))

// ---------------------------------------------------------------------------
// Legal policies (literal: Shopify renders /policies/* itself, outside the theme)
// ---------------------------------------------------------------------------

const POLICY_TYPES: Record<string, string> = {
  "shipping-policy": "SHIPPING_POLICY",
  "refund-policy": "REFUND_POLICY",
  "privacy-policy": "PRIVACY_POLICY",
  "terms-of-service": "TERMS_OF_SERVICE",
}
const literalSections = (sections: Section[]) =>
  sections
    .map((s) =>
      [
        `<h2>${escapeHtml(s.heading)}</h2>`,
        ...s.paragraphs.map((p) => `<p>${escapeHtml(p)}</p>`),
        s.list?.length ? `<ul>${s.list.map((li) => `<li>${escapeHtml(li)}</li>`).join("")}</ul>` : "",
      ].join(""),
    )
    .join("")
const policyData = policyDocs.map((doc) => ({
  handle: doc.handle,
  type: POLICY_TYPES[doc.handle],
  title: doc.title,
  bodyHtml: [
    `<h2>The short version</h2><ul>${doc.summary.map((s) => `<li>${escapeHtml(s)}</li>`).join("")}</ul>`,
    literalSections(doc.sections),
    doc.pendingLegalText
      ? `<p><em>The full text of this policy is being moved over from our current store. For anything not covered here, email <a href="mailto:${siteConfig.email}">${siteConfig.email}</a>.</em></p>`
      : "",
  ].join(""),
  pendingLegalText: Boolean(doc.pendingLegalText),
}))
for (const p of policyData) if (!p.type) warn(`Unknown policy handle ${p.handle}`)

// ---------------------------------------------------------------------------
// Menus and redirects
// ---------------------------------------------------------------------------

type MenuItem = { title: string; url: string; items?: MenuItem[] }
const menuData: { handle: string; title: string; items: MenuItem[] }[] = [
  {
    handle: "main-menu",
    title: "Main menu",
    // Three levels: top item → column group → links. Groups have no page of
    // their own, so they point at their parent (the theme shows them as headings).
    items: mainNav.map((item) => ({
      title: item.title,
      url: item.href,
      ...(item.groups
        ? { items: item.groups.map((group) => ({ title: group.title, url: item.href, items: group.items.map((link) => ({ title: link.title, url: link.href })) })) }
        : {}),
    })),
  },
  ...footerColumns.map((column) => ({
    handle: `footer-${handleize(column.title)}`,
    title: column.title,
    items: column.items.map((link) => ({ title: link.title, url: link.href })),
  })),
  { handle: "footer-legal", title: "Legal", items: legalNav.map((link) => ({ title: link.title, url: link.href })) },
]
const expectedMenus = ["main-menu", "footer-shop", "footer-nail-school", "footer-help", "footer-legal"]
for (const handle of expectedMenus) if (!menuData.some((m) => m.handle === handle)) warn(`Menu ${handle} not generated`)

// Every menu label must be a live link (Z-07): check each URL resolves to something we create.
const knownPaths = new Set<string>([
  "/",
  "/cart",
  "/search",
  "/account",
  "/blogs/news",
  ...collectionData.map((c) => `/collections/${c.handle}`),
  ...pageData.map((p) => `/pages/${p.handle}`),
  ...policyData.map((p) => `/policies/${p.handle}`),
])
const walk = (items: MenuItem[], menu: string) =>
  items.forEach((item) => {
    if (!knownPaths.has(item.url)) warn(`Menu ${menu}: "${item.title}" → ${item.url} has no matching resource`)
    if (item.items) walk(item.items, menu)
  })
menuData.forEach((m) => walk(m.items, m.handle))

const redirectData = [{ path: "/products/gift-card", target: "/pages/gift-card" }]

// Hero film (sitemap 1.2): uploaded so the merchant can pick it in the hero section's video setting.
const film = join(repoDir, "public/video/zuve-intro.mp4")
if (existsSync(film)) files.set("zuve-intro.mp4", { filename: "zuve-intro.mp4", path: film, alt: "Zuve Beauty intro film", contentType: "VIDEO" })

// ---------------------------------------------------------------------------
// Write
// ---------------------------------------------------------------------------

const rel = (path: string) => path.replace(`${repoDir}/`, "")
const write = (name: string, value: unknown) => writeFileSync(join(dataDir, name), JSON.stringify(value, null, 2) + "\n")

write("products.json", productData)
write("collections.json", collectionData)
write("pages.json", pageData)
write("articles.json", articleData)
write("policies.json", policyData)
write("menus.json", menuData)
write("redirects.json", redirectData)
write("files.json", [...files.values()].map((f) => ({ ...f, path: rel(f.path) })))

const pad = (value: string | number, width: number) => String(value).padEnd(width)
console.log(`\nCollections (${collectionData.length}):`)
console.log(`${pad("handle", 30)} ${pad("kind", 7)} ${pad("count", 6)} rule`)
for (const row of ruleTable) console.log(`${pad(row.handle, 30)} ${pad(row.kind, 7)} ${pad(row.count, 6)} ${row.rule}`)

console.log(
  `\nWrote data/: ${productData.length} products, ${collectionData.length} collections, ${pageData.length} pages, ` +
    `${articleData.length} articles, ${policyData.length} policies, ${menuData.length} menus, ${redirectData.length} redirects, ${files.size} files.`,
)
console.log(`Wrote ${templateCount} collection templates to theme/templates/.`)
console.log(`Tokens inserted: ${[...tokenCounts].map(([t, n]) => `${t}×${n}`).join(", ") || "none"}`)
if (warnings.length) {
  console.log(`\n${warnings.length} warning(s):`)
  for (const w of warnings) console.log(`  - ${w}`)
}
