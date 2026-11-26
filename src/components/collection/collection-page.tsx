import { Suspense } from "react"

import { CollectionBlocks } from "@/components/collection/collection-blocks"
import { CollectionGrid, StaticGrid } from "@/components/collection/collection-grid"
import { JsonLd } from "@/components/page/json-ld"
import { PageHero } from "@/components/page/page-hero"
import { SignupPrompt } from "@/components/page/prompts"
import { ProductRail } from "@/components/product/product-rail"
import { bestsellers, products, type Product } from "@/config/products"
import { siteConfig } from "@/config/site"
import type { CollectionDef } from "@/content/types"

/** Catalogue order with bestsellers first: the "Featured" sort. */
function featured(list: Product[]) {
  const top = bestsellers(products.length).map((p) => p.slug)
  const rank = (p: Product) => (top.includes(p.slug) ? top.indexOf(p.slug) : top.length + products.indexOf(p))
  return [...list].sort((a, b) => rank(a) - rank(b))
}

/**
 * Collection template (sitemap pages 2–8, 10, 11, 13, 17, 47–75): header,
 * filter & sort bar, grid, pagination, then the page's own blocks.
 */
export function CollectionPage({ def }: { def: CollectionDef }) {
  const items = featured(products.filter(def.match))
  const parent = def.parent ?? { label: "Shop All", href: "/collections/all" }
  const crumbs = def.handle === "all" ? [{ label: "Shop All", href: "/collections/all" }] : [parent, { label: def.title, href: `/collections/${def.handle}` }]

  return (
    <>
      <PageHero crumbs={crumbs} top={def.top} bottom={def.bottom} intro={def.intro} image={def.image} compactOnMobile />

      {items.length > 0 && (
        <JsonLd
          data={{
            "@context": "https://schema.org",
            "@type": "ItemList",
            name: def.title,
            itemListElement: items.map((p, i) => ({
              "@type": "ListItem",
              position: i + 1,
              url: new URL(`/products/${p.slug}`, siteConfig.url).toString(),
              name: p.name,
            })),
          }}
        />
      )}

      <section className="px-gutter py-8 md:py-10">
        {items.length ? (
          <Suspense fallback={<StaticGrid products={items} />}>
            <CollectionGrid products={items} defaultSort={def.sort} />
          </Suspense>
        ) : (
          <div className="rounded-lg bg-cloud-soft p-6 md:p-10">
            <h2 className="text-h2 font-semibold">{def.empty?.title ?? "Nothing here yet"}</h2>
            <p className="mt-3 max-w-[40rem]">{def.empty?.text ?? "New sets land here soon."}</p>
          </div>
        )}
      </section>

      {!items.length && !def.blocks.some((b) => b.type === "signup") && (
        <SignupPrompt title="Hear when it lands" text="Join our list and we’ll tell you as soon as new sets arrive." />
      )}

      <CollectionBlocks blocks={def.blocks} />

      {!items.length && <ProductRail top="Bestsellers" bottom="start here" products={bestsellers()} link={{ label: "Shop all bestsellers", href: "/collections/bestsellers" }} />}
    </>
  )
}
