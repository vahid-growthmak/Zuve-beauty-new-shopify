import { ArrowRight, Star } from "lucide-react"
import Link from "next/link"

import { AddToBag } from "@/components/product/add-to-bag"
import { BundleUpsell } from "@/components/product/bundle-upsell"
import { PincodeCheck } from "@/components/product/pincode-check"
import { ProductName } from "@/components/product/product-name"
import { SizeFit } from "@/components/product/size-fit"
import { WishlistButton } from "@/components/product/wishlist-button"
import { TrustStrip } from "@/components/trust"
import { formatPrice, policy } from "@/config/policies"
import { attributeChips, moods, products, visibleRating, type Product } from "@/config/products"

/**
 * Buy box (sitemap 14.4–14.8). Name, rating, price, chips and Add to Cart sit
 * in the first mobile screen (Report 1 Z-09); trust strip, delivery estimate,
 * bundle upsell and size help follow. No T&C checkbox, no fake scarcity.
 */
export function BuyBox({ product }: { product: Product }) {
  const mood = moods[product.mood]
  const price = formatPrice(product.price)
  const rating = visibleRating(product)
  // In-stock sets only (Z-18): same mood first.
  const bundleCandidates = [
    ...products.filter((p) => p.slug !== product.slug && p.mood === product.mood),
    ...products.filter((p) => p.mood !== product.mood),
  ].slice(0, 3)

  return (
    <div>
      {/* Phones already show the collection in the breadcrumb, so the pill is hidden to keep Add to Cart above the fold. */}
      <Link
        href={mood.href}
        className="mb-4 inline-flex items-center rounded-full bg-cloud px-4 py-1.5 text-sm transition-colors hover:bg-black hover:text-white max-md:hidden touch:min-h-12"
      >
        {mood.name}
      </Link>
      <ProductName name={product.name} as="h1" />

      {rating && (
        <a href="#reviews" className="mt-3 inline-flex items-center gap-1.5 text-sm">
          <Star className="size-4 fill-current" aria-hidden />
          {rating.average.toFixed(1)} · {rating.count} reviews
        </a>
      )}

      <div className="mt-3 flex items-baseline gap-3 shorter:mt-2 md:mt-4">
        <p className="text-[2rem] leading-none tabular-nums md:text-[2.5rem]">{price}</p>
        <p className="text-sm text-mist">Free shipping from {formatPrice(policy.freeShippingFrom)}</p>
      </div>

      {/* Short phones: one swipeable row of chips instead of two wrapped rows. */}
      <ul
        aria-label="Set details"
        className="mt-3 flex flex-wrap gap-1.5 shorter:mt-2 short:-mr-[var(--gutter)] short:flex-nowrap short:overflow-x-auto short:pr-[var(--gutter)] short:[scrollbar-width:none] md:mt-4 md:gap-2"
      >
        {attributeChips(product).map((chip) => (
          <li key={chip} className="shrink-0 rounded-full bg-cloud px-3.5 py-1.5 text-sm whitespace-nowrap">
            {chip}
          </li>
        ))}
      </ul>

      <div className="mt-4 shorter:mt-3 md:mt-5">
        <AddToBag id="buy-box-cta" slug={product.slug} name={product.name} price={price} />
      </div>
      <div className="mt-1 flex items-center justify-between gap-3 lg:mt-3">
        <Link href="/pages/nail-size-guide" className="group inline-flex min-w-0 items-center gap-2 text-sm touch:min-h-12">
          Not sure of your size? <span className="border-b border-black">Size &amp; Fit Guide</span>
          <ArrowRight className="size-3.5 shrink-0 transition-transform group-hover:translate-x-0.5" aria-hidden />
        </Link>
        <WishlistButton slug={product.slug} name={product.name} className="-mr-3" />
      </div>

      <p className="text-lead mt-8 max-w-[30rem]">{product.blurb}</p>

      <TrustStrip className="mt-8" />
      <PincodeCheck className="mt-8" />
      <BundleUpsell
        className="mt-8"
        current={{ slug: product.slug, name: product.name, price: product.price }}
        candidates={bundleCandidates.map(({ slug, name, price: p, image }) => ({ slug, name, price: p, image }))}
      />
      <SizeFit product={product} className="mt-8" />
    </div>
  )
}
