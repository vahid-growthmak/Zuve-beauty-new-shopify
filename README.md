# Zuve Beauty: Shopify theme

A native Shopify Online Store 2.0 theme for Zuve Beauty (press on nails),
plus the tooling that builds its CSS and seeds a store with its content.
The theme folders sit at the repo root, so the repo can be connected
directly with Shopify's GitHub integration.

The spec is the four client documents in `Updation/` (final, November 2026):
Global Layout, Homepage, Collection Page and Product Page.

```
assets/  config/  layout/  locales/  sections/  snippets/  templates/
            The theme Shopify serves. Everything else is ignored by Shopify.
src/        Tailwind input (theme.css + one stylesheet per area) → assets/theme.css
data/       Demo store content: products, collections, pages, blog, policies, menus (see data/README.md)
media/      Files that go to Shopify Files rather than the theme (the old intro film)
scripts/    seed.mjs (Admin API), verify.mjs, build-icons.mjs, check.sh
CONTRACT.md Section names, setting IDs and metafield keys shared by the theme and the data
```

## How the store is put together

| Area | Shopify |
|---|---|
| Homepage (Homepage doc, 18 sections) | `templates/index.json`, one section per doc section |
| Product page (Product Page doc) | `templates/product.json` + `main-product` and the product sections |
| Collections (Collection Page doc, 39 pages) | One template, `templates/collection.json`; smart collections on product tags (bestsellers is manual); per-collection content from collection metafields |
| Hand-built pages (about, hubs, Find My Set…) | Shopify pages with `page.<handle>.json` templates |
| Guides, cities, keyword landing, reserved pages | Shopify pages on shared templates (`page.guide`, `page.city`, `page.landing`, `page.reserved`) driven by page metafields |
| Blog | Blog `news` + articles with metafields |
| Legal policies | Shopify's own policies (`/policies/*`) |
| Figures, claims, contact details | Theme settings → Policies & claims, Contact & social |
| Navigation | Menus: `main-menu` (Home · Shop ▾ 7-column mega menu · Nail School ▾ · Blog · About Us), `footer-shop`, `footer-nail-school`, `footer-help`, `footer-company`, `footer-legal`, `mobile-help`. Collection links hide until the collection has 4 products (Theme settings → Navigation) |
| Bag and checkout | Shopify's cart (AJAX Cart API) and checkout |
| 10% sign-up | Shopify customer form: sign-ups land in Customers, tagged `newsletter`. A WhatsApp option appears once a number is set |
| Contact form | Shopify contact form: messages go to the store email |
| Styling | Brand tokens (Ink, Cream, Wine, Blush, Deep wine) and Tailwind v4 compiled to one CSS file; motion is CSS + IntersectionObserver; icons are `snippets/icon.liquid` |
| Fonts | Inter Tight + Instrument Serif, self-hosted in `assets/` |
| Delivery checker | States the policy times for a pincode, never a guessed date, until a Shiprocket lookup is wired in (`assets/delivery-estimate.js`) |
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

1. **API access.** Either way, the app needs the Admin API scopes
   `write_products`, `write_files`, `write_publications`, `write_content`,
   `write_online_store_navigation` and `write_legal_policies`, and goes in
   `.env` at the repo root (git-ignored):
   - **Dev Dashboard app** (the current way): create the app in the Dev
     Dashboard, select those scopes on its version, install it on the store,
     and copy its client ID and secret. The seed exchanges them for a 24-hour
     token on each run.
     ```
     SHOPIFY_STORE=your-store.myshopify.com
     SHOPIFY_CLIENT_ID=…
     SHOPIFY_CLIENT_SECRET=…
     ```
   - **Store-admin custom app**: Settings → Apps and sales channels → Develop
     apps, install it and copy the `shpat_…` token (only Admin API tokens can
     create products):
     ```
     SHOPIFY_STORE=your-store.myshopify.com
     SHOPIFY_ADMIN_ACCESS_TOKEN=shpat_…
     ```
   Optional: `SHOPIFY_API_VERSION=2026-01`.
2. **Seed** the store. Check the plan first; it needs no token.
   On a store that already has products (the live Zuve store does), the seed
   leaves every existing product it didn't create untouched, and keeps legal
   policies that already have text; `--overwrite-existing` lifts both guards.
   `data/` holds demo content (33 products, 11 of them tagged `sample`), not the client's 54-product
   master sheet:
   ```bash
   npm run seed -- --dry-run
   npm run seed
   ```
   This uploads the photos (and the old intro film, which no page uses now)
   to Files, creates the metafield definitions, the demo products, the 39
   collections (smart on product tags; see `data/README.md`), pages, the blog
   and its articles, the four legal policies, the menus and the redirects, and
   publishes products and collections to the Online Store. It's idempotent by handle, so it's safe to re-run;
   `--only=products,collections` runs single steps.
3. **Push the theme** as an unpublished theme (or connect GitHub, below):
   ```bash
   npm run build:css && npm run push -- --store your-store.myshopify.com
   ```
4. **Assign templates** to the pages that use their own:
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
2. **Filters.** Apps → Search & Discovery → Filters: add Shape, Length,
   Finish and style, Colour and Nails in a set (product metafields
   `custom.shape`, `custom.length`, `custom.style`, `custom.colour`,
   `custom.nails`, created by the seed), plus Availability. The collection page
   renders whatever is configured there and hides the group that matches the
   page (no Shape filter on a shape page).
3. **Homepage SEO.** Online Store → Preferences: title "Reusable Press On Nails
   in India | Zuve Beauty" and the meta description from the Homepage doc.
4. **Reviews.** Install Judge.me. It writes `reviews.rating` and
   `reviews.rating_count`, which the cards and PDP read; ratings only show from
   3 reviews (Theme settings → Reviews). Add Judge.me's app block to the
   reviews sections (product page, homepage, collection page) in the theme
   editor.
5. **WhatsApp.** Once there's a number, add it in Theme settings → Contact &
   social. Every WhatsApp button appears automatically (Z-25).
6. **Customer accounts.** The `customers/*` templates support classic
   accounts. With new customer accounts (Shopify's default) `/account` is
   hosted by Shopify and those templates are unused.
7. **Payments, COD and shipping rates.** Razorpay, COD (and its fee), the ₹1,500
   free-shipping threshold and the ₹100 flat rate are store settings
   (Settings → Payments / Shipping and delivery). Keep them equal to the theme
   settings, which only describe them. The COD fee is unconfirmed, so no copy
   states one.
8. **Email marketing.** Sign-ups are real. Set up the welcome email with the
   10% first-order code in Shopify Email or Klaviyo before promoting it.
9. **Products.** Shorten product titles to "[Name] Press On Nails", fill the
   product metafields and tags listed in `CONTRACT.md` so the 39 collections
   fill themselves, hide Ethereal Bloom, Mauve Me and Prey For Me, and publish
   the 14 unpublished sets once confirmed.
10. **Photos and videos.** Pick the real product photos, the application
   video (Homepage §12), creator reels and the founder photo in the theme
   editor; until then those spots show labelled placeholders.

## Things still waiting on the client

From the four docs: the 10% offer channel (WhatsApp, email or both), the
WhatsApp number, the COD fee, wear time, prices that differ between the master
sheet and the live site, nail counts (Leopard Chic, Red Flag Energy, Glazed
Blush, Eyes That Lie), which sets are soft gel, Eyes That Lie's shape, length
and colour, publishing the 14 unpublished sets, Bare Basics vs Bare
Necessities (where "Shop Bare Basics" links), occasion tags, at least 2 more
Everyday Essentials sets, sizes in each set, the legal company name, grievance
officer / manufacturer / country of origin (needed from 1 January 2027),
founder names and photo, order-by dates, real product photos, and the
application and creator videos. The Festive and Valentine homepage tabs have
no doc copy yet; their text comes from the collection intros.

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
