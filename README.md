# Zuve Beauty

Website for Zuve Beauty Private Limited ([zuvebeauty.com](https://zuvebeauty.com)): reusable soft-gel press-on nails. "Soft today. Bold tomorrow."

## Stack

- **Next.js 16**: App Router, Cache Components and Partial Prefetching, Turbopack
- **React 19** with **TypeScript**
- **Tailwind CSS v4** and **shadcn/ui** (Radix primitives, Nova preset, Lucide icons)
- **Motion** for animation

## Getting started

```bash
cp .env.example .env.local   # then fill in values
npm install
npm run dev                  # http://localhost:3000
```

| Script | What it does |
| --- | --- |
| `npm run dev` | Development server |
| `npm run build` | Production build |
| `npm run start` | Serve the production build |
| `npm run lint` | ESLint |
| `npm run typecheck` | Generate route types and run `tsc` |

## Structure

```
src/
  app/                  Home, /products/[slug], placeholder routes for the rest of the sitemap, sitemap.ts, robots.ts, not-found.tsx
  components/home/      Home page sections (sitemap 1.2–1.16)
  components/product/   Product page sections (14.2–14.16), product card, rails
  components/layout/    Header, announcement bar, mega-menu, mobile menu and bottom bar, footer
  components/motion/    Reveal, Parallax, GiantWord and the Motion provider
  components/trust.tsx  Trust bar, PDP trust strip and payment marks, from one set of facts
  components/ui/        shadcn/ui and registry components (accordion, button, skiper-ui, animated-rays)
  config/policies.ts    Single source of truth for shipping, COD, replacement, claims and offers
  config/site.ts        Contact details, navigation, mega-menu and footer columns
  config/products.ts    Product catalogue, moods, bestsellers and New In
  config/pages.ts       Page inventory, which drives page titles, noindex rules and sitemap.xml
  content/home.ts       Home page copy, one export per section
public/
  images/photos/        Photography from Website Assets, renamed and compressed
  images/brand/         White and black ZUVĒ logos
  video/                Hero intro film and its poster frame
```

## Planning docs

- `05_Zuve_Sitemap_v2.csv` is the build reference: every page and every section, in order.
- `05_Zuve_Sitemap_Strategy.docx` explains the URLs, navigation and CTA hierarchy.
- The other `.docx` files are the research behind it: CRO/UX audit, business goals, ICP and personas, and competitors.

## Status

- **Built:** the home page (sitemap page 1, all 17 sections) and the product page template (page 14, all 17 sections), plus the global header and footer, following the layout and motion of the [Organic Care](https://organiccare.framer.website/) Framer template with Zuve's copy, photos and monochrome palette. All 14 in-stock sets used on the site have product pages.
- **Placeholders:** every other sitemap page linked from the built pages.
- **To confirm with the client** (marked `[CONFIRM]` in the code): COD fee vs "paid in full", wear time and reuse count, the 10% first-order and bundle offers, bestseller order, per-product photography, finishes and collections, founder names and photos, the WhatsApp number, and a real application video for "How it works".
- **Not connected yet:** Shopify cart and checkout (the bag is stored in the browser), Shiprocket delivery dates (estimated from the stated shipping times), reviews (Judge.me), and the email/WhatsApp sign-up.

## Licensing notes

The Skiper UI component in `src/components/ui/skiper-ui/` is the free version, which requires you to credit Skiper UI.
