# Zuve Shopify port: build contract

The fixed interface between the theme (`theme/`) and the data the seed script
creates (`scripts/`). Section names, setting IDs and metafield keys below are
load-bearing: the export script generates JSON templates and metafields that
use them. Change one only by changing every side.

## Conventions

- **Markup**: copy the React component's Tailwind classes verbatim into Liquid.
  `npm run build:css` (in `shopify/`) compiles `src/theme.css` →
  `theme/assets/theme.css`, scanning `theme/**/*.liquid` and `theme/assets/*.js`.
  Classes must appear literally in a file (no string-built class names).
- **Area CSS** (non-utility CSS) goes only in your area's file under
  `src/components/` (home, product, collection, pages, tools, cart, layout).
- **next/image `fill`** → `{% render 'media-image', image: <img or blank>, asset: 'file.jpg', sizes: '…', class: 'absolute inset-0 size-full object-cover' %}`.
  Every editable image is an `image_picker` setting **plus** an `image_asset`
  text setting (theme asset filename) used as the fallback, so the theme renders
  before any files are uploaded. Photos in `theme/assets/` keep the Next.js names
  (`red-satin.jpg`, `flatlay.jpg`, …).
- **Motion** → `data-reveal` (+ `style="--reveal-y: 30px; --reveal-delay: .1s"`,
  `data-reveal="load"` for on-mount), `data-parallax="140"` (desktop only),
  `data-drift` (sideways strip), `class="drawn-curve"` on the SVG,
  `{% render 'giant-word', text:, trigger:, delay:, estimate: %}`. Defaults match
  Motion's Reveal (y 60px, 0.9s, soft ease-out). Never animate in JS what CSS can do.
- **lucide-react** → `{% render 'icon', name: 'arrow-right', class: 'size-4', stroke: 1.5 %}`
  (names in `snippets/icon.liquid`; brand icons `hand-sparkles`, `hand-press`,
  `circle-check-solid`, `ruler-solid`). `render` parameters can't take filters:
  `assign` first.
- **Figures** never hard-coded: write tokens and output through
  `{% render 'policy-text', text: … %}` (token list in that snippet; values in
  Theme settings → Policies & claims). Inside Liquid logic use `settings.*` directly.
- **Every merchant-facing string is a setting or block setting** with the Next.js
  copy as its default. Repeated items are **blocks** with `{{ block.shopify_attributes }}`.
  Every section gets a `presets` entry unless it's template-only (`main-*`).
- **JS**: shared behaviour lives in `assets/theme.js` (read its header for the
  `window.Zuve` API: cart, wishlist, recent, fetchCards, reveal, formatMoney).
  Area JS goes in its own asset, loaded by the section that needs it with
  `<script src="{{ 'x.js' | asset_url }}" defer="defer"></script>`, written as
  custom elements. Call `Zuve.reveal(el)` after inserting HTML.
- **Do not edit** shared files (`layout/`, `config/`, `assets/theme.js`,
  `src/theme.css`, the snippets listed below, header/footer sections). If you
  need a change there, put it in your final report.
- Check with `sh scripts/check.sh <your-path-filter>` (Theme Check) and
  `npm run build:css`. Zero errors before you finish.
- Responsive and a11y rules from the repo's CLAUDE.md still apply (48px touch
  targets, `touch:` variant, one H1 per page, desktop ≥1024px unchanged).
- Never invent reviews, ratings, review counts, press, or scarcity. Ratings
  render only from `reviews.rating` with `reviews.rating_count >= settings.rating_min_reviews`.
  Selling prices only. Rails and cross-sells skip sold-out products.

## Shared snippets (foundation; use, don't edit)

`icon`, `media-image`, `policy-text`, `section-title` (top, bottom, tag, size,
align, class), `product-name`, `product-card` (product, layout 'rail'|'grid'),
`product-rail` (top, bottom, products, limit, exclude, link_label, link_url, class),
`carousel` (title, items, label, footer, class, track_class — captured HTML),
`arrow-button` (direction, label, class, attr), `arrow-circle`, `faq-item`,
`faq-list` (items | blocks, group, class), `trust-items` (variant 'bar'|'strip'),
`payment-marks`, `newsletter-form` (tone, class, form_id), `logo`, `giant-word`,
`breadcrumbs` (crumbs: `'Label::/url||Label 2::/url'`, Home is prepended),
`page-hero` (crumbs, top, bottom, intro, image, image_asset, compact_on_mobile, extra),
`whatsapp-url` (capture it; blank when no number is set), `meta-tags`.

Shared sections: `header`, `footer`, `mobile-bottom-bar`, `product-rail`
(top, bottom, collection, products, limit, link_label, link_url,
padding 'default'|'no-top'|'tight', background 'white'|'cloud-soft',
show_when 'always'|'collection_empty'), `product-card-ajax` (Section Rendering only).

## Data model (created by scripts/seed.mjs)

### Products (one per entry in `src/config/products.ts`)
- handle = slug, title = name, one variant priced in INR, inventory policy CONTINUE
  until stock is wired, images = `gallery` in order (first = featured).
- `descriptionHtml` = `<p>{blurb}</p>` (literal figures; feeds Google/Meta).
- Metafields, namespace `custom`:
  `mood` ("Soft Muse" | "Dark Siren"), `shape` ("Almond"…), `length`
  ("Short" | "Medium" | "Long"), `finish` ("French", "Cat-eye French"…),
  `colour` ("Red"…), `occasions` (list.single_line_text_field, "Everyday"…),
  `nails` (number_integer), `sizes` (number_integer, optional),
  `blurb` (single_line_text_field), `added` ("2026-02").
- Mood collection handle = `product.metafields.custom.mood.value | handleize`.
- Created oldest drop first, reverse catalogue order within a drop, so
  CREATED_DESC ("Newest") reproduces the Next.js order.
- Tags: `mood:soft-muse`, `shape:almond`, `length:medium`, `finish:french`
  (plus finish-family tags: "Cat-eye French" → `finish:french` and `finish:cat-eye`),
  `colour:red`, `occasion:everyday`, `nails:15`, `drop:2026-02`, `new-in` (latest
  drop), `bestseller`. Smart collections are built on these.
- Reviews (Judge.me writes them): `reviews.rating`, `reviews.rating_count`.

### Collections (one per entry in `src/content/collections.ts`, plus `shop-by-colour`)
- handle, title = def.title, `descriptionHtml` = `<p>{intro}</p>` with tokens,
  SEO description literal, image uploaded from `def.image`.
- Smart (tag/price rules) when the rule reproduces `def.match` exactly, else
  manual. `bestsellers` is manual in curated order. Sort: featured → BEST_SELLING,
  newest → CREATED_DESC, price-asc → PRICE_ASC.
- Metafields `custom.*`: `heading_top`, `heading_bottom`, `parent_label`,
  `parent_url` (breadcrumb parent; omitted for Shop All), `empty_title`,
  `empty_text`, `image_asset` (theme asset fallback for the hero).
- noindex → `seo.hidden = 1` (Shopify's native noindex + sitemap removal).
- `templateSuffix` = handle when the def has blocks (template
  `collection.<handle>.json`, generated), `colour-hub` for `shop-by-colour`.

### Collection / page building-block sections (owner: collections worker)
Any template may use these. Setting IDs are fixed:
| type | settings | blocks |
|---|---|---|
| `main-collection` | `show_filters` (checkbox), `products_per_page` (range) | — |
| `note-block` | `top`, `bottom`, `text` (textarea), `points` (textarea, one per line) | — |
| `photo-band` | `line_1`, `line_2`, `text`, `image`, `image_asset`, `link_label`, `link_url` | — |
| `tips-block` | `top`, `bottom` | `tip`: `title`, `text` |
| `cutoff-banner` | `event`, `text` | — |
| `group-prompt` | `title`, `text` | — |
| `signup-prompt` | `title`, `text`, `show_when` ('always'|'collection_empty') | — |
| `find-my-set-prompt` | (optional copy settings with defaults) | — |
| `bundle-prompt` | (optional copy settings with defaults) | — |
| `seo-copy` | `heading`, `text` (richtext) | — |
| `colour-hub` | `top`, `bottom`, `intro`, `image_asset` | `colour`: `label`, `swatch` (color), `collection` |

### Pages
| handles | templateSuffix | content |
|---|---|---|
| about-us, nail-school, occasions, gifting, reviews, shop-the-feed, find-my-set, build-your-bundle, faq, contact, track-order, wishlist | same as handle | sections in `page.<handle>.json` (static-pages worker) |
| guides: how-to-apply-press-on-nails, how-to-reuse-press-on-nails, nail-size-guide, press-on-nails-vs-nail-extensions | `guide` | metafields + body |
| cities: press-on-nails-{bangalore,mumbai,delhi,hyderabad,kochi} | `city` | metafields |
| press-on-nails-india | `landing` | metafields |
| custom-sets, wholesale, nail-club, stockists, collabs, gift-wrap, gift-card | `reserved` | metafields |

Page metafields, namespace `custom` (json values may contain policy tokens):
- all: `heading_top`, `heading_bottom`, `intro`, `image_asset`, `description`
  (one-line card copy for "Keep learning"),
  `parent_label`, `parent_url`, `faqs` (json `[{q,a}]`)
- guide: body = sections as HTML (`<h2>`, `<p>`, `<ul>`, tokens), `steps`
  (json `[{title,text}]`), `table` (json `{caption,columns,rows,note}`),
  `product_handles` (json `["slug"]`), `related_handles` (json `["page-handle"]`)
- city: `city`, `metro` (boolean)
- landing: `what_are`, `why_soft_gel` (json `{heading,paragraphs,list}`), `table`
- reserved: `points` (json `["…"]`), `enquiry` (email subject; blank = sign-up only),
  `signup_title`, `signup_text`
- noindex pages: `seo.hidden = 1`

### Blog `news` ("Journal") and articles (`src/content/journal.ts`)
- article handle = slug, published_at = date, `summary_html` = description,
  image uploaded, tags = [category]. Body = `<p>{intro}</p>` **first** (the
  theme lifts it under the H1), then the sections as HTML (tokens). Blog title
  is exactly "Journal" (the breadcrumb shows it).
- Metafields `custom.*`: `read_minutes` (number_integer), `category`,
  `product_handles` (json), `faqs` (json `[{q,a}]`), `related_handles` (json,
  article handles in the same blog), `table` (json `{caption,columns,rows,note}`;
  kept out of the body so it gets the phone card layout), `image_asset`.
- SEO title/description go in `global.title_tag` / `global.description_tag`
  (pages too).

### Legal policies
Shipping, refund, privacy and terms are Shopify's own `/policies/*` pages,
written by the seed (`shopPolicyUpdate`) with literal figures. Styled by
`.shopify-policy__*` rules in `src/theme.css`.

### Menus
`main-menu` (3 levels: item → column group → links, from `mainNav`),
`footer-shop`, `footer-nail-school`, `footer-help`, `footer-legal`.

### Redirects
`/products/gift-card` → `/pages/gift-card`.

## File ownership
| area | owns |
|---|---|
| foundation | layout, config, locales, theme.js, src/theme.css, shared snippets, header/footer/bottom bar, product-rail, product-card-ajax |
| home | `templates/index.json`, home sections, `split-rail` snippet, `assets/home.js`, `src/components/home.css` |
| product | `templates/product.json`, `main-product` + product sections, `assets/product.js`, `src/components/product.css` |
| collections | `templates/collection.json`, `collection.colour-hub.json`, `list-collections.json`, `search.json`, `main-collection`, block sections above, `main-search`, `assets/collection.js`, `src/components/collection.css` |
| content pages | `page.guide/city/landing.json`, `blog.json`, `article.json`, their sections, `article-card` snippet, `faq-section`, `steps`, `data-table` sections/snippets, `src/components/tools.css` |
| static pages | `page.<handle>.json` for the 12 hand-built pages + `page.reserved.json` + `page.json`, their sections, `help-options` and `business-details` snippets, tool JS (`find-my-set.js`, `bundle-builder.js`, `track-order.js`, `wishlist.js`), `src/components/pages.css` |
| system | `cart.json`, `main-cart`, `404.json`, `password.json` + `layout/password.liquid`, `gift_card.liquid`, `customers/*`, `assets/cart.js`, `src/components/cart.css` |
| data | `scripts/export-content.ts`, `scripts/seed.mjs`, `data/`, generated `templates/collection.<handle>.json` |
