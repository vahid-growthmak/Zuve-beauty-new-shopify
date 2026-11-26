# Zuve Beauty: Shopify theme

A native Shopify Online Store 2.0 theme for Zuve Beauty (press-on nails),
plus the tooling that builds its CSS and seeds a store with its content.
The theme folders sit at the repo root, so the repo can be connected
directly with Shopify's GitHub integration.

```
assets/  config/  layout/  locales/  sections/  snippets/  templates/
            The theme Shopify serves. Everything else is ignored by Shopify.
src/        Tailwind input (theme.css + one stylesheet per area) → assets/theme.css
data/       Store content: products, collections, pages, Journal, policies, menus (see data/README.md)
media/      Files that go to Shopify Files rather than the theme (the hero film)
scripts/    seed.mjs (Admin API), verify.mjs, build-icons.mjs, check.sh
CONTRACT.md Section names, setting IDs and metafield keys shared by the theme and the data
```

## How the store is put together

| Area | Shopify |
|---|---|
| Home (sitemap sections 1.1–1.17) | `templates/index.json`, one section per sitemap row |
| Product page (14.1–14.17) | `templates/product.json` + `main-product` and the product sections |
| Collections | Smart collections (on tags) or manual ones + `main-collection`; collections with extra blocks use `collection.<handle>.json` |
| Hand-built pages (about, hubs, Find My Set, Build a Bundle…) | Shopify pages with `page.<handle>.json` templates |
| Guides, cities, keyword landing, reserved pages | Shopify pages on shared templates (`page.guide`, `page.city`, `page.landing`, `page.reserved`) driven by page metafields |
| Journal | Blog `news` + articles with metafields |
| Legal policies | Shopify's own policies (`/policies/*`) |
| Figures, claims, contact details | Theme settings → Policies & claims, Contact & social |
| Navigation | Menus: `main-menu` (3 levels), `footer-shop`, `footer-nail-school`, `footer-help`, `footer-legal` |
| Bag and checkout | Shopify's cart (AJAX Cart API) and checkout |
| Wishlist, recently viewed | localStorage, in `assets/theme.js` |
| Newsletter | Shopify customer form: sign-ups land in Customers, tagged `newsletter` |
| Contact form | Shopify contact form: messages go to the store email |
| Styling | Tailwind v4 compiled to one CSS file; motion is CSS + IntersectionObserver; icons are `snippets/icon.liquid` |
| Fonts | Hanken Grotesk + Instrument Serif, self-hosted in `assets/` |
| Images | `snippets/media-image.liquid` (Shopify CDN sizes for uploaded images, theme assets as fallback) |
| SEO | Shopify's generated sitemap.xml and robots.txt; `seo.hidden` metafield for noindex |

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
npm install
npm run build:css      # after changing any classes in Liquid or theme JS
npm run check          # Theme Check (or: sh scripts/check.sh for errors/warnings only)
npm run verify         # cross-file checks: templates vs section schemas, seed data, assets, menu links
npm run dev -- --store <store>.myshopify.com   # live preview with hot reload
npm run icons          # rebuild snippets/icon.liquid after adding a lucide icon name
```

`assets/theme.css` is generated. Commit it: Shopify has no build step.

## Going live

Data first, then the theme, then the template assignments, so nothing ever
points at a product, page or template that doesn't exist yet.

1. **Admin API token**: in the store admin, Settings → Apps and sales
   channels → Develop apps → Create an app. Give it the Admin API scopes
   `write_products`, `write_files`, `write_publications`, `write_content`,
   `write_online_store_navigation` and `write_legal_policies`, install it, and
   copy the `shpat_…` token (only Admin API `shpat_` tokens can create
   products) into `.env` at the repo root (git-ignored):
   ```
   SHOPIFY_STORE=your-store.myshopify.com
   SHOPIFY_ADMIN_ACCESS_TOKEN=shpat_…
   # optional: SHOPIFY_API_VERSION=2026-01
   ```
2. **Seed** the store. Check the plan first; it needs no token:
   ```bash
   npm run seed -- --dry-run
   npm run seed
   ```
   This uploads the photos and the hero film to Files, creates the metafield
   definitions, 22 products, 58 collections (smart where a tag rule selects
   exactly the right sets, manual otherwise; see `data/README.md`), pages, the
   Journal blog and its articles, the four legal policies, the five menus and
   the gift-card redirect, and publishes products and collections to the
   Online Store. It's idempotent by handle, so it's safe to re-run;
   `--only=products,collections` runs single steps.
3. **Push the theme** as an unpublished theme (or connect GitHub, below):
   ```bash
   npm run build:css && npm run push -- --store your-store.myshopify.com
   ```
4. **Assign templates** to the collections and pages that use their own:
   ```bash
   npm run seed -- --only=templates
   ```
5. Do the **manual steps** below, check the theme preview at 320, 375 and
   1440px wide, then publish it from Online Store → Themes.

## Manual steps in Shopify admin

These can't be done from the theme or the Admin API:

1. **Currency and money format.** Settings → Markets / Store currency: INR.
   Settings → General → Store currency → Change formatting: set
   "HTML with currency" and "HTML without currency" to `₹{{amount_no_decimals}}`
   so prices read `₹799`.
2. **Filters.** Apps → Search & Discovery → Filters: add Shape, Length, Finish,
   Colour, Mood and Occasions (product metafields `custom.*`, created by the
   seed), plus Price and Availability. The collection page renders whatever is
   configured there.
3. **Reviews.** Install Judge.me. It writes `reviews.rating` and
   `reviews.rating_count`, which the cards and PDP read; ratings only show from
   3 reviews (Theme settings → Reviews). Add Judge.me's app block to the product
   reviews section in the theme editor.
4. **Hero film.** The seed uploads `media/zuve-intro.mp4` to Content → Files;
   pick it in the home hero's Video setting. It only plays on screens ≥768px
   without reduced motion (Z-15).
5. **WhatsApp.** Once there's a number, add it in Theme settings → Contact &
   social. Every WhatsApp button appears automatically (Z-25).
6. **Customer accounts.** The `customers/*` templates support classic
   accounts. With new customer accounts (Shopify's default) `/account` is
   hosted by Shopify and those templates are unused.
7. **Payments, COD and shipping rates.** Razorpay, COD (and its fee), the ₹1,500
   free-shipping threshold and the ₹100 flat rate are store settings
   (Settings → Payments / Shipping and delivery). Keep them equal to the theme
   settings, which only describe them.
8. **Email marketing.** Newsletter sign-ups are real. Set up the welcome
   email (and the first-order code, if the 10% offer is confirmed) in Shopify
   Email or Klaviyo before promoting it.

## Things still waiting on the client

COD fee vs "paid in full", wear time and reuse count, the 10% first-order and
bundle offers, bestseller order (the `bestsellers` collection is manual),
per-product photography, finishes and moods (product metafields), founder
names and photos, the WhatsApp number, order-by dates, and the application
video for How it works.

## Deploying and the GitHub sync

Pick one source of truth: either edit code in Git and deploy with
`npm run push` (or `shopify theme push --theme <id>`), or connect the repo with
Shopify's GitHub integration (Online Store → Themes → Add theme → Connect from
GitHub, then pick this repo and branch). Shopify reads only the theme folders
and ignores `src/`, `data/`, `media/`, `scripts/` and the root files.

With GitHub connected, edits made in the theme editor are committed back to
the connected branch ("Update from Shopify"), so pull before pushing again.
If you'd rather keep `main` free of those commits, connect a separate branch
(for example `live`) and merge `main` into it to deploy.
