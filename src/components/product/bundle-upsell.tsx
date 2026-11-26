"use client"

import { ArrowRight, Check } from "lucide-react"
import Image from "next/image"
import Link from "next/link"
import { useEffect, useState } from "react"

import { formatPrice, policy } from "@/config/policies"
import { addToCart } from "@/lib/cart"
import { cn } from "@/lib/utils"

type Item = { slug: string; name: string; price: number; image?: string }

/**
 * Bundle upsell (sitemap 14.7): pick a second in-stock set and see whether the
 * pair clears free shipping. [CONFIRM] bundle pricing; no discount is shown yet.
 */
export function BundleUpsell({ current, candidates, className }: { current: Item; candidates: Item[]; className?: string }) {
  const [selected, setSelected] = useState(candidates[0]?.slug)
  const [added, setAdded] = useState(false)
  const second = candidates.find((c) => c.slug === selected)
  const total = current.price + (second?.price ?? 0)
  const shortBy = policy.freeShippingFrom - total

  useEffect(() => {
    if (!added) return
    const timer = setTimeout(() => setAdded(false), 2000)
    return () => clearTimeout(timer)
  }, [added])

  if (!second) return null

  return (
    <div className={cn("rounded-lg border border-cloud p-5", className)}>
      <p className="font-semibold">Make it two</p>
      <p className="mt-1 text-sm text-mist">
        Add a second set. Orders from {formatPrice(policy.freeShippingFrom)} ship free.
      </p>

      <fieldset className="mt-4 space-y-2">
        <legend className="sr-only">Choose a second set</legend>
        {candidates.map((item) => (
          <label
            key={item.slug}
            className={cn(
              "flex cursor-pointer items-center gap-3 rounded-md border p-2 pr-3 transition-colors",
              selected === item.slug ? "border-black" : "border-cloud hover:border-black/40",
            )}
          >
            <input
              type="radio"
              name="bundle-second"
              value={item.slug}
              checked={selected === item.slug}
              onChange={() => setSelected(item.slug)}
              className="sr-only"
            />
            {item.image && (
              <span className="relative size-12 shrink-0 overflow-hidden rounded">
                <Image src={item.image} alt="" fill sizes="48px" className="object-cover" />
              </span>
            )}
            <span className="flex-1">{item.name}</span>
            <span className="shrink-0 whitespace-nowrap tabular-nums">{formatPrice(item.price)}</span>
          </label>
        ))}
      </fieldset>

      <p className="mt-4 text-sm">
        {current.name} + {second.name}: <strong className="font-semibold whitespace-nowrap tabular-nums">{formatPrice(total)}</strong>
        <span className="block text-mist">
          {shortBy <= 0 ? "This pair ships free." : `${formatPrice(shortBy)} away from free shipping.`}
        </span>
      </p>

      <button
        type="button"
        onClick={() => {
          addToCart(current.slug)
          addToCart(second.slug)
          setAdded(true)
        }}
        className="mt-4 inline-flex h-12 w-full items-center justify-center gap-2 rounded-xl border border-black font-medium transition-colors hover:bg-black hover:text-white"
      >
        <span aria-live="polite" className="inline-flex items-center gap-2">
          {added ? (
            <>
              <Check className="size-4" aria-hidden /> Both added to bag
            </>
          ) : (
            "Add both to bag"
          )}
        </span>
      </button>
      <Link href="/pages/build-your-bundle" className="group mt-1 inline-flex items-center gap-2 text-sm touch:min-h-12 lg:mt-3">
        <span className="border-b border-black">Build your own bundle</span>
        <ArrowRight className="size-3.5 transition-transform group-hover:translate-x-0.5" aria-hidden />
      </Link>
    </div>
  )
}
