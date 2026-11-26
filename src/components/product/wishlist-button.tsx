"use client"

import { Heart } from "lucide-react"

import { toggleWishlist, useWishlist } from "@/lib/wishlist"
import { cn } from "@/lib/utils"

/** Save-for-later heart (wishlist, sitemap page 38). */
export function WishlistButton({ slug, name, className }: { slug: string; name: string; className?: string }) {
  const saved = useWishlist().includes(slug)
  return (
    <button
      type="button"
      aria-pressed={saved}
      aria-label={saved ? `Remove ${name} from wishlist` : `Save ${name} to wishlist`}
      onClick={() => toggleWishlist(slug)}
      className={cn("grid size-12 shrink-0 place-items-center rounded-full transition-colors hover:bg-cloud", className)}
    >
      <Heart className={cn("size-[22px]", saved && "fill-current")} strokeWidth={1.5} aria-hidden />
    </button>
  )
}
