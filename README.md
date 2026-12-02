# Zuve Beauty: Shopify theme

A native Shopify Online Store 2.0 theme for Zuve Beauty (press on nails),
plus the tooling that builds its CSS and seeds a store with its content.
The theme folders sit at the repo root, so the repo can be connected
directly with Shopify's GitHub integration.

The design is `Zuve Beauty — Final Homepage Design.pdf` in the repo root
(home pages 1–7, collection 8–12, product 13–15). It is the newest source and
overrides the four client documents in `Updation/` (Global Layout, Homepage,
Collection Page, Product Page), which still hold the longer copy, the
collection list and the client's open questions.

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
| Navigation | Menus: `main-menu` (Home · Shop ▾ mega menu · Shop by Colour ▾ · Shop by Occasion ▾ · About Us), `footer-shop`, `footer-nail-school`, `footer-help`, `footer-company`, `footer-legal`, `mobile-help`. Collection links hide while the collection is empty (Theme settings → Navigation → minimum products, now 1; the client doc asks for 4 once the full catalogue is in) |
| Bag and checkout | Shopify's cart (AJAX Cart API) and checkout |
| 10% sign-up | Shopify customer form: sign-ups land in Customers, tagged `newsletter`. A WhatsApp option appears once a number is set |
| Contact form | Shopify contact form: messages go to the store email |
| Styling | Brand tokens (Ink, Cream, Wine, Blush, Deep wine) and Tailwind v4 compiled to one CSS file; headings pair bold uppercase Inter Tight with Instrument Serif italic; motion is CSS + IntersectionObserver; icons are `snippets/icon.liquid` |
| Saved sets | A heart on every product card, kept in the shopper's browser; `/pages/wishlist` lists them |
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

Every item from the four documents' confirm lists, in one place.

| # | Item | Where it shows |
|---|---|---|
| 1 | The 10% offer channel: WhatsApp, email or both | Announcement bar, homepage sign-up, footer |
| 2 | WhatsApp number (is it +91 99953 62285?) | Footer, size help, contact, every WhatsApp button |
| 3 | Cash on delivery fee (the site now states ₹100) | Trust bars, product page, shipping policy |
| 4 | Wear time with the adhesive tabs, and the tested reuse count | Homepage FAQ, comparison table, product specifications |
| 5 | Prices: 13 products differ between the master sheet and the live site; 6 nail-art sets have sale and original prices swapped | Every price and the "Save X%" marks |
| 6 | Nail counts for Leopard Chic, Red Flag Energy, Glazed Blush and Eyes That Lie | Product cards, specifications, filters |
| 7 | Which sets are soft gel (live titles say all; the master sheet says 9) | The Soft Gel collection, product specifications |
| 8 | Eyes That Lie: no shape, length or colour in the master sheet | It can't appear on any shape, length or colour page |
| 9 | Publish the 14 unpublished sets | Short, Long, Coffin and Green stay hidden until then |
| 10 | Bare Basics (17 sets at ₹450) vs Bare Necessities: where "Shop Bare Basics" and "Shop sets from ₹450" link | Homepage sections 9 and 11 |
| 11 | Occasion tags for every product | 7 of the 8 occasion pages |
| 12 | At least 2 more Everyday Essentials sets | The page needs 4 to appear in menus |
| 13 | Which sizes are in each set (12, 15 and 24 nail sets), with widths in mm | Product "Sizes in the set" row and the size chart |
| 14 | Legal company name (Terms say "ZUVĒ BEAUTY", elsewhere "Zuve Beauty Private Limited") | Footer, policies |
| 15 | Grievance officer, manufacturer and country of origin | Required on the site from 1 January 2027 |
| 16 | Founder names and a real photo | Homepage founder section |
| 17 | Order-by dates for the current season | Homepage occasions, occasion collection pages |
| 18 | Real product photos (4 per set) and the application and creator videos | Galleries, homepage, reviews |
| 19 | One short line for Everyday Essentials | Product page "Explore other collections" |
| 20 | "54 designs": all 54 need to be live at launch | Homepage hero, comparison, Zuve Beauty in brief |

Two more that came out of the build: the Festive and Valentine homepage tabs
have no copy in the documents, so their text comes from the collection intros;
and nine sets the documents name (Roses No Rules, Scarlet Glow, Siren Wine,
Sahara Chic, Ocean Luxe, Sugar Bow, Polka Doll, Petal Haze, Purple Hush) are
in the repo as `sample` products built only from the facts the documents
state, pending the master sheet.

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
