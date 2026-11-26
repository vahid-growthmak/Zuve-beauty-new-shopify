import { Suspense } from "react"

import { PageHero } from "@/components/page/page-hero"
import { ProductRail } from "@/components/product/product-rail"
import { BundleBuilder } from "@/components/static/bundle-builder"
import { FindMySet } from "@/components/static/find-my-set"
import { HelpOptions } from "@/components/static/help-options"
import { TrackOrderForm } from "@/components/static/track-order"
import { WishlistGrid } from "@/components/static/wishlist-grid"
import { formatPrice, offers, policy } from "@/config/policies"
import { bestsellers } from "@/config/products"

/** Find My Set (sitemap page 15). */
export function FindMySetPage() {
  return (
    <>
      <PageHero
        crumbs={[{ label: "Find My Set", href: "/pages/find-my-set" }]}
        top="Find my set"
        bottom="four questions, one match"
        intro="Not sure where to start? Tell us the occasion, your mood, and the length and shape you like. It takes under a minute."
      />
      <FindMySet />
    </>
  )
}

/** Build a Bundle (sitemap page 12). */
export function BuildYourBundlePage() {
  return (
    <>
      <PageHero
        crumbs={[{ label: "Build a bundle", href: "/pages/build-your-bundle" }]}
        top="Mix any two"
        bottom="match any mood"
        intro={`Build a bundle of ${offers.bundle}. Two sets are the easiest way to free shipping, which starts at ${formatPrice(policy.freeShippingFrom)}.`}
        image="/images/photos/red-satin.jpg"
        compactOnMobile
      />
      <BundleBuilder />
    </>
  )
}

/** Track Order (sitemap page 30). */
export function TrackOrderPage() {
  return (
    <>
      <PageHero
        crumbs={[{ label: "Track order", href: "/pages/track-order" }]}
        top="Track order"
        bottom="where’s my set?"
        intro={`Orders are processed in ${policy.processing} and delivered in ${policy.delivery}. You’ll get a tracking number by email and SMS once your set ships.`}
      />
      <section className="px-gutter py-12 md:py-16">
        <div className="max-w-[52rem]">
          <TrackOrderForm />
        </div>
      </section>
      <HelpOptions top="Order" bottom="not moving?" intro="Message us with your order number and we’ll chase it with the courier." />
    </>
  )
}

/** Wishlist (sitemap page 38). */
export function WishlistPage() {
  return (
    <>
      <PageHero crumbs={[{ label: "Wishlist", href: "/pages/wishlist" }]} top="Wishlist" bottom="saved for later" />
      <section className="px-gutter py-12 md:py-16">
        <Suspense>
          <WishlistGrid />
        </Suspense>
      </section>
      <ProductRail top="Bestsellers" bottom="start here" products={bestsellers()} link={{ label: "Shop all bestsellers", href: "/collections/bestsellers" }} className="bg-cloud-soft" />
    </>
  )
}
