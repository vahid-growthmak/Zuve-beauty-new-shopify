"use client"

import { ShoppingBag } from "lucide-react"
import Link from "next/link"

import { useCartCount } from "@/lib/cart"

export function BagLink() {
  const count = useCartCount()

  return (
    <Link
      href="/cart"
      aria-label={count ? `Bag, ${count} ${count === 1 ? "item" : "items"}` : "Bag"}
      className="relative grid size-12 place-items-center rounded-full transition-opacity hover:opacity-60 lg:size-11 touch:size-12"
    >
      <ShoppingBag className="size-6" strokeWidth={1.5} aria-hidden />
      {count > 0 && (
        <span className="absolute top-1 right-0.5 grid h-5 min-w-5 place-items-center rounded-full bg-current px-1 text-sm leading-none font-semibold tabular-nums">
          <span className="text-white mix-blend-difference">{count}</span>
        </span>
      )}
    </Link>
  )
}
