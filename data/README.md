# data

The store content the theme expects, in Shopify's shape: products,
collections, pages, the Journal, legal policies, menus and redirects.
`npm run seed` (`scripts/seed.mjs`) creates or updates all of it through the
Admin API. These files are the source of truth for that content: edit them
directly, then run `npm run verify` and `npm run seed -- --dry-run`.
`CONTRACT.md` describes every field the theme reads.

| File | Becomes |
|---|---|
| `products.json` | Products: one ₹ variant (untracked, `CONTINUE`), tags, `custom.*` metafields, gallery images, SEO title/description |
| `collections.json` | Smart collections (`ruleSet`) or manual ones (`products`), sort order, hero image, `custom.*` metafields, `seo.hidden`; includes the Shop by Colour hub |
| `pages.json` | Pages, their `custom.*` metafields and the template suffix assigned in the second pass |
| `articles.json` | Blog `news` ("Journal") articles; body = intro `<p>` + sections, table in `custom.table` |
| `policies.json` | Shopify's four legal policies (literal figures, rendered by Shopify at `/policies/*`) |
| `menus.json` | `main-menu` (3 levels) and the four footer menus |
| `redirects.json` | `/products/gift-card` → `/pages/gift-card` |
| `files.json` | Every image the data above uses (from `assets/`) plus the hero film (`media/zuve-intro.mp4`), uploaded to Shopify Files |
| `.uploads.json` | Written by the seed's `files` step: cache of uploaded file IDs and CDN URLs for one store. Store-specific and git-ignored: delete it when seeding a different store |

Collections with their own page blocks use `templates/collection.<handle>.json`
(set as `templateSuffix` here). After launch, edit those blocks in the Theme
Editor or in the template files.

## Figures and tokens

Theme-rendered text (collection intros, page metafields, page/article bodies,
template settings) uses policy tokens such as `[free_shipping_from]` or
`[processing]`, which the theme fills from **Theme settings → Policies &
claims**. Only unambiguous figures are tokenised: `₹100` is both the COD fee
and flat shipping, so it stays literal. Product descriptions, SEO fields and
the legal policies are always literal, because Shopify and sales channels read
them outside the theme. When a figure changes, update Theme settings, then
search those literal places for the old value.

## Collections: smart vs manual

Each smart collection's rule was chosen to select exactly the products listed
in its `members` (`expectedCount` of them), so some rules are
data-equivalent today rather than identical in intent: `office-nails` is
`occasion:work` (no Long set is tagged work yet) and `karwa-chauth-nails` is
red OR burgundy (every red/burgundy set is festive today). When products or
tags change, check that those rules still select the right sets. Collections
nothing matches yet use a rule on a `collection:<handle>` tag, so tagging a
product adds it. `bestsellers` is manual in the curated order;
`christmas-nails` and `summer-nails` are manual because no rule reproduces
them.

## Product creation order

Products are created oldest drop first and, within a drop, in **reverse**
catalogue order. Shopify's "Newest" sort is `CREATED_DESC`, so this makes
`new-in` and `drop-june-2026` list `mauve-me, ethereal-bloom, prey-for-me`.
Only first-time creation order matters; later updates can run in any order.

## Seeding

See **Going live** in the root `README.md`. Every step is idempotent (looked
up by handle), so a failed run can be resumed with `--only=<step>,…`.
