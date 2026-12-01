# data

Demo store content in Shopify's shape: products, collections, pages, the
blog, legal policies, menus and redirects, used to fill a preview store.
`npm run seed` (`scripts/seed.mjs`) creates or updates all of it through the
Admin API. Edit these files directly, then run `npm run verify` and
`npm run seed -- --dry-run`. `CONTRACT.md` describes every field the theme
reads.

The 33 products are demo data: the client's 54-product master sheet isn't in
the repo. Eleven of them are sample Bare Basics sets named in the docs (₹450,
24 nails, medium oval, no photos yet), tagged `sample` so they're easy to find
and delete once the real catalogue is in. Where the November 2026 docs (`Updation/`) state a product's
category, shape, length, nail count or card line, the data uses it; the rest
keeps earlier values. Bare Necessities membership of Cloud French, Peach
French and French Kissed is inferred from the Product Page doc's "You may also
like" list. On a live store the seed never overwrites products it didn't
create (see the root README).

| File | Becomes |
|---|---|
| `products.json` | Products: one ₹ variant (untracked, `CONTINUE`, optional compare-at price), status, tags, `custom.*` metafields, gallery images, SEO title/description |
| `collections.json` | The 39 collections of the Collection Page doc: smart on one product tag (`ruleSet`), except `bestsellers` (manual, `products` in order); title = the H1, description = the intro, `custom.*` metafields, sort order, image |
| `pages.json` | Pages, their `custom.*` metafields and the template suffix assigned in the second pass |
| `articles.json` | Blog `news` ("Journal") articles; body = intro `<p>` + sections, table in `custom.table` |
| `policies.json` | Shopify's four legal policies (literal figures, rendered by Shopify at `/policies/*`) |
| `menus.json` | `main-menu` (Shop mega menu with 7 groups, Nail School dropdown), the footer menus (`footer-shop`, `footer-nail-school`, `footer-help`, `footer-company`, `footer-legal`) and `mobile-help` |
| `redirects.json` | Global Layout §12 redirects (red-affair, the Prey For Me copy), `/pages/size-guide`, and the removed wishlist, bundle and gift-card URLs |
| `files.json` | Every image the data above uses (from `assets/`), uploaded to Shopify Files |
| `.uploads.json` | Written by the seed's `files` step: cache of uploaded file IDs and CDN URLs for one store. Store-specific and git-ignored: delete it when seeding a different store |

All collections share `templates/collection.json`; their own content (intro,
how to wear, explore tiles, FAQs, pairs) comes from collection metafields, and
a section with no content doesn't render.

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

Every collection except `bestsellers` is smart on a single product tag
(`category:dark-feminine`, `shape:almond`, `colour:red`, `occasion:party`,
`soft-gel`, `new-in`…), so tagging a product in the admin puts it on the right
pages. `all` matches product type "Press On Nails". `bestsellers` is manual in
the Homepage doc's order until there's enough sales data to sort by. With the
demo data several pages have fewer than 4 products; their menu links stay
hidden until they do (Theme settings → Navigation).

## Product creation order

Products are created oldest drop first and, within a drop, in **reverse**
catalogue order, so Shopify's "Newest" sort (`CREATED_DESC`) lists the latest
drop first. Only first-time creation order matters; later updates can run in
any order.

## Seeding

See **Going live** in the root `README.md`. Every step is idempotent (looked
up by handle), so a failed run can be resumed with `--only=<step>,…`.
