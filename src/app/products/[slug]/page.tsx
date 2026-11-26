import type { Metadata } from "next"
import Link from "next/link"
import { notFound } from "next/navigation"
import { Suspense } from "react"

import { SiteHeader } from "@/components/layout/site-header"
import { BuyBox } from "@/components/product/buy-box"
import { HowToWear } from "@/components/product/how-to-wear"
import { PairsWellWith } from "@/components/product/pairs-well-with"
import { ProductDetails } from "@/components/product/product-details"
import { ProductFaq } from "@/components/product/product-faq"
import { ProductGallery } from "@/components/product/product-gallery"
import { ProductJsonLd } from "@/components/product/product-json-ld"
import { ProductRail } from "@/components/product/product-rail"
import { ProductReviews } from "@/components/product/product-reviews"
import { RecentlyViewed } from "@/components/product/recently-viewed"
import { StickyBuyBar } from "@/components/product/sticky-buy-bar"
import { formatPrice, policy } from "@/config/policies"
import { getProduct, moods, products, relatedProducts } from "@/config/products"

export function generateStaticParams() {
  return products.map(({ slug }) => ({ slug }))
}

export async function generateMetadata({ params }: PageProps<"/products/[slug]">): Promise<Metadata> {
  const { slug } = await params
  const product = getProduct(slug)
  if (!product) return {}
  // Long, descriptive SEO title; the page itself shows the short name (Report 1 Z-19).
  return {
    title: `${product.name} Reusable Soft-Gel Press-On Nails, ${product.length} ${product.shape}, ${product.nails} Pc`,
    description: `${product.blurb} ${product.nails} reusable soft-gel press-on nails, ${formatPrice(product.price)}. Free shipping from ${formatPrice(policy.freeShippingFrom)}.`,
    alternates: { canonical: `/products/${product.slug}` },
    openGraph: { images: [product.image] },
  }
}

export default function ProductPage({ params }: PageProps<"/products/[slug]">) {
  return (
    <>
      <SiteHeader />
      <Suspense>
        {params.then(({ slug }) => (
          <ProductView slug={slug} />
        ))}
      </Suspense>
    </>
  )
}

// Section order follows 05_Zuve_Sitemap_v2.csv, page 14 (14.1–14.17).
function ProductView({ slug }: { slug: string }) {
  const product = getProduct(slug)
  if (!product) notFound()
  const mood = moods[product.mood]

  return (
    <>
      <ProductJsonLd product={product} />

      <section className="px-gutter pb-16 md:pt-4 md:pb-20 lg:pt-8 lg:pb-[100px]">
        {/* 14.2 Breadcrumb */}
        {/* Hidden on short phones (iPhone SE) so Add to bag stays in the first screen; the bottom bar covers the way back. */}
        <nav aria-label="Breadcrumb" className="short:hidden">
          <ol className="flex flex-wrap items-center gap-2 text-sm text-mist">
            <li>
              <Link href="/" className="hover:text-black touch:inline-flex touch:min-h-12 touch:min-w-12 touch:items-center">
                Home
              </Link>
            </li>
            <li aria-hidden>/</li>
            <li>
              <Link href={mood.href} className="hover:text-black touch:inline-flex touch:min-h-12 touch:min-w-12 touch:items-center">
                {mood.name}
              </Link>
            </li>
            <li aria-hidden>/</li>
            <li aria-current="page" className="text-black">
              {product.name}
            </li>
          </ol>
        </nav>

        <div className="mt-3 grid gap-4 shorter:mt-2 shorter:gap-3 md:mt-6 md:gap-6 lg:grid-cols-12 lg:gap-14">
          {/* 14.3 Media gallery */}
          <div className="lg:sticky lg:top-6 lg:col-span-7 lg:self-start">
            <ProductGallery images={product.gallery} name={product.name} />
          </div>
          {/* 14.4–14.8 Buy box, trust strip, delivery date, bundle, size & fit */}
          <div className="lg:col-span-5">
            <BuyBox product={product} />
          </div>
        </div>
      </section>

      <ProductDetails product={product} />
      <HowToWear image={product.gallery[1] ?? product.image} />
      <div className="pt-16 md:pt-20 lg:pt-[100px]">
        <PairsWellWith />
      </div>
      <ProductReviews name={product.name} />
      <ProductFaq product={product} />
      <ProductRail
        top="Complete"
        bottom="the mood"
        products={relatedProducts(product)}
        link={{ label: `Shop all ${mood.name}`, href: mood.href }}
        className="pt-0 md:pt-0"
      />
      <RecentlyViewed current={product.slug} />

      <StickyBuyBar
        slug={product.slug}
        name={product.name}
        price={formatPrice(product.price)}
        image={product.image}
        targetId="buy-box-cta"
      />
    </>
  )
}
