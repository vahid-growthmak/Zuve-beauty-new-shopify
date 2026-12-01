// Cross-file checks that Theme Check doesn't do: the theme against itself and
// against the seed data in data/. Run after editing either, before pushing.
//   node scripts/verify.mjs
import { existsSync, readdirSync, readFileSync } from "node:fs"
import { join } from "node:path"

const root = new URL("..", import.meta.url).pathname
const theme = root
const problems = []
const fail = (msg) => problems.push(msg)

const read = (p) => readFileSync(p, "utf8")
const json = (p) => JSON.parse(read(p).replace(/^\s*\/\*[\s\S]*?\*\/\s*/, ""))
const list = (dir, ext) => (existsSync(dir) ? readdirSync(dir).filter((f) => f.endsWith(ext)) : [])

// --- section schemas
const schemas = {}
for (const file of list(join(theme, "sections"), ".liquid")) {
  const src = read(join(theme, "sections", file))
  const match = src.match(/\{%-?\s*schema\s*-?%\}([\s\S]*?)\{%-?\s*endschema\s*-?%\}/)
  if (!match) continue
  try {
    schemas[file.replace(".liquid", "")] = JSON.parse(match[1])
  } catch (e) {
    fail(`sections/${file}: schema is not valid JSON (${e.message})`)
  }
}

// --- setting defaults Shopify rejects (Theme Check doesn't catch these; a
// rejected config/settings_schema.json reaches the store, and GitHub, as `[]`)
const resourceTypes = ["product", "collection", "blog", "page", "product_list", "collection_list", "image_picker", "video", "metaobject", "metaobject_list"]
const checkDefaults = (where, settings = []) => {
  for (const s of settings) {
    if (!("default" in s)) continue
    if (s.type === "url" && !["/collections", "/collections/all"].includes(s.default)) fail(`${where}: url setting "${s.id}" can only default to /collections or /collections/all`)
    if (s.type === "link_list" && !["main-menu", "footer"].includes(s.default)) fail(`${where}: link_list setting "${s.id}" can only default to main-menu or footer`)
    if (resourceTypes.includes(s.type)) fail(`${where}: ${s.type} setting "${s.id}" can't have a default`)
    if (["text", "textarea", "richtext", "inline_richtext", "html"].includes(s.type) && String(s.default).trim() === "") fail(`${where}: "${s.id}" has an empty default`)
  }
}
for (const group of json(join(theme, "config", "settings_schema.json"))) checkDefaults("config/settings_schema.json", group.settings)
for (const [name, schema] of Object.entries(schemas)) {
  checkDefaults(`sections/${name}.liquid`, schema.settings)
  for (const block of schema.blocks || []) checkDefaults(`sections/${name}.liquid block ${block.type}`, block.settings)
}

// --- templates and section groups: section types, setting IDs, block types
const templateFiles = [
  ...list(join(theme, "templates"), ".json").map((f) => join("templates", f)),
  ...list(join(theme, "templates", "customers"), ".json").map((f) => join("templates", "customers", f)),
  ...list(join(theme, "sections"), ".json").map((f) => join("sections", f)),
]
const referencedAssets = new Set()
const referencedProducts = new Set()
const referencedCollections = new Set()
for (const rel of templateFiles) {
  let data
  try {
    data = json(join(theme, rel))
  } catch (e) {
    fail(`${rel}: invalid JSON (${e.message})`)
    continue
  }
  for (const [key, section] of Object.entries(data.sections || {})) {
    const schema = schemas[section.type]
    if (!schema) {
      if (!section.type.startsWith("apps")) fail(`${rel} → "${key}": section type "${section.type}" doesn't exist`)
      continue
    }
    const ids = new Map((schema.settings || []).filter((s) => s.id).map((s) => [s.id, s]))
    const checkSettings = (settings, defs, where) => {
      for (const [id, value] of Object.entries(settings || {})) {
        const def = defs.get(id)
        if (!def) {
          fail(`${rel} → ${where}: unknown setting "${id}"`)
          continue
        }
        if (def.type === "select" && !def.options.some((o) => o.value === value)) fail(`${rel} → ${where}.${id}: "${value}" isn't an option`)
        if (def.type === "range" && (value < def.min || value > def.max)) fail(`${rel} → ${where}.${id}: ${value} out of range`)
        if (def.type === "product_list" && Array.isArray(value)) value.forEach((h) => referencedProducts.add(h))
        if (def.type === "product" && value) referencedProducts.add(value)
        if (def.type === "collection" && value) referencedCollections.add(value)
        if (/image_asset$/.test(id) && value) referencedAssets.add(value)
      }
    }
    checkSettings(section.settings, ids, key)
    for (const [bkey, block] of Object.entries(section.blocks || {})) {
      if (block.type.startsWith("shopify://")) continue
      const bdef = (schema.blocks || []).find((b) => b.type === block.type)
      if (!bdef) {
        if (!(schema.blocks || []).some((b) => b.type === "@app")) fail(`${rel} → ${key}: block type "${block.type}" doesn't exist`)
        continue
      }
      checkSettings(block.settings, new Map((bdef.settings || []).filter((s) => s.id).map((s) => [s.id, s])), `${key}.${bkey}`)
    }
    for (const id of section.block_order || []) if (!section.blocks?.[id]) fail(`${rel} → ${key}: block_order lists missing block "${id}"`)
  }
  for (const id of data.order || []) if (!data.sections?.[id]) fail(`${rel}: order lists missing section "${id}"`)
}

// --- Liquid: asset references and the guide's pitfalls (§12)
const liquidFiles = ["layout", "sections", "snippets", "templates", "blocks"].flatMap((dir) =>
  list(join(theme, dir), ".liquid").map((f) => join(dir, f)),
)
for (const rel of liquidFiles) {
  const src = read(join(theme, rel))
  for (const [, name] of src.matchAll(/'([\w.-]+\.(?:jpg|png|svg|woff2|js|css))'\s*\|\s*asset_(?:url|img_url)/g)) referencedAssets.add(name)
  for (const [, name] of src.matchAll(/asset:\s*'([\w.-]+\.(?:jpg|png))'/g)) referencedAssets.add(name)
  if (/asset_url\s*\|\s*image_tag/.test(src)) fail(`${rel}: asset_url | image_tag throws (guide pitfall 3)`)
  // filter_value.count and settings named "count" are real properties; anything else is the pitfall.
  const code = src.replace(/\{%-?\s*comment[\s\S]*?endcomment\s*-?%\}/g, "")
  if (/(?<!settings|value)\.count\b/.test(code)) fail(`${rel}: uses .count (Liquid arrays use .size, guide pitfall 4)`)
}
for (const name of referencedAssets) if (!existsSync(join(theme, "assets", name))) fail(`missing theme asset: assets/${name}`)

// --- seed data against the theme
const data = (name) => (existsSync(join(root, "data", name)) ? json(join(root, "data", name)) : null)
const asList = (d, key) => (Array.isArray(d) ? d : d?.[key] || [])
const products = asList(data("products.json"), "products")
const collections = asList(data("collections.json"), "collections")
const pages = asList(data("pages.json"), "pages")
const productHandles = new Set(products.map((p) => p.handle))
const collectionHandles = new Set(collections.map((c) => c.handle))
const pageHandles = new Set(pages.map((p) => p.handle))

if (products.length) {
  for (const h of referencedProducts) if (!productHandles.has(h)) fail(`templates reference product "${h}", which the seed doesn't create`)
  for (const h of referencedCollections) if (!collectionHandles.has(h)) fail(`templates reference collection "${h}", which the seed doesn't create`)
}
for (const item of [...collections.map((c) => ["collection", c]), ...pages.map((p) => ["page", p])]) {
  const [kind, entry] = item
  const suffix = entry.templateSuffix || entry.template_suffix
  if (suffix && !existsSync(join(theme, "templates", `${kind}.${suffix}.json`))) fail(`${kind} "${entry.handle}" uses template ${kind}.${suffix}.json, which doesn't exist`)
}
for (const file of list(join(theme, "templates"), ".json")) {
  const m = file.match(/^(collection|page)\.(.+)\.json$/)
  if (!m) continue
  const [, kind, suffix] = m
  const used = (kind === "page" ? pages : collections).some((e) => (e.templateSuffix || e.template_suffix) === suffix)
  if (!used && collections.length) fail(`templates/${file} isn't assigned to any ${kind} by the seed`)
}

// --- menus: every label must be a live link (Z-07)
const menus = asList(data("menus.json"), "menus")
const articles = asList(data("articles.json"), "articles")
const articleHandles = new Set(articles.map((a) => a.handle))
const checkUrl = (url, where) => {
  if (!url || url.startsWith("http") || url.startsWith("#") || url.startsWith("mailto:")) return
  const path = url.split(/[?#]/)[0]
  const [, kind, handle, child] = path.split("/")
  const ok =
    path === "/" ||
    ["/cart", "/search", "/account", "/collections", "/blogs/news"].includes(path) ||
    (kind === "collections" && collectionHandles.has(handle)) ||
    (kind === "pages" && pageHandles.has(handle)) ||
    (kind === "products" && productHandles.has(handle)) ||
    (kind === "policies" && ["shipping-policy", "refund-policy", "privacy-policy", "terms-of-service"].includes(handle)) ||
    (kind === "blogs" && handle === "news" && (!child || articleHandles.has(child)))
  if (!ok) fail(`${where}: "${url}" doesn't resolve to anything the seed creates`)
}
const walk = (items, where) =>
  (items || []).forEach((item) => {
    checkUrl(item.url, `${where} → ${item.title}`)
    walk(item.items, `${where} → ${item.title}`)
  })
for (const menu of menus) walk(menu.items, `menu ${menu.handle}`)

// --- links written into templates
for (const rel of templateFiles) {
  const text = read(join(theme, rel))
  for (const [, url] of text.matchAll(/"(\/(?:collections|pages|products|blogs|policies)\/[^"\s]*)"/g)) checkUrl(url, rel)
}

if (problems.length) {
  console.log(problems.map((p) => `✗ ${p}`).join("\n"))
  console.log(`\n${problems.length} problem(s).`)
  process.exit(1)
}
console.log(
  `✓ ${templateFiles.length} templates/groups, ${Object.keys(schemas).length} sections, ${liquidFiles.length} Liquid files, ` +
    `${referencedAssets.size} assets, ${products.length} products, ${collections.length} collections, ${pages.length} pages, ${menus.length} menus: no problems.`,
)
