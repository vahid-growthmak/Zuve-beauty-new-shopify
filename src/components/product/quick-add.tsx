"use client"

import { Check, ShoppingBag } from "lucide-react"
import { useEffect, useState } from "react"

import { addToCart } from "@/lib/cart"
import { cn } from "@/lib/utils"

/** Bag button on product cards: a 32px circle inside a 48px touch target. */
export function QuickAdd({ slug, name, className }: { slug: string; name: string; className?: string }) {
  const [added, setAdded] = useState(false)

  useEffect(() => {
    if (!added) return
    const timer = setTimeout(() => setAdded(false), 1600)
    return () => clearTimeout(timer)
  }, [added])

  return (
    <button
      type="button"
      aria-label={added ? `${name} added to bag` : `Add ${name} to bag`}
      onClick={() => {
        addToCart(slug)
        setAdded(true)
      }}
      className={cn("group/add grid size-12 place-items-center", className)}
    >
      <span className="grid size-8 place-items-center rounded-full bg-white text-black shadow-sm transition-transform group-hover/add:scale-110">
        {added ? (
          <Check className="size-4" strokeWidth={2} aria-hidden />
        ) : (
          <ShoppingBag className="size-4" strokeWidth={1.5} aria-hidden />
        )}
      </span>
    </button>
  )
}
