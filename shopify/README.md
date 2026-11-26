# Zuve Beauty: Shopify theme

A native Shopify Online Store 2.0 theme ported from the Next.js storefront in
`../src`, following `../NEXTJS-TO-SHOPIFY-MIGRATION-GUIDE.md`. The Next.js app
is untouched; this folder is self-contained.

```
shopify/
  theme/        The theme Shopify serves (layout, templates, sections, snippets, assets, config, locales)
  src/          Tailwind input (theme.css + one stylesheet per area) → theme/assets/theme.css
  scripts/      export-content.ts (Next.js content → data/), seed.mjs (Admin API), build-icons.mjs, check.sh
  data/         Generated seed data (see data/README.md)
  CONTRACT.md   Section names, setting IDs and metafield keys shared by the theme and the seed
```

## How the Next.js app maps onto Shopify

| Next.js | Shopify |
|---|---|
| `app/page.tsx` (sections 1.1–1.17) | `templates/index.json`, one section per sitemap row |
| `app/products/[slug]` (14.1–14.17) | `templates/product.json` + `main-product` and product sections |
| `app/collections/[handle]` + `content/collections.ts` | Collections (smart on tags, or manual) + `main-collection`; each collection's extra blocks are a generated `collection.<handle>.json` |
| `app/pages/[handle]` hand-built pages | Shopify pages with `page.<handle>.json` templates |
| guides, cities, keyword landing, reserved pages | Shopify pages on shared templates (`page.guide`, `page.city`, `page.landing`, `page.reserved`) driven by page metafields |
| `app/blogs/news` + `content/journal.ts` | Blog `news` ("Journal") + articles with metafields |
| `app/policies/[policy]` | Shopify's own legal policies (`/policies/*`) |
| `config/policies.ts`, `config/site.ts` | Theme settings → Policies & claims, Contact & social |
| `config/site.ts` navigation | Menus: `main-menu` (3 levels), `footer-shop`, `footer-nail-school`, `footer-help`, `footer-legal` |
| `lib/cart.ts` (localStorage bag) | Shopify's real cart (AJAX Cart API) and checkout |
| `lib/wishlist.ts`, recently viewed | Same localStorage stand-ins, in `assets/theme.js` |
| Newsletter form (stored nothing) | Shopify customer form: sign-ups land in Customers, tagged `newsletter` |
| Contact form (opened the email app) | Shopify contact form: messages go to the store email |
| Tailwind v4 + Motion + lucide-react | Same Tailwind classes compiled to one CSS file; Motion → CSS + IntersectionObserver; lucide → `snippets/icon.liquid` |
| `next/font` | Hanken Grotesk + Instrument Serif self-hosted in `assets/` |
| `next/image` | `snippets/media-image.liquid` (Shopify CDN sizes for uploaded images, theme assets as fallback) |
| `sitemap.ts`, `robots.ts`, `noindex` | Shopify's generated sitemap.xml and robots.txt; `seo.hidden` metafield for noindex |

### One source of truth for figures

Every figure, claim and offer is a theme setting (**Online Store → Themes →
Customize → Theme settings → Policies & claims**). Text in sections, metafields
and page/article bodies uses tokens such as `[free_shipping_from]`, `[cod_fee]`,
`[wear_time]` or `[processing]`, which `snippets/policy-text.liquid` fills in.
Change the setting once and every page follows. Product descriptions, SEO
fields and the legal policies keep literal figures because Shopify shows them
outside the theme (Google, Shop, checkout).

## Working on the theme

```bash
cd shopify
npm install
npm run build:css      # after changing any classes in Liquid or theme JS
npm run check          # Theme Check (or: sh scripts/check.sh for errors/warnings only)
npm run verify         # cross-file checks: templates vs section schemas, seed data, assets, menu links
npm run dev -- --store <store>.myshopify.com   # live preview with hot reload
```

`theme/assets/theme.css` is generated. Commit it: Shopify has no build step.

## Going live

Data first, then the theme, then the template assignments, so nothing ever
points at a product, page or template that doesn't exist yet.

1. **Admin API token** (guide §2.2): in the store admin, Settings → Apps and
   sales channels → Develop apps → Create an app. Give it the Admin API scopes
   `write_products`, `write_files`, `write_publications`, `write_content`,
   `write_online_store_navigation` and `write_legal_policies`, install it, and
   copy the `shpat_…` token into `shopify/.env`:
   ```
   SHOPIFY_STORE=your-store.myshopify.com
   SHOPIFY_ADMIN_ACCESS_TOKEN=shpat_…
   # optional: SHOPIFY_API_VERSION=2026-01
   ```
2. **Export** the Next.js content to `data/` (re-run whenever `../src/config`
   or `../src/content` changes; it also regenerates the collection templates):
   ```bash
   npm run export
   ```
3. **Seed** the store. Check the plan first; it needs no token:
   ```bash
   npm run seed -- --dry-run
   npm run seed
   ```
   This uploads the photos and the hero film to Files, creates the metafield
   definitions, 22 products, 58 collections (smart where a tag rule reproduces
   the Next.js filter exactly, manual otherwise; the table is in
   `data/README.md`), pages, the Journal blog and its articles, the four legal
   policies, the five menus and the gift-card redirect, and publishes products
   and collections to the Online Store. It's idempotent by handle, so it's safe
   to re-run; `--only=products,collections` runs single steps.
4. **Push the theme** as an unpublished theme:
   ```bash
   npm run build:css && npm run push -- --store your-store.myshopify.com
   ```
5. **Assign templates** to the collections and pages that use their own:
   ```bash
   npm run seed -- --only=templates
   ```
6. Do the **manual steps** below, check the theme preview at 320, 375 and
   1440px wide, then publish it from Online Store → Themes.

## Manual steps in Shopify admin

These can't be done from the theme or the Admin API:

1. **Currency and money format.** Settings → Markets / Store currency: INR.
   Settings → General → Store currency → Change formatting: set
   "HTML with currency" and "HTML without currency" to `₹{{amount_no_decimals}}`
   so prices read `₹799` like the old site.
2. **Filters.** Apps → Search & Discovery → Filters: add Shape, Length, Finish,
   Colour, Mood and Occasions (product metafields `custom.*`, created by the
   seed), plus Price and Availability. The collection page renders whatever is
   configured there.
3. **Reviews.** Install Judge.me. It writes `reviews.rating` and
   `reviews.rating_count`, which the cards and PDP read; ratings only show from
   3 reviews (Theme settings → Reviews). Add Judge.me's app block to the product
   reviews section in the theme editor.
4. **Hero film.** Upload `public/video/zuve-intro.mp4` under Content → Files
   (the seed does this for you) and pick it in the home hero's Video setting.
   It only plays on screens ≥768px without reduced motion (Z-15).
5. **WhatsApp.** Once there's a number, add it in Theme settings → Contact &
   social. Every WhatsApp button appears automatically (Z-25).
6. **Customer accounts.** The `customers/*` templates support classic
   accounts. With new customer accounts (Shopify's default) `/account` is
   hosted by Shopify and those templates are unused.
7. **Payments, COD and shipping rates.** Razorpay, COD (and its fee), the ₹1,500
   free-shipping threshold and the ₹100 flat rate are store settings
   (Settings → Payments / Shipping and delivery). Keep them equal to the theme
   settings, which only describe them.
8. **Email marketing.** Newsletter sign-ups are real now. Set up the welcome
   email (and the first-order code, if the 10% offer is confirmed) in Shopify
   Email or Klaviyo before promoting it.

## Things still waiting on the client

Carried over from the Next.js `[CONFIRM]` notes: COD fee vs "paid in full",
wear time and reuse count, the 10% first-order and bundle offers, bestseller
order (the `bestsellers` collection is manual), per-product photography,
finishes and moods (product metafields), founder names and photos, the
WhatsApp number, order-by dates, and the application video for How it works.

## Deploying and the GitHub sync

Pick one source of truth (guide §9): edit code in Git and deploy with
`npm run push` (unpublished theme) or `shopify theme push --theme <id> --path theme`;
use the theme editor for content and settings only. Shopify's GitHub
integration expects the theme at the root of a branch, so if you want it,
publish this folder to its own branch:

```bash
git subtree split --prefix shopify/theme -b shopify-theme
git push origin shopify-theme
```

Then connect the `shopify-theme` branch in Online Store → Themes → Add theme →
Connect from GitHub. Theme-editor edits are committed back to that branch
("Update from Shopify"), so pull it before pushing again.
