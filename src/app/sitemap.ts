import type { MetadataRoute } from "next"

import { reservedPages } from "@/components/static/reserved-page"
import { getPage, pages, type PagePath } from "@/config/pages"
import { products } from "@/config/products"
import { siteConfig } from "@/config/site"
import { cityPages } from "@/content/cities"
import { collections } from "@/content/collections"
import { guides } from "@/content/guides"
import { articles } from "@/content/journal"
import { pressOnNailsIndia } from "@/content/landing"
import { policyDocs } from "@/content/policies-content"

/** Every indexable page; noindex utility and placeholder pages are left out. */
export default function sitemap(): MetadataRoute.Sitemap {
  const paths = [
    ...(Object.keys(pages) as PagePath[]).filter((path) => !getPage(path).noindex),
    ...collections.filter((c) => !c.noindex).map((c) => `/collections/${c.handle}`),
    "/collections/shop-by-colour",
    ...products.map(({ slug }) => `/products/${slug}`),
    ...guides.map((g) => `/pages/${g.handle}`),
    ...cityPages.map((c) => `/pages/${c.handle}`),
    `/pages/${pressOnNailsIndia.handle}`,
    ...reservedPages.filter((r) => !r.noindex).map((r) => `/pages/${r.handle}`),
    "/blogs/news",
    ...articles.map((a) => `/blogs/news/${a.slug}`),
    ...policyDocs.map((p) => `/policies/${p.handle}`),
  ]

  return paths.map((path) => ({ url: new URL(path, siteConfig.url).toString() }))
}
