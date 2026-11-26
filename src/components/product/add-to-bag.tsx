"use client"

import { Check, Minus, Plus } from "lucide-react"
import { useEffect, useState } from "react"

import { addToCart } from "@/lib/cart"
import { cn } from "@/lib/utils"

/** Quantity stepper and the primary Add to bag button. */
export function AddToBag({
  slug,
  name,
  price,
  compact = false,
  id,
}: {
  slug: string
  name: string
  price: string
  /** Sticky-bar variant: no stepper, shorter button. */
  compact?: boolean
  id?: string
}) {
  const [quantity, setQuantity] = useState(1)
  const [added, setAdded] = useState(false)

  useEffect(() => {
    if (!added) return
    const timer = setTimeout(() => setAdded(false), 2000)
    return () => clearTimeout(timer)
  }, [added])

  return (
    <div id={id} className="flex gap-3">
      {!compact && (
        <div className="flex h-14 shrink-0 items-center rounded-xl border border-black">
          <button
            type="button"
            aria-label="Decrease quantity"
            disabled={quantity === 1}
            onClick={() => setQuantity((q) => Math.max(1, q - 1))}
            className="grid size-12 place-items-center disabled:opacity-30"
          >
            <Minus className="size-4" aria-hidden />
          </button>
          <output aria-label="Quantity" className="w-6 text-center text-lg tabular-nums">
            {quantity}
          </output>
          <button
            type="button"
            aria-label="Increase quantity"
            onClick={() => setQuantity((q) => Math.min(10, q + 1))}
            className="grid size-12 place-items-center"
          >
            <Plus className="size-4" aria-hidden />
          </button>
        </div>
      )}
      <button
        type="button"
        onClick={() => {
          addToCart(slug, compact ? 1 : quantity)
          setAdded(true)
        }}
        className={cn(
          "inline-flex flex-1 items-center justify-center gap-2 rounded-xl bg-black px-4 font-medium whitespace-nowrap text-white transition-opacity hover:opacity-85 sm:px-6",
          compact ? "h-12 text-base" : "h-14 text-base sm:text-lg",
        )}
      >
        <span aria-live="polite" className="inline-flex items-center gap-2">
          {added ? (
            <>
              <Check className="size-5" aria-hidden /> Added to bag
            </>
          ) : (
            <>
              Add to bag
              <span className="inline-flex gap-2 max-[389px]:hidden">
                <span className="opacity-60">·</span> <span className="tabular-nums">{price}</span>
              </span>
            </>
          )}
        </span>
        <span className="sr-only">{name}</span>
      </button>
    </div>
  )
}
