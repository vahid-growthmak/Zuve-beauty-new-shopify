import Image from "next/image"
import Link from "next/link"

import { Reveal } from "@/components/motion/reveal"
import { Breadcrumbs } from "@/components/page/breadcrumbs"
import { PhotoBand } from "@/components/page/photo-band"
import { SiteHeader } from "@/components/layout/site-header"
import { QuickAdd } from "@/components/product/quick-add"
import { formatPrice, latestDrop, products } from "@/config/products"
import { siteConfig } from "@/config/site"
import { collections } from "@/content/collections"

/**
 * Shop the Feed (sitemap page 16), the Instagram bio-link destination (Z-24).
 * [CONFIRM] Map each tile to the real post or reel once the feed is picked;
 * until then each tile is a set's own photo, newest first.
 */
export function ShopTheFeed() {
  const feed = [...products].sort((a, b) => b.added.localeCompare(a.added))
  const drop = collections.find((c) => c.handle.startsWith("drop-"))

  return (
    <>
      <SiteHeader />
      {/* 16.2 Header that mirrors an Instagram profile */}
      <section className="px-gutter pt-8 pb-10 md:pt-12 md:pb-14 lg:pt-16">
        <Breadcrumbs items={[{ label: "Shop the feed", href: "/pages/shop-the-feed" }]} />
        <Reveal y={30} className="mt-6 flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <div className="flex items-center gap-5">
            <span className="relative size-20 shrink-0 overflow-hidden rounded-full border border-black md:size-24">
              <Image src="/images/photos/floating-nails-logo.jpg" alt="" fill sizes="96px" className="object-cover" />
            </span>
            <h1>
              <span className="text-h1 block max-md:text-[2.125rem] md:max-lg:text-5xl">{siteConfig.instagram.handle}</span>
              <span className="text-serif-lg block">shop the feed</span>
            </h1>
          </div>
          <p className="max-w-[30rem]">Saw a set on Instagram? Tap any photo to shop it, or add it straight to your bag.</p>
        </Reveal>
      </section>

      {/* 16.3 Shoppable grid */}
      <section className="px-gutter pb-16 md:pb-20 lg:pb-[100px]">
        <ul className="grid grid-cols-2 gap-1 sm:grid-cols-3 md:gap-2">
          {feed.map((product) => (
            <li key={product.slug} className="group relative aspect-[4/5] overflow-hidden rounded-md">
              <Link href={`/products/${product.slug}`} className="absolute inset-0">
                <Image
                  src={product.image}
                  alt={`${product.name} press-on nails`}
                  fill
                  sizes="(min-width: 640px) 33vw, 50vw"
                  className="object-cover transition-transform duration-700 group-hover:scale-105"
                />
                <span className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-2 bg-linear-to-t from-black/60 to-transparent p-3 pr-14 text-white md:p-4 md:pr-16">
                  <span className="min-w-0">
                    <span className="block truncate text-sm font-medium md:text-base">{product.name}</span>
                    <span className="block text-sm whitespace-nowrap tabular-nums">{formatPrice(product.price)}</span>
                  </span>
                </span>
                {product.added === latestDrop && (
                  <span className="absolute top-2 left-2 rounded-full bg-white px-2.5 py-0.5 text-sm font-medium text-black">New</span>
                )}
              </Link>
              <QuickAdd slug={product.slug} name={product.name} className="absolute right-1 bottom-1 md:right-2 md:bottom-2" />
            </li>
          ))}
        </ul>
      </section>

      {/* 16.4 Current drop band */}
      {drop && (
        <PhotoBand
          lines={[drop.title.replace(/^The /, ""), "is here"]}
          text={drop.intro}
          image={drop.image}
          link={{ label: "Shop the drop", href: `/collections/${drop.handle}` }}
        />
      )}
    </>
  )
}
