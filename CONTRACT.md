# Zuve theme: build contract

The fixed interface between the theme (the Shopify folders at the repo root)
and the data the seed script creates (`data/` → `scripts/seed.mjs`). Section
names, setting IDs and metafield keys below are load-bearing: the JSON
templates, `data/*.json` and the seed all use them. Change one only by
changing every side.

## Conventions

- **Design**: `Zuve Beauty — Final Homepage Design.pdf` in the repo root (home
  1–7, collection 8–12, product 13–15); section comments cite its pages
  ("PDF page 4"). It overrides the four documents in `Updation/`, which still
  hold the longer copy and the client's open questions.
- **Markup**: Tailwind utility classes written directly in Liquid.
  `npm run build:css` compiles `src/theme.css` → `assets/theme.css`, scanning
  `layout/`, `sections/`, `snippets/`, `blocks/`, `templates/` and `assets/*.js`.
  Classes must appear literally in a file (no string-built class names).
- **Brand utilities** (`src/theme.css`): colours `ink`, `cream`, `wine`, `blush`,
  `deep-wine`, `mist`, `line`, `line-strong`, `success`. Headings pair a bold
  uppercase grotesque phrase with an Instrument Serif italic phrase inside it
  ("SHOP *press-on nails*"): `text-hero`, `text-h1`, `text-h2`, `text-h3`,
  `heading-accent` (the italic half), `text-serif-xl` / `text-serif-lg` (serif
  italic alone), `text-numeral` (01, 02 … in wine), `text-lead`, `eyebrow`.
  Buttons `btn` + `btn-primary` | `btn-secondary` | `btn-light` |
  `btn-outline-light`, `btn-sm`; chips/tabs `chip` (selected by aria-selected /
  aria-pressed / aria-current). Sections alternate cream → blush → dark bands.
- **Area CSS** (non-utility CSS) goes only in its area's file under
  `src/components/` (home, product, collection, pages, tools, cart, layout).
- **Images** → `{% render 'media-image', image: <img or blank>, asset: 'file.jpg', sizes: '…', class: 'absolute inset-0 size-full object-cover' %}`.
  Every editable image is an `image_picker` setting **plus** an `image_asset`
  text setting (theme asset filename) used as the fallback, so the theme renders
  before any files are uploaded. Product photos are 4:5.
- **Motion** → `data-reveal` (+ `style="--reveal-y: 30px; --reveal-delay: .1s"`,
  `data-reveal="load"` for on-mount), `data-parallax="140"` (desktop only),
  `data-drift`, `{% render 'giant-word', … %}`. Never animate in JS what CSS can do.
- **Icons** → `{% render 'icon', name: 'arrow-right', class: 'size-4', stroke: 1.5 %}`
  (names in `scripts/build-icons.mjs`; brand icons `hand-sparkles`, `hand-press`,
  `circle-check-solid`, `ruler-solid`). `render` parameters can't take filters:
  `assign` first.
- **Figures** never hard-coded: write tokens and output through
  `{% render 'policy-text', text: … %}` (token list in that snippet; values in
  Theme settings → Policies & claims). Inside Liquid logic use `settings.*` directly.
- **Copy**: the design's text as written; "press-on nails" with a hyphen, no
  long dashes, ranges "1 to 2"; `[BRACKETS]` are visible client placeholders.
- **Every merchant-facing string is a setting or block setting** with the doc
  text as its default. Repeated items are **blocks** with `{{ block.shopify_attributes }}`.
  Every section gets a `presets` entry unless it's template-only (`main-*`).
- **JS**: shared behaviour lives in `assets/theme.js` (read its header for the
  `window.Zuve` API: cart, recent, fetchCards, reveal, formatMoney) plus the
  custom elements `site-nav`, `predictive-search`, `mobile-menu`,
  `announcement-rotator`, `quick-add`, `add-items`, `signup-form`,
  `carousel-rail`. Area JS goes in its own asset, loaded by the section that
  needs it with `<script src="{{ 'x.js' | asset_url }}" defer="defer"></script>`.
- **Shared files** (`layout/`, `config/`, `assets/theme.js`, `src/theme.css`,
  the snippets below, header/footer/bottom bar): change them only for every
  page at once.
- Check with `npm run build:css && npm run verify && sh scripts/check.sh`.
- Responsive and a11y rules from CLAUDE.md apply (44px targets, 48px on
  `touch:`, one H1 per page, mobile first with `lg:` for desktop).
- Never invent reviews, ratings, review counts, press, scarcity or dates.
  Ratings render only with `reviews.rating_count >= settings.rating_min_reviews`.
  Compare-at prices show struck through with "Save X%" only when higher.
  In-stock products first, sold-out last; pairs and cross-sells in stock only.

## Shared snippets (foundation)

`icon`, `media-image`, `policy-text`, `section-title` (top, bottom, eyebrow,
tag, size 'xl'|'lg'|'md', lead, align, class, id), `product-card` (product, layout 'rail'|'grid',
show_blurb, heading_tag, priority, class; 4:5 photo, wishlist heart, chips,
blurb, price with "Save X%", Add or Notify me), `pair-card` (a, b, label, a_label,
b_label, layout 'card'|'compact', button_label, class; renders nothing unless
both are in stock and reach free shipping), `product-rail` (top, bottom,
products, limit, exclude, link_label, link_url, class), `carousel` (title,
items, label, footer, class, track_class — captured HTML), `arrow-button`,
`arrow-circle`, `faq-item` (question, answer, group, open), `faq-list` (items |
blocks, group, first_open, class), `trust-items` (variant 'bar'|'strip'|'list'),
`colour-swatch` (handle), `nail-shape` (shape), `menu-link-visible` (link),
`delivery-estimate` (heading, note, error, class), `signup-form` (form_id,
tone, field_label, placeholder, button_label, small_print, whatsapp_message, class), `newsletter-form`,
`payment-marks`, `logo`, `giant-word`, `nail-shape` (shape), `colour-swatch`
(handle), `menu-link-visible` (link; capture it, "true" when it should show),
`breadcrumbs` (crumbs: `'Label::/url||Label 2::/url'`, Home is prepended),
`page-hero`, `whatsapp-url` (capture it; blank when no number is set),
`meta-tags` (canonical).

Shared sections: `header`, `footer`, `mobile-bottom-bar`, `product-rail`
(top, bottom, collection, products, limit, link_label, link_url,
padding 'default'|'no-top'|'tight', background 'white'|'cloud-soft',
show_when 'always'|'collection_empty'), `product-card-ajax` (Section Rendering only).

## Data model (created by scripts/seed.mjs)

### Products (one per entry in `data/products.json`)
- handle = slug; title = the H1, "[Name] Press On Nails" (cards and pair cards
  drop the suffix); one variant priced in INR, `compareAtPrice` optional (shown
  struck through with "Save X%" only when higher); inventory policy CONTINUE
  until stock is wired; images in order (first = featured); status ACTIVE or
  DRAFT (not published yet / hidden). The seed adds the tag `seeded`.
- `descriptionHtml` = the Description tab (100 to 150 words, own text per
  product, "Best for" list with collection links; no wear time, reuse count,
  prices or delivery).
- Metafields, namespace `custom` (definitions in `scripts/seed.mjs`):
  `category` ("Dark Feminine" | "Soft Feminine" | "Bare Necessities" |
  "Everyday Essentials"), `shape` ("Almond" | "Oval" | "Square" | "Coffin" |
  "Squoval"), `length` ("Short" | "Medium" | "Long"), `style`
  (list: "French tip", "Cat eye", "Glossy", "Shimmer", "Matte", "Floral"),
  `colour` (family: "Red", "Burgundy and Wine", "Pink and Mauve", "Nude",
  "Brown and Mocha", "White and Pearl", "Blue", "Purple and Lilac", "Green",
  "Pastels"), `colour_name` (Specifications row, e.g. "Chocolate brown French
  tips"), `look` (line under the H1, e.g. "Brown French tip"), `material`
  ("Soft gel" only for soft gel sets), `occasions` (list: "Festive", "Bridal",
  "Wedding guest", "Party", "Office", "Everyday", "Date night", "Valentine"),
  `nails` (number_integer), `sizes` (blank until confirmed; the row hides),
  `blurb` (card line on collection pages), `faqs` (json `[{"q","a"}]`, six
  product-only questions), `added` ("2026-02").
- Collection handles from metafields: category → `handleize` (dark-feminine…);
  shape / length → `<value>-nails`; style → french-tip-nails, cat-eye-nails,
  glossy-nails, shimmer-nails, matte-nails, floral-nails; colour family →
  red-nails, burgundy-nails, pink-nails, nude-nails, brown-nails, white-nails,
  blue-nails, purple-nails, green-nails, pastel-nails.
- Tags (the smart collections use these): `category:dark-feminine`,
  `shape:almond`, `length:medium`, `style:french-tip` (one per style),
  `colour:red` (family slug), `occasion:wedding-guest` (one per occasion),
  `soft-gel`, `bestseller`, `new-in`, `nails:15`, `drop:2026-02`.
- Created oldest drop first, reverse catalogue order within a drop, so
  CREATED_DESC ("Newest") lists the latest drop first.
- Reviews (Judge.me writes them): `reviews.rating`, `reviews.rating_count`.

### Collections (one per entry in `data/collections.json`, 39)
- handle (Collection Page doc list), title = the H1 ("Dark Feminine press on
  nails"), `descriptionHtml` = the intro (mood and style only), SEO title and
  description, image.
- Smart on one product tag (`category:…`, `shape:…`, `length:…`, `style:…`,
  `colour:…`, `occasion:…`, `soft-gel`, `new-in`); `all` matches product type
  "Press On Nails"; `bestsellers` is manual in curated order. Sort
  BEST_SELLING, except `new-in` (CREATED_DESC) and `bestsellers` (MANUAL).
- Metafields `custom.*` (definitions in the seed):
  `group` (shop | category | shape | length | finish | colour | occasion: picks
  the related chips; occasion pages also get the delivery checker),
  `menu_name` (breadcrumb and `[name]` in headings), `label` (eyebrow above
  the H1), `image_asset` (fallback image), and the content keys, all json:
  `pairs` `[{"label","a":handle,"b":handle,"a_label"?,"b_label"?}]`,
  `how_to_wear` `{"text","eyebrow"?,"heading"?,"cards":[{"title","text","tags":[…],"product":handle,"button_label","collection":handle}]}`
  (3 cards at most), `explore` `[{"collection":handle,"title","text"}]`
  (4 tiles at most), `faqs` `[{"q","a"}]` (tokens allowed). A section whose
  content key is empty doesn't render (pairs fall back to automatic pairs).
- noindex → `seo.hidden = 1`.

### Collection template sections (`templates/collection.json`)
| type | settings | blocks |
|---|---|---|
| `main-collection` (§3 to §9) | `show_filters`, `products_per_page`, `shop_label`, `count_one`, `count_other`, `show_related`, `show_delivery`, `delivery_heading`, `show_trust`, `filter_label`, `close_label`, `clear_label`, `apply_label`, `remove_label`, `price_from_label`, `price_to_label`, `categories_label`, `categories_group`, `sort_label`, `load_more_label`, `previous_label`, `no_results_text`, `empty_heading`, `empty_link_label` | `size_help`: `position`, `heading`, `text`, `guide_label`, `guide_link`, `whatsapp_label`, `whatsapp_message` |
| `collection-pairs` (§10) | `eyebrow`, `heading`, `text`, `max_pairs`, `auto_label`, `button_label` | — |
| `collection-how-to-wear` (§11) | `eyebrow`, `heading`, `text`, `great_for_label` | — |
| `collection-explore` (§12) | `heading`, `link_label`, `link_url` | — |
| `collection-reviews` | — | `@app` (Judge.me) |
| `collection-faq` (§13, §14) | `eyebrow`, `heading`, `link_intro`, `link_label`, `link_url`, `faq_schema`, `guides_heading` | `guide`: `label`, `link` |

Other building-block sections any template may use: `note-block`,
`photo-band`, `tips-block`, `cutoff-banner`, `group-prompt`,
`find-my-set-prompt`, `seo-copy`.

### Pages
| handles | templateSuffix | content |
|---|---|---|
| about-us, nail-school, occasions, gifting, reviews, shop-the-feed, find-my-set, faq, contact, track-order | same as handle | sections in `page.<handle>.json` |
| menu landing pages: shop-by-shape, shop-by-length, finish-and-style, shop-by-colour (Shop by Occasion uses `occasions`) | same as handle | `page-header` + `collection-group`, whose tiles come from the matching main-menu group |
| guides: how-to-apply-press-on-nails, how-to-reuse-press-on-nails, nail-size-guide, press-on-nails-vs-nail-extensions, safety-and-materials | `guide` | metafields + body |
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

### Blog `news` ("Blog") and articles (`data/articles.json`)
- article handle = slug, published_at = date, `summary_html` = description,
  image uploaded, tags = [category]. Body = `<p>{intro}</p>` **first** (the
  theme lifts it under the H1), then the sections as HTML (tokens). The seed
  titles the blog "Blog" (the navbar item).
- Metafields `custom.*`: `read_minutes` (number_integer), `category`,
  `product_handles` (json), `faqs` (json `[{q,a}]`), `related_handles` (json,
  article handles in the same blog), `table` (json `{caption,columns,rows,note}`;
  kept out of the body so it gets the phone card layout), `image_asset`.
- SEO title/description go in `global.title_tag` / `global.description_tag`
  (pages too).

### Legal policies
Shipping, refund, privacy and terms are Shopify's own `/policies/*` pages,
written by the seed (`shopPolicyUpdate`) with literal figures, only where the
store has no policy text yet (or with `--overwrite-existing`). Styled by
`.shopify-policy__*` rules in `src/theme.css`.

### Menus
`main-menu`: Home · Shop (7 groups: Shop, Category, Shape, Length, Finish and
Style, Colour, Occasion) · Nail School (5 links) · Blog · About Us. Group
titles containing "Shape" get nail-shape icons and "Colour" gets swatches.
Footer: `footer-shop`, `footer-nail-school`, `footer-help`, `footer-company`,
`footer-legal`; drawer: `mobile-help`. Collection links hide below
`settings.menu_min_products`.

### Redirects
`data/redirects.json`: `/products/red-affair` → Red Flag Energy,
`/products/burgundy-with-benefits-copy` → Dark Feminine, `/pages/size-guide`
→ the size guide, the removed wishlist and bundle pages, and the gift card.

## File ownership
| area | owns |
|---|---|
| foundation | layout, config, locales, theme.js, src/theme.css, shared snippets, header/footer/bottom bar, product-rail, product-card-ajax |
| home | `templates/index.json`, `home-*` sections, `assets/home.js`, `src/components/home.css` |
| product | `templates/product.json`, `main-product` + `product-*` sections, `assets/product.js`, `src/components/product.css` |
| collections | `templates/collection.json`, `list-collections.json`, `search.json`, `main-collection`, `collection-*` sections, `main-search`, `assets/collection.js`, `src/components/collection.css` |
| content pages | `page.guide/city/landing.json`, `blog.json`, `article.json`, their sections, `article-card` snippet, `faq-section`, `steps`, `data-table` sections/snippets, `src/components/tools.css` |
| static pages | `page.<handle>.json` for the hand-built pages + `page.reserved.json` + `page.json`, their sections, `help-options` and `business-details` snippets, tool JS (`find-my-set.js`, `track-order.js`), `src/components/pages.css` |
| system | `cart.json`, `main-cart`, `404.json`, `password.json` + `layout/password.liquid`, `gift_card.liquid`, `customers/*`, `assets/cart.js`, `src/components/cart.css` |
| data | `scripts/seed.mjs`, `scripts/verify.mjs`, `data/`, `media/` |
