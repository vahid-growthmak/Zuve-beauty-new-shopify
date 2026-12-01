#!/usr/bin/env node
/*
 * Seed a Shopify store from data/*.json.
 * Admin GraphQL API, Node 18+ fetch, no dependencies. Re-runnable: everything
 * is looked up by handle and updated in place.
 *
 *   npm run seed -- --dry-run                 plan only, no network, no token needed
 *   npm run seed                              first pass: every step except `templates`
 *   npm run seed -- --only=products,publish   just those steps
 *   npm run seed -- --only=templates          second pass, after the theme is pushed
 *   npm run seed -- --overwrite-existing      also update products the seed didn't create
 *
 * Live stores: products are matched by handle. A product that already exists
 * and doesn't carry the `seeded` tag (i.e. a real catalogue product) is left
 * alone unless --overwrite-existing is passed, so a seed run can't replace a
 * live store's titles, prices or photos. Legal policies that already have text
 * are kept the same way.
 *
 * Env (process env, then .env in the repo root):
 *   SHOPIFY_STORE               xxx.myshopify.com
 *   SHOPIFY_ADMIN_ACCESS_TOKEN  shpat_… from a store-admin custom app, or instead:
 *   SHOPIFY_CLIENT_ID + SHOPIFY_CLIENT_SECRET  a Dev Dashboard app installed on the store;
 *                               exchanged for a 24-hour token (client credentials grant)
 *   SHOPIFY_API_VERSION         default below
 */
import { existsSync, readFileSync, statSync, writeFileSync } from "node:fs"
import { basename, dirname, extname, join, resolve } from "node:path"
import { fileURLToPath } from "node:url"

const here = dirname(fileURLToPath(import.meta.url))
const repoDir = resolve(here, "..")
const dataDir = join(repoDir, "data")
const uploadsPath = join(dataDir, ".uploads.json")

const FIRST_PASS = ["check", "files", "definitions", "products", "collections", "publish", "pages", "blog", "policies", "menus", "redirects"]
const ALL_STEPS = [...FIRST_PASS, "templates"]
const DEFAULT_API_VERSION = "2026-01"
const REQUIRED_SCOPES = [
  "write_products",
  "write_files",
  "write_publications",
  "write_content",
  "write_online_store_navigation",
  "write_legal_policies",
]
// The scopes each step needs, so a run with --only asks only for those.
const STEP_SCOPES = {
  check: [],
  files: ["write_files"],
  definitions: ["write_products"],
  products: ["write_products"],
  collections: ["write_products"],
  publish: ["write_publications"],
  pages: ["write_content"],
  blog: ["write_content"],
  policies: ["write_legal_policies"],
  menus: ["write_online_store_navigation"],
  redirects: ["write_online_store_navigation"],
  templates: ["write_products", "write_content"],
}

// ---------------------------------------------------------------------------
// Arguments and environment
// ---------------------------------------------------------------------------

const args = process.argv.slice(2)
const DRY = args.includes("--dry-run")
const OVERWRITE_EXISTING = args.includes("--overwrite-existing")
const onlyArg = args.find((a) => a.startsWith("--only="))
const steps = onlyArg ? onlyArg.slice("--only=".length).split(",").map((s) => s.trim()).filter(Boolean) : FIRST_PASS
for (const step of steps) if (!ALL_STEPS.includes(step)) fail(`Unknown step "${step}". Steps: ${ALL_STEPS.join(", ")}`)

function loadEnv(file) {
  if (!existsSync(file)) return
  for (const line of readFileSync(file, "utf8").split("\n")) {
    const match = line.match(/^\s*([A-Z0-9_]+)\s*=\s*(.*?)\s*$/)
    if (!match || process.env[match[1]] !== undefined) continue
    process.env[match[1]] = match[2].replace(/^(['"])(.*)\1$/, "$2")
  }
}
loadEnv(join(repoDir, ".env"))

const STORE = (process.env.SHOPIFY_STORE || "").replace(/^https?:\/\//, "").replace(/\/.*$/, "")
let TOKEN = process.env.SHOPIFY_ADMIN_ACCESS_TOKEN || ""
const CLIENT_ID = process.env.SHOPIFY_CLIENT_ID || ""
const CLIENT_SECRET = process.env.SHOPIFY_CLIENT_SECRET || ""
const API_VERSION = process.env.SHOPIFY_API_VERSION || DEFAULT_API_VERSION

if (!DRY) {
  if (!STORE || !STORE.endsWith(".myshopify.com")) fail("Set SHOPIFY_STORE to your xxx.myshopify.com domain (in .env).")
  if (!TOKEN && CLIENT_ID && CLIENT_SECRET) {
    // Client credentials grant: a Dev Dashboard app installed on a store in your organization.
    const response = await fetch(`https://${STORE}/admin/oauth/access_token`, {
      method: "POST",
      headers: { "Content-Type": "application/json", Accept: "application/json" },
      body: JSON.stringify({ client_id: CLIENT_ID, client_secret: CLIENT_SECRET, grant_type: "client_credentials" }),
    })
    const body = await response.json().catch(() => ({}))
    if (!response.ok || !body.access_token)
      fail(`Couldn't get a token for ${STORE} from SHOPIFY_CLIENT_ID / SHOPIFY_CLIENT_SECRET (HTTP ${response.status}${body.error ? `: ${body.error}` : ""}). Is the app installed on this store, with the scopes in README → Going live?`)
    TOKEN = body.access_token
    console.log(`  Got a 24-hour access token from the app's client credentials (scopes: ${body.scope || "see check step"}).`)
  }
  if (!TOKEN) fail("Set SHOPIFY_ADMIN_ACCESS_TOKEN (shpat_…), or SHOPIFY_CLIENT_ID and SHOPIFY_CLIENT_SECRET, in .env. See README → Going live.")
}

// ---------------------------------------------------------------------------
// Data
// ---------------------------------------------------------------------------

const readData = (name) => {
  const file = join(dataDir, name)
  if (!existsSync(file)) fail(`Missing data/${name}.`)
  return JSON.parse(readFileSync(file, "utf8"))
}
const data = {
  products: readData("products.json"),
  collections: readData("collections.json"),
  pages: readData("pages.json"),
  articles: readData("articles.json"),
  policies: readData("policies.json"),
  menus: readData("menus.json"),
  redirects: readData("redirects.json"),
  files: readData("files.json"),
}
const uploads = existsSync(uploadsPath) ? JSON.parse(readFileSync(uploadsPath, "utf8")) : {}
const saveUploads = () => !DRY && writeFileSync(uploadsPath, JSON.stringify(uploads, null, 2) + "\n")

// ---------------------------------------------------------------------------
// Logging
// ---------------------------------------------------------------------------

const warnings = []
function warn(message) {
  warnings.push(message)
  console.warn(`  ! ${message}`)
}
function fail(message) {
  console.error(`\n✖ ${message}\n`)
  process.exit(1)
}
const log = (message) => console.log(`  ${message}`)
const plan = (message) => console.log(`  [dry-run] ${message}`)
const sleep = (ms) => new Promise((r) => setTimeout(r, ms))

// ---------------------------------------------------------------------------
// GraphQL client with throttling and retries
// ---------------------------------------------------------------------------

async function gql(query, variables = {}) {
  if (DRY) throw new Error("Network call attempted in dry-run")
  const url = `https://${STORE}/admin/api/${API_VERSION}/graphql.json`
  for (let attempt = 1; attempt <= 8; attempt++) {
    let response
    try {
      response = await fetch(url, {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json", "X-Shopify-Access-Token": TOKEN },
        body: JSON.stringify({ query, variables }),
      })
    } catch (error) {
      if (attempt === 8) throw error
      await sleep(1000 * attempt)
      continue
    }
    if (response.status === 401 || response.status === 403) {
      fail(`Shopify returned ${response.status}. Check the token and that the custom app is installed on ${STORE} (README → Going live).`)
    }
    if (response.status === 429 || response.status >= 500) {
      const retryAfter = Number(response.headers.get("Retry-After")) || attempt * 2
      await sleep(retryAfter * 1000)
      continue
    }
    const body = await response.json()
    const throttle = body.extensions?.cost?.throttleStatus
    if (body.errors?.length) {
      const throttled = body.errors.some((e) => e.extensions?.code === "THROTTLED")
      if (throttled) {
        const needed = body.extensions?.cost?.requestedQueryCost ?? 100
        const wait = throttle ? Math.max(1, (needed - throttle.currentlyAvailable) / throttle.restoreRate) : attempt * 2
        await sleep(wait * 1000)
        continue
      }
      throw new Error(`GraphQL error: ${body.errors.map((e) => e.message).join("; ")}`)
    }
    // Stay ahead of the leaky bucket.
    if (throttle && throttle.currentlyAvailable < 150) await sleep(((150 - throttle.currentlyAvailable) / throttle.restoreRate) * 1000)
    return body.data
  }
  throw new Error("Shopify kept throttling or failing; try again later.")
}

/** Throws a readable error when a mutation payload has userErrors. `allow` skips matching codes. */
function check(payload, label, allow = []) {
  const errors = (payload?.userErrors ?? []).filter((e) => !allow.includes(e.code))
  if (errors.length) {
    throw new Error(`${label}: ${errors.map((e) => `${(e.field ?? []).join(".") || "input"}: ${e.message}${e.code ? ` (${e.code})` : ""}`).join("; ")}`)
  }
  return payload
}

const fakeId = (type, handle) => `gid://shopify/${type}/dry-run-${handle}`

// ---------------------------------------------------------------------------
// Lookups (by handle) shared by several steps
// ---------------------------------------------------------------------------

async function findOne(connection, handle, fields = "id handle") {
  if (DRY) return null
  const result = await gql(`query($q: String!) { ${connection}(first: 1, query: $q) { nodes { ${fields} } } }`, { q: `handle:'${handle}'` })
  const node = result[connection].nodes[0]
  return node && node.handle === handle ? node : null
}

async function listAll(connection, fields = "id handle") {
  if (DRY) return []
  const nodes = []
  let after = null
  do {
    const result = await gql(
      `query($after: String) { ${connection}(first: 100, after: $after) { nodes { ${fields} } pageInfo { hasNextPage endCursor } } }`,
      { after },
    )
    nodes.push(...result[connection].nodes)
    after = result[connection].pageInfo.hasNextPage ? result[connection].pageInfo.endCursor : null
  } while (after)
  return nodes
}

const idMaps = {}
async function idMap(connection, type) {
  if (!idMaps[connection]) {
    idMaps[connection] = new Map((await listAll(connection)).map((n) => [n.handle, n.id]))
  }
  return {
    get: (handle) => idMaps[connection].get(handle) ?? (DRY ? fakeId(type, handle) : undefined),
    set: (handle, id) => idMaps[connection].set(handle, id),
  }
}

/** metafieldsSet is atomic and takes at most 25 entries: one bad entry rolls back its batch. */
async function setMetafields(ownerId, metafields, label) {
  const list = metafields.filter(Boolean).map((m) => ({ ownerId, ...m }))
  if (!list.length) return
  if (DRY) return plan(`${label}: metafieldsSet ${list.length} (${list.map((m) => `${m.namespace}.${m.key}`).join(", ")})`)
  for (let i = 0; i < list.length; i += 25) {
    const batch = list.slice(i, i + 25)
    const result = await gql(
      `mutation($metafields: [MetafieldsSetInput!]!) { metafieldsSet(metafields: $metafields) { metafields { id } userErrors { field message code } } }`,
      { metafields: batch },
    )
    check(result.metafieldsSet, `${label} metafields (batch ${i / 25 + 1})`)
  }
}

/** SEO for pages and articles lives in the global title_tag / description_tag metafields. */
const seoMetafields = (seo) => [
  seo?.title && { namespace: "global", key: "title_tag", type: "single_line_text_field", value: seo.title },
  seo?.description && { namespace: "global", key: "description_tag", type: "single_line_text_field", value: seo.description },
]

async function waitForJob(job, label) {
  if (!job?.id || job.done) return
  for (let i = 0; i < 60; i++) {
    await sleep(1000)
    const result = await gql(`query($id: ID!) { job(id: $id) { done } }`, { id: job.id })
    if (result.job?.done) return
  }
  warn(`${label}: background job still running after 60s`)
}

const fileUrl = (file) => {
  // A product image may carry the client's live CDN URL instead of a theme asset name.
  if (/^https?:\/\//.test(file)) return file
  const entry = uploads[file]
  if (entry?.url) return entry.url
  if (DRY) return `https://cdn.shopify.com/dry-run/${file}`
  warn(`No uploaded URL for ${file}; run the files step first.`)
  return undefined
}

// ---------------------------------------------------------------------------
// Steps
// ---------------------------------------------------------------------------

const context = { tagNotEquals: true, onlineStore: null }

const STEP_IMPL = {
  async check() {
    if (DRY) {
      plan(`check ${STORE || "<SHOPIFY_STORE>"} (API ${API_VERSION}): shop, access scopes (${REQUIRED_SCOPES.join(", ")}), smart-collection relations`)
      return
    }
    const result = await gql(`{
      shop { name myshopifyDomain currencyCode primaryDomain { host } }
      currentAppInstallation { accessScopes { handle } }
    }`)
    const { shop } = result
    log(`Store: ${shop.name} (${shop.myshopifyDomain}), primary domain ${shop.primaryDomain.host}, currency ${shop.currencyCode}`)
    if (shop.currencyCode !== "INR") warn(`Store currency is ${shop.currencyCode}; prices are in INR. Change it in Settings → Store details / Markets.`)
    const granted = new Set(result.currentAppInstallation.accessScopes.map((s) => s.handle))
    const needed = steps.includes("check") && steps.length === 1 ? REQUIRED_SCOPES : [...new Set(steps.flatMap((step) => STEP_SCOPES[step] || []))]
    const missing = needed.filter((scope) => !granted.has(scope))
    const unused = REQUIRED_SCOPES.filter((scope) => !granted.has(scope) && !missing.includes(scope))
    if (unused.length) warn(`The app doesn't have ${unused.join(", ")}; steps that need it can't run yet.`)
    if (missing.length) {
      fail(
        `The token is missing scopes: ${missing.join(", ")}.\n` +
          `  Add them to the app (Dev Dashboard → your app → version → Access scopes, or store admin → Develop apps → Admin API scopes),\n` +
          `  release or save, reinstall the app on the store, then run the seed again (README → Going live).`,
      )
    }
    log(`Scopes OK (${REQUIRED_SCOPES.length} required).`)
    try {
      const rules = await gql(`{ collectionRulesConditions { ruleType allowedRelations } }`)
      const tag = rules.collectionRulesConditions.find((c) => c.ruleType === "TAG")
      context.tagNotEquals = Boolean(tag?.allowedRelations?.includes("NOT_EQUALS"))
      log(`Smart-collection TAG relations: ${tag?.allowedRelations?.join(", ") ?? "unknown"}`)
    } catch (error) {
      context.tagNotEquals = false
      warn(`Couldn't read collection rule conditions (${error.message}); TAG NOT_EQUALS rules will fall back to manual collections.`)
    }
  },

  async files() {
    const mime = { ".jpg": "image/jpeg", ".jpeg": "image/jpeg", ".png": "image/png", ".webp": "image/webp", ".mp4": "video/mp4" }
    for (const file of data.files) {
      if (uploads[file.filename]?.url) continue
      const path = join(repoDir, file.path)
      if (!existsSync(path)) {
        warn(`files: ${file.path} not found`)
        continue
      }
      const size = statSync(path).size
      if (DRY) {
        plan(`files: upload ${file.filename} (${file.contentType}, ${Math.round(size / 1024)} KB) via stagedUploadsCreate → fileCreate`)
        continue
      }

      // Reuse a file that's already in Files (e.g. an earlier run without a cache).
      const existing = await gql(
        `query($q: String!) { files(first: 5, query: $q) { nodes { id fileStatus
          ... on MediaImage { image { url } }
          ... on Video { filename originalSource { url } }
        } } }`,
        { q: `filename:'${file.filename}'` },
      )
      const reusable = existing.files.nodes.find((n) => n.fileStatus === "READY" && (n.image?.url || n.originalSource?.url))
      if (reusable) {
        uploads[file.filename] = { id: reusable.id, url: reusable.image?.url ?? reusable.originalSource.url }
        saveUploads()
        log(`files: ${file.filename} already in Files`)
        continue
      }

      const staged = await gql(
        `mutation($input: [StagedUploadInput!]!) { stagedUploadsCreate(input: $input) {
          stagedTargets { url resourceUrl parameters { name value } }
          userErrors { field message }
        } }`,
        {
          input: [
            {
              filename: file.filename,
              mimeType: mime[extname(file.filename).toLowerCase()] ?? "application/octet-stream",
              httpMethod: "POST",
              resource: file.contentType === "VIDEO" ? "VIDEO" : "IMAGE",
              fileSize: String(size),
            },
          ],
        },
      )
      check(staged.stagedUploadsCreate, `files: stage ${file.filename}`)
      const target = staged.stagedUploadsCreate.stagedTargets[0]

      // POST the bytes: parameters first, then the file. No auth header; the signature is in the parameters.
      const form = new FormData()
      for (const { name, value } of target.parameters) form.append(name, value)
      form.append("file", new Blob([readFileSync(path)], { type: mime[extname(file.filename).toLowerCase()] }), file.filename)
      const upload = await fetch(target.url, { method: "POST", body: form })
      if (!upload.ok) throw new Error(`files: upload of ${file.filename} failed with ${upload.status}: ${(await upload.text()).slice(0, 300)}`)

      const created = await gql(
        `mutation($files: [FileCreateInput!]!) { fileCreate(files: $files) { files { id fileStatus } userErrors { field message code } } }`,
        { files: [{ originalSource: target.resourceUrl, contentType: file.contentType, alt: file.alt }] },
      )
      check(created.fileCreate, `files: create ${file.filename}`)
      const id = created.fileCreate.files[0].id

      let url
      for (let i = 0; i < 60 && !url; i++) {
        await sleep(1500)
        const node = await gql(
          `query($id: ID!) { node(id: $id) {
            ... on MediaImage { fileStatus image { url } }
            ... on Video { fileStatus originalSource { url } }
          } }`,
          { id },
        )
        if (node.node?.fileStatus === "FAILED") throw new Error(`files: Shopify failed to process ${file.filename}`)
        url = node.node?.image?.url ?? (node.node?.fileStatus === "READY" ? node.node?.originalSource?.url : undefined)
      }
      if (!url) warn(`files: ${file.filename} still processing; re-run the files step to pick up its URL`)
      uploads[file.filename] = { id, url }
      saveUploads()
      log(`files: uploaded ${file.filename}`)
    }
    const film = uploads["zuve-intro.mp4"]
    if (film?.id) log(`Hero film is in Files. Pick it in the Theme Editor: Home → Hero → Video.`)
  },

  async definitions() {
    // Product attributes: pinned in the admin, readable on the storefront, and
    // filterable once added in Search & Discovery → Filters (a manual step, see README).
    const defs = [
      ["category", "Category", "single_line_text_field", "Dark Feminine, Soft Feminine, Bare Necessities or Everyday Essentials."],
      ["shape", "Shape", "single_line_text_field", "Almond, Oval, Square, Coffin or Squoval."],
      ["length", "Length", "single_line_text_field", "Short, Medium or Long."],
      ["style", "Finish and style", "list.single_line_text_field", "French tip, Cat eye, Glossy, Shimmer, Matte, Floral."],
      ["colour", "Colour", "single_line_text_field", "Colour family, matching a colour collection (Red, Burgundy and Wine, …)."],
      ["colour_name", "Colour (as described)", "single_line_text_field", "Specifications tab, e.g. Chocolate brown French tips."],
      ["look", "Line under the name", "single_line_text_field", "Colour and style for the product page line, e.g. Brown French tip."],
      ["material", "Material", "single_line_text_field", "Soft gel only for the sets the master sheet marks as soft gel."],
      ["occasions", "Occasions", "list.single_line_text_field", "Festive, Bridal, Wedding guest, Party, Office, Everyday, Date night, Valentine."],
      ["nails", "Nails per set", "number_integer", "Number of nails in the set."],
      ["sizes", "Sizes in the set", "single_line_text_field", "[CONFIRM] Left blank until the client confirms; the row hides when blank."],
      ["blurb", "Card line", "single_line_text_field", "One-line finish description on collection product cards."],
      ["faqs", "Product FAQs", "json", "[{\"q\": \"…\", \"a\": \"…\"}], six questions about this product only."],
      ["base_colour", "Base colour", "single_line_text_field", "[CONFIRM] Specifications row; shows a placeholder until filled."],
      ["finish", "Finish", "single_line_text_field", "[CONFIRM] Specifications row, e.g. glossy; shows a placeholder until filled."],
      ["best_for", "Best for", "single_line_text_field", "One line for the comparison table; falls back to the card line."],
      ["size_chart", "Size chart", "json", "[{\"size\", \"mm\", \"nails\"}] from the client's measurements; shows placeholder rows until filled."],
      ["compare_handles", "Compare with", "json", "Handles of the sister sets in the comparison table, e.g. [\"cloud-french\", \"peach-french\"]."],
      ["added", "Added (YYYY-MM)", "single_line_text_field", "Month the product went live."],
    ]
    // Collection content (Collection Page doc): editable per collection in the admin.
    const collectionDefs = [
      ["group", "Group", "single_line_text_field", "shop, category, shape, length, finish, colour or occasion: picks the related-collection chips."],
      ["menu_name", "Menu name", "single_line_text_field", "Short name used in the breadcrumb and headings, e.g. Dark Feminine."],
      ["label", "Small label", "single_line_text_field", "Eyebrow above the H1, e.g. Shop by category."],
      ["image_asset", "Fallback image (theme asset)", "single_line_text_field", "Theme asset file used when the collection has no image."],
      ["second_image", "Second header photo (theme asset)", "single_line_text_field", "Theme asset file for the second photo beside the collection header."],
      ["intro", "Header intro", "multi_line_text_field", "Long intro under the H1. Supports [count], [price_range] and the policy tokens; falls back to the collection description."],
      ["pairs", "Pairs that ship free", "json", "[{\"label\", \"a\": handle, \"b\": handle}] (Collection §10)."],
      ["how_to_wear", "How to wear", "json", "{\"text\", \"cards\": [{\"title\", \"text\", \"tags\", \"product\", \"button_label\", \"collection\"}]} (Collection §11)."],
      ["explore", "Explore more", "json", "[{\"collection\": handle, \"title\", \"text\"}] (Collection §12)."],
      ["faqs", "Collection FAQs", "json", "[{\"q\", \"a\"}], 4 questions about this collection only (Collection §13)."],
    ]
    const all = [...defs.map((d) => [...d, "PRODUCT"]), ...collectionDefs.map((d) => [...d, "COLLECTION"])]
    for (const [key, name, type, description, ownerType] of all) {
      const definition = { name, namespace: "custom", key, type, description, ownerType, pin: true, access: { storefront: "PUBLIC_READ" } }
      if (DRY) {
        plan(`definitions: ${ownerType.toLowerCase()} custom.${key} (${type}, pinned, storefront PUBLIC_READ)`)
        continue
      }
      const result = await gql(
        `mutation($definition: MetafieldDefinitionInput!) { metafieldDefinitionCreate(definition: $definition) {
          createdDefinition { id } userErrors { field message code }
        } }`,
        { definition },
      )
      const taken = result.metafieldDefinitionCreate.userErrors.some((e) => e.code === "TAKEN")
      check(result.metafieldDefinitionCreate, `definitions: ${ownerType.toLowerCase()} custom.${key}`, ["TAKEN"])
      log(`definitions: ${ownerType.toLowerCase()} custom.${key} ${taken ? "exists" : "created"}`)
    }
  },

  async products() {
    const ids = await idMap("products", "Product")
    for (const product of data.products) {
      const existing = await findOne("products", product.handle, "id handle tags media(first: 50) { nodes { id } }")
      if (existing && !existing.tags?.includes("seeded") && !OVERWRITE_EXISTING) {
        warn(`products: ${product.handle} already exists and wasn't created by the seed; left as it is (pass --overwrite-existing to update it)`)
        ids.set(product.handle, existing.id)
        continue
      }
      const media = existing?.media?.nodes ?? []
      // productSet is declarative: the files list replaces the product's media.
      // Keep existing media by id when the product already has all its photos.
      const files =
        media.length >= product.images.length
          ? media.slice(0, product.images.length).map((m, i) => ({ id: m.id, alt: product.images[i].alt }))
          : product.images.map((img) => ({ originalSource: fileUrl(img.src || img.file), alt: img.alt, contentType: "IMAGE" }))
      const input = {
        ...(existing ? { id: existing.id } : {}),
        title: product.title,
        handle: product.handle,
        descriptionHtml: product.descriptionHtml,
        vendor: product.vendor,
        productType: product.productType,
        status: product.status,
        tags: [...new Set([...product.tags, "seeded"])],
        seo: product.seo,
        productOptions: [{ name: "Title", values: [{ name: "Default Title" }] }],
        variants: [
          {
            optionValues: [{ optionName: "Title", name: "Default Title" }],
            price: product.price,
            ...(product.compareAtPrice ? { compareAtPrice: product.compareAtPrice } : {}),
            // Untracked + CONTINUE keeps every set buyable until stock is wired up.
            inventoryPolicy: "CONTINUE",
            inventoryItem: { sku: product.sku, tracked: false },
          },
        ],
        metafields: product.metafields,
        files: files.filter((f) => f.id || f.originalSource),
      }
      if (DRY) {
        plan(`products: ${existing ? "update" : "create"} ${product.handle} (₹${product.price}, ${product.images.length} images, ${product.tags.length} tags, ${product.metafields.length} metafields)`)
        continue
      }
      const result = await gql(
        `mutation($input: ProductSetInput!) { productSet(input: $input, synchronous: true) {
          product { id handle } userErrors { field message code }
        } }`,
        { input },
      )
      check(result.productSet, `products: ${product.handle}`)
      ids.set(product.handle, result.productSet.product.id)
      log(`products: ${existing ? "updated" : "created"} ${product.handle}`)
    }
  },

  async collections() {
    const productIds = await idMap("products", "Product")
    const collectionIds = await idMap("collections", "Collection")
    for (const collection of data.collections) {
      let { kind, ruleSet } = collection
      let members = collection.products ?? []
      // TAG NOT_EQUALS isn't accepted by every store/API version: fall back to the verified member list.
      if (kind === "smart" && ruleSet.rules.some((r) => r.column === "TAG" && r.relation === "NOT_EQUALS") && !context.tagNotEquals) {
        warn(`collections: ${collection.handle} uses TAG NOT_EQUALS, which this store doesn't allow; creating it as a manual collection`)
        kind = "manual"
        members = collection.fallbackProducts ?? collection.members
        ruleSet = undefined
      }

      const existing = await findOne("collections", collection.handle, "id handle ruleSet { appliedDisjunctively }")
      if (existing && Boolean(existing.ruleSet) !== (kind === "smart")) {
        warn(
          `collections: ${collection.handle} exists as a ${existing.ruleSet ? "smart" : "manual"} collection but should be ${kind}. ` +
            `Shopify can't switch types: delete it in the admin and re-run this step.`,
        )
      }
      const imageUrl = collection.image ? fileUrl(collection.image.file) : undefined
      const input = {
        ...(existing ? { id: existing.id } : { handle: collection.handle }),
        title: collection.title,
        descriptionHtml: collection.descriptionHtml,
        sortOrder: collection.sortOrder,
        seo: collection.seo,
        ...(imageUrl ? { image: { src: imageUrl, altText: collection.image.alt } } : {}),
        ...(kind === "smart" && (!existing || existing.ruleSet) ? { ruleSet } : {}),
      }
      let id = existing?.id
      if (DRY) {
        const rule = kind === "smart" ? ruleSet.rules.map((r) => `${r.column} ${r.relation} ${r.condition}`).join(ruleSet.appliedDisjunctively ? " OR " : " AND ") : `${members.length} products`
        plan(`collections: ${existing ? "update" : "create"} ${kind} ${collection.handle} [${rule}] sort ${collection.sortOrder}`)
        id = fakeId("Collection", collection.handle)
      } else if (existing) {
        const result = await gql(
          `mutation($input: CollectionInput!) { collectionUpdate(input: $input) { collection { id } userErrors { field message } } }`,
          { input },
        )
        check(result.collectionUpdate, `collections: update ${collection.handle}`)
        log(`collections: updated ${collection.handle}`)
      } else {
        const result = await gql(
          `mutation($input: CollectionInput!) { collectionCreate(input: $input) { collection { id } userErrors { field message } } }`,
          { input },
        )
        check(result.collectionCreate, `collections: create ${collection.handle}`)
        id = result.collectionCreate.collection.id
        log(`collections: created ${kind} ${collection.handle}`)
      }
      collectionIds.set(collection.handle, id)

      if (kind === "manual" && members.length) {
        const wanted = members.map((handle) => productIds.get(handle)).filter(Boolean)
        if (wanted.length !== members.length) warn(`collections: ${collection.handle} references products that don't exist yet; run the products step first`)
        if (DRY) {
          plan(`collections: ${collection.handle} add ${wanted.length} products in order${collection.sortOrder === "MANUAL" ? " and reorder" : ""}`)
        } else {
          const current = await gql(`query($id: ID!) { collection(id: $id) { products(first: 250) { nodes { id } } } }`, { id })
          const have = new Set(current.collection.products.nodes.map((n) => n.id))
          const missing = wanted.filter((pid) => !have.has(pid))
          if (missing.length) {
            const added = await gql(
              `mutation($id: ID!, $productIds: [ID!]!) { collectionAddProductsV2(id: $id, productIds: $productIds) { job { id done } userErrors { field message } } }`,
              { id, productIds: missing },
            )
            check(added.collectionAddProductsV2, `collections: add products to ${collection.handle}`)
            await waitForJob(added.collectionAddProductsV2.job, `collections: ${collection.handle}`)
          }
          if (collection.sortOrder === "MANUAL") {
            const moves = wanted.map((pid, i) => ({ id: pid, newPosition: String(i) }))
            const reordered = await gql(
              `mutation($id: ID!, $moves: [MoveInput!]!) { collectionReorderProducts(id: $id, moves: $moves) { job { id done } userErrors { field message } } }`,
              { id, moves },
            )
            check(reordered.collectionReorderProducts, `collections: reorder ${collection.handle}`)
            await waitForJob(reordered.collectionReorderProducts.job, `collections: reorder ${collection.handle}`)
          }
        }
      }
      await setMetafields(id, collection.metafields, `collections: ${collection.handle}`)
    }
    if (!DRY) log("Smart collections reindex for a few seconds; a count of 0 right after creation is expected.")
  },

  async publish() {
    // status: ACTIVE ≠ visible: products and collections must be published to the
    // Online Store publication. Pages and articles publish via isPublished.
    let publicationId = null
    if (!DRY) {
      // Publication.name still carries "Online Store"; catalog is null for channel publications.
      const publications = (await gql(`{ publications(first: 50) { nodes { id name catalog { title } } } }`)).publications.nodes.map((p) => ({
        id: p.id,
        name: p.name || p.catalog?.title || "",
      }))
      publicationId = publications.find((p) => /online store/i.test(p.name ?? ""))?.id
      if (!publicationId) fail(`No "Online Store" publication found (have: ${publications.map((p) => p.name).join(", ")}). Is the Online Store channel installed?`)
    }
    const products = await idMap("products", "Product")
    const collections = await idMap("collections", "Collection")
    const targets = [
      ...data.products.map((p) => ["product", p.handle, products.get(p.handle)]),
      ...data.collections.map((c) => ["collection", c.handle, collections.get(c.handle)]),
    ]
    for (const [type, handle, id] of targets) {
      if (!id) {
        warn(`publish: ${type} ${handle} not found; run its step first`)
        continue
      }
      if (DRY) continue
      const result = await gql(
        `mutation($id: ID!, $input: [PublicationInput!]!) { publishablePublish(id: $id, input: $input) { userErrors { field message } } }`,
        { id, input: [{ publicationId }] },
      )
      check(result.publishablePublish, `publish: ${type} ${handle}`)
    }
    if (DRY) plan(`publish: ${data.products.length} products and ${data.collections.length} collections to the Online Store publication`)
    else log(`publish: ${targets.length} products and collections published to the Online Store`)
  },

  async pages() {
    for (const page of data.pages) {
      const existing = await findOne("pages", page.handle)
      let id = existing?.id
      const fields = { title: page.title, body: page.bodyHtml, isPublished: true }
      if (DRY) {
        plan(`pages: ${existing ? "update" : "create"} /pages/${page.handle} (template later: ${page.templateSuffix}${page.hidden ? ", noindex" : ""})`)
        id = fakeId("Page", page.handle)
      } else if (existing) {
        const result = await gql(
          `mutation($id: ID!, $page: PageUpdateInput!) { pageUpdate(id: $id, page: $page) { page { id } userErrors { field message code } } }`,
          { id, page: fields },
        )
        check(result.pageUpdate, `pages: update ${page.handle}`)
        log(`pages: updated ${page.handle}`)
      } else {
        const result = await gql(
          `mutation($page: PageCreateInput!) { pageCreate(page: $page) { page { id } userErrors { field message code } } }`,
          { page: { ...fields, handle: page.handle } },
        )
        check(result.pageCreate, `pages: create ${page.handle}`)
        id = result.pageCreate.page.id
        log(`pages: created ${page.handle}`)
      }
      await setMetafields(id, [...page.metafields, ...seoMetafields(page.seo)], `pages: ${page.handle}`)
    }
  },

  async blog() {
    let blogId
    const blog = await findOne("blogs", "news", "id handle title")
    if (DRY) {
      plan(`blog: find or create blog "news", titled Blog`)
      blogId = fakeId("Blog", "news")
    } else if (blog) {
      blogId = blog.id
      if (blog.title !== "Blog") {
        const result = await gql(
          `mutation($id: ID!, $blog: BlogUpdateInput!) { blogUpdate(id: $id, blog: $blog) { blog { id } userErrors { field message code } } }`,
          { id: blogId, blog: { title: "Blog" } },
        )
        check(result.blogUpdate, "blog: rename to Blog")
      }
      log(`blog: using /blogs/news`)
    } else {
      const result = await gql(
        `mutation($blog: BlogCreateInput!) { blogCreate(blog: $blog) { blog { id } userErrors { field message code } } }`,
        { blog: { title: "Blog", handle: "news" } },
      )
      check(result.blogCreate, "blog: create news")
      blogId = result.blogCreate.blog.id
      log(`blog: created /blogs/news`)
    }

    const existingArticles = DRY
      ? new Map()
      : new Map(
          (await gql(`query($id: ID!) { blog(id: $id) { articles(first: 250) { nodes { id handle } } } }`, { id: blogId })).blog.articles.nodes.map((a) => [a.handle, a.id]),
        )
    for (const article of data.articles) {
      const imageUrl = fileUrl(article.image.file)
      const fields = {
        title: article.title,
        body: article.bodyHtml,
        summary: article.summaryHtml,
        isPublished: true,
        publishDate: article.publishDate,
        tags: article.tags,
        ...(imageUrl ? { image: { url: imageUrl, altText: article.image.alt } } : {}),
      }
      let id = existingArticles.get(article.handle)
      if (DRY) {
        plan(`blog: ${id ? "update" : "create"} article ${article.handle} (${article.publishDate.slice(0, 10)}, ${article.metafields.length} metafields)`)
        id = fakeId("Article", article.handle)
      } else if (id) {
        const result = await gql(
          `mutation($id: ID!, $article: ArticleUpdateInput!) { articleUpdate(id: $id, article: $article) { article { id } userErrors { field message code } } }`,
          { id, article: fields },
        )
        check(result.articleUpdate, `blog: update ${article.handle}`)
        log(`blog: updated ${article.handle}`)
      } else {
        const result = await gql(
          `mutation($article: ArticleCreateInput!) { articleCreate(article: $article) { article { id } userErrors { field message code } } }`,
          { article: { ...fields, blogId, handle: article.handle, author: { name: article.author } } },
        )
        check(result.articleCreate, `blog: create ${article.handle}`)
        id = result.articleCreate.article.id
        log(`blog: created ${article.handle}`)
      }
      await setMetafields(id, [...article.metafields, ...seoMetafields(article.seo)], `blog: ${article.handle}`)
    }
  },

  async policies() {
    // A live store's legal policies are only replaced with --overwrite-existing.
    const current = DRY ? [] : (await gql(`{ shop { shopPolicies { type body } } }`)).shop.shopPolicies
    for (const doc of data.policies) {
      if (DRY) {
        plan(`policies: ${doc.type} → /policies/${doc.handle}${doc.pendingLegalText ? " ([CONFIRM] full legal text pending)" : ""} (skipped if the store already has text, unless --overwrite-existing)`)
        continue
      }
      const existing = current.find((p) => p.type === doc.type)
      if (existing?.body?.trim() && existing.body !== doc.bodyHtml && !OVERWRITE_EXISTING) {
        warn(`policies: ${doc.handle} already has text in this store; left as it is (pass --overwrite-existing to replace it)`)
        continue
      }
      const result = await gql(
        `mutation($shopPolicy: ShopPolicyInput!) { shopPolicyUpdate(shopPolicy: $shopPolicy) { shopPolicy { id url } userErrors { field message code } } }`,
        { shopPolicy: { type: doc.type, body: doc.bodyHtml } },
      )
      check(result.shopPolicyUpdate, `policies: ${doc.handle}`)
      log(`policies: ${doc.handle} saved`)
    }
  },

  async menus() {
    const collections = await idMap("collections", "Collection")
    const pages = await idMap("pages", "Page")
    const blog = await findOne("blogs", "news")
    const policies = DRY
      ? []
      : (await gql(`{ shop { shopPolicies { id url } } }`)).shop.shopPolicies.map((p) => ({ id: p.id, path: new URL(p.url).pathname }))

    // Prefer resource links so menu items follow handle changes; fall back to a plain path.
    const toItem = (item) => {
      const path = item.url
      let link = { type: "HTTP", url: path }
      let match
      if (path === "/") link = { type: "FRONTPAGE" }
      else if (path === "/search") link = { type: "SEARCH" }
      else if ((match = path.match(/^\/collections\/([^/?#]+)$/)) && collections.get(match[1])) link = { type: "COLLECTION", resourceId: collections.get(match[1]) }
      else if ((match = path.match(/^\/pages\/([^/?#]+)$/)) && pages.get(match[1])) link = { type: "PAGE", resourceId: pages.get(match[1]) }
      else if (path === "/blogs/news" && (blog?.id || DRY)) link = { type: "BLOG", resourceId: blog?.id ?? fakeId("Blog", "news") }
      else if (path.startsWith("/policies/")) {
        const policy = policies.find((p) => p.path === path)
        if (policy) link = { type: "SHOP_POLICY", resourceId: policy.id }
        else if (DRY) link = { type: "SHOP_POLICY", resourceId: fakeId("ShopPolicy", path.split("/").pop()) }
      }
      if (link.type === "HTTP" && !DRY) warn(`menus: "${item.title}" → ${path} is a plain link (no matching resource)`)
      return { title: item.title, ...link, ...(item.items?.length ? { items: item.items.map(toItem) } : {}) }
    }

    const existingMenus = DRY ? [] : await listAll("menus", "id handle title")
    for (const menu of data.menus) {
      const items = menu.items.map(toItem)
      const existing = existingMenus.find((m) => m.handle === menu.handle)
      const count = (list) => list.reduce((n, i) => n + 1 + (i.items ? count(i.items) : 0), 0)
      if (DRY) {
        plan(`menus: ${existing ? "update" : "create"} ${menu.handle} "${menu.title}" (${count(items)} links)`)
        continue
      }
      if (existing) {
        const result = await gql(
          `mutation($id: ID!, $title: String!, $handle: String, $items: [MenuItemUpdateInput!]!) {
            menuUpdate(id: $id, title: $title, handle: $handle, items: $items) { menu { id } userErrors { field message code } }
          }`,
          { id: existing.id, title: menu.title, handle: menu.handle, items },
        )
        check(result.menuUpdate, `menus: update ${menu.handle}`)
        log(`menus: updated ${menu.handle}`)
      } else {
        const result = await gql(
          `mutation($title: String!, $handle: String!, $items: [MenuItemCreateInput!]!) {
            menuCreate(title: $title, handle: $handle, items: $items) { menu { id } userErrors { field message code } }
          }`,
          { title: menu.title, handle: menu.handle, items },
        )
        check(result.menuCreate, `menus: create ${menu.handle}`)
        log(`menus: created ${menu.handle}`)
      }
    }
  },

  async redirects() {
    for (const redirect of data.redirects) {
      if (DRY) {
        plan(`redirects: ${redirect.path} → ${redirect.target}`)
        continue
      }
      const found = await gql(`query($q: String!) { urlRedirects(first: 5, query: $q) { nodes { id path target } } }`, { q: `path:${redirect.path}` })
      const existing = found.urlRedirects.nodes.find((r) => r.path === redirect.path)
      if (existing?.target === redirect.target) {
        log(`redirects: ${redirect.path} already set`)
        continue
      }
      if (existing) {
        const result = await gql(
          `mutation($id: ID!, $urlRedirect: UrlRedirectInput!) { urlRedirectUpdate(id: $id, urlRedirect: $urlRedirect) { urlRedirect { id } userErrors { field message code } } }`,
          { id: existing.id, urlRedirect: redirect },
        )
        check(result.urlRedirectUpdate, `redirects: ${redirect.path}`)
      } else {
        const result = await gql(
          `mutation($urlRedirect: UrlRedirectInput!) { urlRedirectCreate(urlRedirect: $urlRedirect) { urlRedirect { id } userErrors { field message code } } }`,
          { urlRedirect: redirect },
        )
        check(result.urlRedirectCreate, `redirects: ${redirect.path}`)
      }
      log(`redirects: ${redirect.path} → ${redirect.target}`)
    }
  },

  /** Second pass, after `npm run push`: point collections and pages at their templates. */
  async templates() {
    const collections = await idMap("collections", "Collection")
    const pages = await idMap("pages", "Page")
    for (const collection of data.collections.filter((c) => c.templateSuffix)) {
      const id = collections.get(collection.handle)
      if (!id) {
        warn(`templates: collection ${collection.handle} not found`)
        continue
      }
      if (DRY) {
        plan(`templates: collection ${collection.handle} → collection.${collection.templateSuffix}.json`)
        continue
      }
      const result = await gql(
        `mutation($input: CollectionInput!) { collectionUpdate(input: $input) { collection { id } userErrors { field message } } }`,
        { input: { id, templateSuffix: collection.templateSuffix } },
      )
      check(result.collectionUpdate, `templates: collection ${collection.handle}`)
    }
    for (const page of data.pages.filter((p) => p.templateSuffix)) {
      const id = pages.get(page.handle)
      if (!id) {
        warn(`templates: page ${page.handle} not found`)
        continue
      }
      if (DRY) {
        plan(`templates: page ${page.handle} → page.${page.templateSuffix}.json`)
        continue
      }
      const result = await gql(
        `mutation($id: ID!, $page: PageUpdateInput!) { pageUpdate(id: $id, page: $page) { page { id } userErrors { field message code } } }`,
        { id, page: { templateSuffix: page.templateSuffix } },
      )
      check(result.pageUpdate, `templates: page ${page.handle}`)
    }
    if (!DRY) log(`templates: assigned ${data.collections.filter((c) => c.templateSuffix).length} collection and ${data.pages.length} page templates`)
  },
}

// ---------------------------------------------------------------------------
// Run
// ---------------------------------------------------------------------------

console.log(`\nZuve seed → ${DRY ? "DRY RUN (no network)" : STORE} · API ${API_VERSION} · steps: ${steps.join(", ")}`)
if (!DRY && !steps.includes("check")) await STEP_IMPL.check()
for (const step of ALL_STEPS.filter((s) => steps.includes(s))) {
  console.log(`\n▸ ${step}`)
  try {
    await STEP_IMPL[step]()
  } catch (error) {
    fail(`${step} failed: ${error.message}\n  Fix the cause and re-run with --only=${steps.slice(steps.indexOf(step)).join(",")} (every step is idempotent).`)
  }
}

console.log(`\n✓ Done${DRY ? " (dry run)" : ""}. ${warnings.length} warning(s).`)
if (!DRY && !steps.includes("templates")) {
  console.log(
    "\nNext: push the theme (npm run push), then run `npm run seed -- --only=templates` to assign collection/page templates.\n" +
      "Manual: Search & Discovery → Filters (shape, length, finish, colour, mood, occasions); Settings → Policies review (see README).",
  )
}
