"use client"

import { Check, Plus } from "lucide-react"
import Image from "next/image"
import Link from "next/link"
import { useMemo, useState } from "react"

import { formatPrice, offers, policy } from "@/config/policies"
import { products, type Product } from "@/config/products"
import { addToCart } from "@/lib/cart"
import { cn } from "@/lib/utils"

const shapes = ["All", ...new Set(products.map((p) => p.shape))]
const lengths = ["All", ...new Set(products.map((p) => p.length))]

function Chips({ label, options, value, onChange }: { label: string; options: string[]; value: string; onChange: (v: string) => void }) {
  return (
    <div role="group" aria-label={label} className="flex flex-wrap items-center gap-2">
      <span className="mr-1 text-sm text-mist">{label}</span>
      {options.map((option) => (
        <button
          key={option}
          type="button"
          aria-pressed={value === option}
          onClick={() => onChange(option)}
          className={cn(
            "inline-flex min-h-10 items-center rounded-full border px-4 text-sm transition-colors touch:min-h-12",
            value === option ? "border-black bg-black text-white" : "border-black/20 hover:border-black",
          )}
        >
          {option}
        </button>
      ))}
    </div>
  )
}

/**
 * Build a Bundle (sitemap 12.3–12.5): pick 2+ sets, see the subtotal and
 * free-shipping status, add them all to the bag. [CONFIRM] The bundle price
 * is applied at checkout once the client confirms it, so no discount is shown here.
 */
export function BundleBuilder() {
  const [shape, setShape] = useState("All")
  const [length, setLength] = useState("All")
  const [picked, setPicked] = useState<string[]>([])
  const [added, setAdded] = useState(false)

  const visible = useMemo(
    () => products.filter((p) => (shape === "All" || p.shape === shape) && (length === "All" || p.length === length)),
    [shape, length],
  )
  const chosen = picked.map((slug) => products.find((p) => p.slug === slug)).filter((p): p is Product => Boolean(p))
  const subtotal = chosen.reduce((sum, p) => sum + p.price, 0)
  const freeShipping = subtotal >= policy.freeShippingFrom
  const toFree = Math.max(0, policy.freeShippingFrom - subtotal)

  function toggle(slug: string) {
    setAdded(false)
    setPicked((list) => (list.includes(slug) ? list.filter((s) => s !== slug) : [...list, slug]))
  }

  return (
    <div className="px-gutter grid gap-10 py-12 md:py-16 lg:grid-cols-12 lg:gap-10 lg:py-[100px]">
      {/* 12.3 Pick your sets */}
      <section aria-labelledby="pick-title" className="lg:col-span-8">
        <h2 id="pick-title">
          <span className="text-h1 block">Pick your sets</span>
          <span className="text-serif-xl block">two or more</span>
        </h2>
        <div className="mt-6 grid gap-3">
          <Chips label="Shape" options={shapes} value={shape} onChange={setShape} />
          <Chips label="Length" options={lengths} value={length} onChange={setLength} />
        </div>
        <ul className="mt-8 grid grid-cols-2 gap-2 sm:grid-cols-3 sm:gap-3">
          {visible.map((product) => {
            const selected = picked.includes(product.slug)
            return (
              <li key={product.slug} className="min-w-0">
                <button
                  type="button"
                  aria-pressed={selected}
                  onClick={() => toggle(product.slug)}
                  className={cn(
                    "group block w-full rounded-lg bg-cloud p-2 text-left ring-2 transition sm:p-3",
                    selected ? "ring-black" : "ring-transparent hover:ring-black/20",
                  )}
                >
                  <span className="relative block aspect-[4/4.2] overflow-hidden rounded-md">
                    <Image src={product.image} alt="" fill sizes="(min-width: 1024px) 20vw, (min-width: 640px) 30vw, 46vw" className="object-cover" />
                    <span
                      className={cn(
                        "absolute top-2 right-2 grid size-8 place-items-center rounded-full shadow-sm",
                        selected ? "bg-black text-white" : "bg-white text-black",
                      )}
                    >
                      {selected ? <Check className="size-4" aria-hidden /> : <Plus className="size-4" aria-hidden />}
                    </span>
                  </span>
                  <span className="mt-3 flex items-start justify-between gap-2">
                    <span className="min-w-0 font-medium">{product.name}</span>
                    <span className="shrink-0 whitespace-nowrap tabular-nums">{formatPrice(product.price)}</span>
                  </span>
                  <span className="block text-sm text-mist">
                    {product.shape} · {product.length}
                  </span>
                </button>
              </li>
            )
          })}
        </ul>
        {visible.length === 0 && <p className="mt-8 text-mist">No sets in that shape and length yet. Try another filter.</p>}

        {/* 12.4 Add accessories */}
        <div className="mt-12 rounded-lg border border-cloud p-6">
          <h3 className="text-lg font-semibold">Add accessories</h3>
          <p className="mt-2">
            Nail glue and cuticle oil are coming soon. Every set already includes {policy.inTheBox.join(", ").toLowerCase()}.
          </p>
          <Link href="/collections/accessories" className="text-link mt-1">
            Get notified
          </Link>
        </div>
      </section>

      {/* 12.5 Bundle summary */}
      <aside aria-labelledby="summary-title" className="lg:col-span-4">
        <div className="rounded-lg bg-slate p-6 text-white lg:sticky lg:top-28">
          <h2 id="summary-title" className="text-h2 font-semibold">
            Your bundle
          </h2>
          <p className="mt-1 text-white/75">Mix {offers.bundle}, any mood.</p>
          {chosen.length === 0 ? (
            <p className="mt-6 text-white/85">Tap a set to add it to your bundle.</p>
          ) : (
            <ul className="mt-6 divide-y divide-white/15 border-y border-white/15">
              {chosen.map((p) => (
                <li key={p.slug} className="flex items-center justify-between gap-3 py-3">
                  <span className="min-w-0">{p.name}</span>
                  <span className="flex shrink-0 items-center gap-1">
                    <span className="whitespace-nowrap tabular-nums">{formatPrice(p.price)}</span>
                    <button type="button" onClick={() => toggle(p.slug)} className="grid size-12 place-items-center text-white/70 hover:text-white" aria-label={`Remove ${p.name}`}>
                      ×
                    </button>
                  </span>
                </li>
              ))}
            </ul>
          )}
          <dl className="mt-5 grid gap-2">
            <div className="flex justify-between gap-4">
              <dt>Subtotal</dt>
              <dd className="tabular-nums">{formatPrice(subtotal)}</dd>
            </div>
            <div className="flex justify-between gap-4">
              <dt>Shipping</dt>
              <dd>{chosen.length === 0 ? "–" : freeShipping ? "Free" : formatPrice(policy.flatShipping)}</dd>
            </div>
          </dl>
          <div className="mt-5" aria-live="polite">
            <div className="h-1.5 rounded-full bg-white/20" aria-hidden>
              <div
                className="h-1.5 rounded-full bg-white transition-[width] duration-500"
                style={{ width: `${Math.min(100, (subtotal / policy.freeShippingFrom) * 100)}%` }}
              />
            </div>
            <p className="mt-2 text-sm text-white/85">
              {freeShipping
                ? `Free shipping unlocked: you save ${formatPrice(policy.flatShipping)}.`
                : `${formatPrice(toFree)} away from free shipping.`}
            </p>
          </div>
          <button
            type="button"
            disabled={chosen.length < 2}
            onClick={() => {
              chosen.forEach((p) => addToCart(p.slug))
              setAdded(true)
            }}
            className="mt-6 inline-flex h-14 w-full items-center justify-center gap-2 rounded-xl bg-white font-medium text-black transition-opacity hover:opacity-85 disabled:opacity-40"
          >
            {added ? (
              <>
                <Check className="size-5" aria-hidden /> Added to bag
              </>
            ) : chosen.length < 2 ? (
              `Pick ${2 - chosen.length} more`
            ) : (
              `Add ${chosen.length} sets to bag`
            )}
          </button>
          {added && (
            <Link href="/cart" className="text-link mt-3 text-white">
              View bag
            </Link>
          )}
          <p className="mt-4 text-sm text-white/70">Bundle pricing is applied at checkout.</p>
        </div>
      </aside>
    </div>
  )
}
