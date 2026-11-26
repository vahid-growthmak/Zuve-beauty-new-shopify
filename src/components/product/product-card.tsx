import { Star } from "lucide-react"
import Image from "next/image"
import Link from "next/link"

import { QuickAdd } from "@/components/product/quick-add"
import { formatPrice, latestDrop, visibleRating, type Product } from "@/config/products"
import { cn } from "@/lib/utils"

/**
 * Product card: shape/length chip, quick-add, name, price, and a rating only
 * once the product has 3+ real reviews (sitemap 1.4). `rail` sizes it for a
 * carousel; `grid` fills a collection grid cell (two columns on phones, where
 * the chip moves into the text line so it never collides with quick-add).
 */
export function ProductCard({
  product,
  layout = "rail",
  className,
}: {
  product: Product
  layout?: "rail" | "grid"
  className?: string
}) {
  const rating = visibleRating(product)
  const isNew = product.added === latestDrop
  const grid = layout === "grid"

  return (
    <article
      className={cn(
        "group relative flex flex-col rounded-lg bg-cloud",
        grid
          ? "min-w-0 p-2 sm:p-3"
          : // Phones show one card plus a peek of the next; tablets about two and a half; desktop unchanged.
            "w-[min(72vw,18.3rem)] shrink-0 snap-start p-3 md:w-[36vw] lg:w-[clamp(15rem,20.3vw,18.3rem)]",
        className,
      )}
    >
      <div className="relative aspect-[4/4.2] overflow-hidden rounded-md bg-cloud-soft">
        <Image
          src={product.image}
          alt={`${product.name} press-on nails`}
          fill
          sizes={grid ? "(min-width: 1024px) 25vw, (min-width: 640px) 33vw, 50vw" : "(min-width: 1024px) 20vw, (min-width: 768px) 36vw, 72vw"}
          className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
        />
        {/* right-12 keeps the chips clear of the quick-add button. */}
        <span className={cn("absolute top-3 right-12 left-3 flex flex-wrap gap-1.5", grid && "max-sm:hidden")}>
          <span className="rounded-full bg-white px-3 py-1.5 text-sm lg:px-4 lg:text-base">
            {product.shape} · {product.length}
          </span>
          {isNew && <span className="rounded-full bg-black px-3 py-1.5 text-sm text-white lg:text-base">New</span>}
        </span>
      </div>
      <QuickAdd slug={product.slug} name={product.name} className={cn("absolute z-10", grid ? "top-1 right-1 sm:top-4 sm:right-4" : "top-4 right-4")} />
      <div
        className={cn(
          "flex items-start justify-between gap-3 px-1 pb-1 text-base lg:text-lg",
          grid ? "mt-3 max-sm:flex-col max-sm:gap-1" : "mt-4",
        )}
      >
        <p className="min-w-0 leading-snug">
          <Link href={`/products/${product.slug}`} className="after:absolute after:inset-0">
            {product.name}
          </Link>
          <span className="block text-mist">
            {grid && (
              <span className="sm:hidden">
                {product.shape} · {product.length} ·{" "}
              </span>
            )}
            {product.nails} nails
            {rating && (
              <span className="ml-2 inline-flex items-center gap-1 text-black">
                <Star className="size-3.5 fill-current" aria-hidden />
                {rating.average.toFixed(1)}
                <span className="sr-only"> out of 5 from {rating.count} reviews</span>
              </span>
            )}
          </span>
        </p>
        <p className="shrink-0 whitespace-nowrap tabular-nums">{formatPrice(product.price)}</p>
      </div>
    </article>
  )
}
