"use client"

import { Heart } from "lucide-react"
import Link from "next/link"

import { ProductCard } from "@/components/product/product-card"
import { getProduct, type Product } from "@/config/products"
import { toggleWishlist, useWishlist } from "@/lib/wishlist"

/** Saved items (sitemap 38.2), from the local wishlist. */
export function WishlistGrid() {
  const saved = useWishlist()
    .map(getProduct)
    .filter((p): p is Product => Boolean(p))

  if (saved.length === 0) {
    return (
      <div className="rounded-lg bg-cloud p-8 text-center md:p-12">
        <Heart className="mx-auto size-8" strokeWidth={1.5} aria-hidden />
        <h2 className="text-h2 mt-5 font-semibold">Nothing saved yet</h2>
        <p className="mx-auto mt-3 max-w-[30rem]">Tap the heart on any set to save it here for later, or to share with someone choosing a gift.</p>
        <Link
          href="/collections/bestsellers"
          className="mt-6 inline-flex h-[52px] items-center justify-center rounded-xl bg-black px-7 font-medium text-white transition-opacity hover:opacity-85 max-[479px]:w-full"
        >
          Shop bestsellers
        </Link>
      </div>
    )
  }

  return (
    <>
      <p className="text-mist">
        {saved.length} saved {saved.length === 1 ? "set" : "sets"}. Saved on this device.
      </p>
      <ul className="mt-6 grid grid-cols-2 gap-2 sm:grid-cols-3 sm:gap-3 lg:grid-cols-4 lg:gap-4">
        {saved.map((product) => (
          <li key={product.slug} className="min-w-0">
            <ProductCard product={product} layout="grid" />
            <button
              type="button"
              onClick={() => toggleWishlist(product.slug)}
              className="mt-1 inline-flex min-h-12 items-center text-sm underline underline-offset-4"
            >
              Remove<span className="sr-only"> {product.name}</span>
            </button>
          </li>
        ))}
      </ul>
    </>
  )
}
