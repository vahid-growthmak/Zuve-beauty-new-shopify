"use client"

import { Lock, Minus, Plus, Truck } from "lucide-react"
import Image from "next/image"
import Link from "next/link"
import { useState } from "react"

import { QuickAdd } from "@/components/product/quick-add"
import { formatPrice, offers, policy } from "@/config/policies"
import { attributeChips, bestsellers, getProduct, type Product } from "@/config/products"
import { setQuantity, useCartLines } from "@/lib/cart"

type Line = { product: Product; quantity: number }

/**
 * Cart page (sitemap 36.1–36.5): line items with correct option labels (Z-20),
 * free-shipping progress, one-tap add-ons, trust and payments, and a single
 * checkout button with no checkbox gate (Z-01).
 */
export function CartView() {
  const [checkoutNote, setCheckoutNote] = useState(false)
  const lines: Line[] = useCartLines().flatMap((line) => {
    const product = getProduct(line.slug)
    return product ? [{ product, quantity: line.quantity }] : []
  })
  const sets = lines.reduce((sum, l) => sum + l.quantity, 0)
  const subtotal = lines.reduce((sum, l) => sum + l.product.price * l.quantity, 0)
  const free = subtotal >= policy.freeShippingFrom
  const shipping = sets === 0 || free ? 0 : policy.flatShipping
  const inBag = new Set(lines.map((l) => l.product.slug))
  // In-stock add-ons only (Z-18): bestsellers not already in the bag.
  const addOns = bestsellers().filter((p) => !inBag.has(p.slug)).slice(0, 3)

  if (lines.length === 0) {
    return (
      <div className="rounded-lg bg-cloud p-8 text-center md:p-12">
        <h2 className="text-h2 font-semibold">Your bag is empty</h2>
        <p className="mx-auto mt-3 max-w-[30rem]">Start with a bestseller, or answer four quick questions and we’ll match you to a set.</p>
        <div className="mt-6 flex flex-col justify-center gap-3 sm:flex-row">
          <Link href="/collections/bestsellers" className="inline-flex h-[52px] items-center justify-center rounded-xl bg-black px-7 font-medium text-white transition-opacity hover:opacity-85">
            Shop bestsellers
          </Link>
          <Link href="/pages/find-my-set" className="inline-flex h-[52px] items-center justify-center rounded-xl border border-black px-7 font-medium">
            Find My Set
          </Link>
        </div>
      </div>
    )
  }

  return (
    <div className="grid gap-10 lg:grid-cols-12 lg:gap-10">
      <div className="lg:col-span-7">
        {/* 36.2 Free-shipping progress */}
        <div className="rounded-lg bg-cloud p-5" aria-live="polite">
          <p className="flex items-center gap-2 font-medium">
            <Truck className="size-5 shrink-0" strokeWidth={1.5} aria-hidden />
            {free
              ? "You’ve unlocked free shipping."
              : `Add ${formatPrice(policy.freeShippingFrom - subtotal)} more for free shipping.`}
          </p>
          <div className="mt-3 h-1.5 rounded-full bg-white" aria-hidden>
            <div className="h-1.5 rounded-full bg-black transition-[width] duration-500" style={{ width: `${Math.min(100, (subtotal / policy.freeShippingFrom) * 100)}%` }} />
          </div>
        </div>

        {/* 36.1 Line items */}
        <ul className="mt-6 divide-y divide-cloud border-y border-cloud">
          {lines.map(({ product, quantity }) => (
            <li key={product.slug} className="flex gap-4 py-5">
              <Link href={`/products/${product.slug}`} className="relative size-24 shrink-0 overflow-hidden rounded-md bg-cloud sm:size-28">
                <Image src={product.image} alt="" fill sizes="112px" className="object-cover" />
              </Link>
              <div className="flex min-w-0 flex-1 flex-col">
                <div className="flex items-start justify-between gap-3">
                  <Link href={`/products/${product.slug}`} className="min-w-0 font-medium hover:underline">
                    {product.name}
                  </Link>
                  <span className="shrink-0 whitespace-nowrap tabular-nums">{formatPrice(product.price * quantity)}</span>
                </div>
                <p className="mt-1 text-sm text-mist">{attributeChips(product).join(" · ")}</p>
                <div className="mt-auto flex items-center justify-between gap-3 pt-3">
                  <div className="flex h-12 items-center rounded-xl border border-black/20">
                    <button type="button" aria-label={`Decrease ${product.name} quantity`} onClick={() => setQuantity(product.slug, quantity - 1)} className="grid size-12 place-items-center">
                      <Minus className="size-4" aria-hidden />
                    </button>
                    <output aria-label={`${product.name} quantity`} className="w-6 text-center tabular-nums">
                      {quantity}
                    </output>
                    <button
                      type="button"
                      aria-label={`Increase ${product.name} quantity`}
                      disabled={quantity >= 10}
                      onClick={() => setQuantity(product.slug, quantity + 1)}
                      className="grid size-12 place-items-center disabled:opacity-30"
                    >
                      <Plus className="size-4" aria-hidden />
                    </button>
                  </div>
                  <button type="button" onClick={() => setQuantity(product.slug, 0)} className="inline-flex min-h-12 items-center text-sm underline underline-offset-4">
                    Remove
                  </button>
                </div>
              </div>
            </li>
          ))}
        </ul>

        {/* 36.3 One-tap add-ons */}
        {addOns.length > 0 && (
          <div className="mt-10">
            <h2 className="text-lg font-semibold">{sets === 1 ? `Make it a bundle: ${offers.bundle}` : "Add another mood"}</h2>
            <ul className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-3">
              {addOns.map((p) => (
                <li key={p.slug} className="flex items-center gap-3 rounded-lg bg-cloud p-2 sm:flex-col sm:items-stretch sm:p-3">
                  <Link href={`/products/${p.slug}`} className="relative size-16 shrink-0 overflow-hidden rounded-md sm:aspect-square sm:size-auto">
                    <Image src={p.image} alt="" fill sizes="(min-width: 640px) 18vw, 64px" className="object-cover" />
                  </Link>
                  <div className="flex min-w-0 flex-1 items-center justify-between gap-2">
                    <span className="min-w-0">
                      <span className="block truncate text-sm font-medium">{p.name}</span>
                      <span className="block text-sm whitespace-nowrap tabular-nums">{formatPrice(p.price)}</span>
                    </span>
                    <QuickAdd slug={p.slug} name={p.name} />
                  </div>
                </li>
              ))}
            </ul>
          </div>
        )}
      </div>

      {/* 36.4 Trust & payments + 36.5 checkout */}
      <aside className="lg:col-span-5">
        <div className="rounded-lg bg-slate p-6 text-white lg:sticky lg:top-28 md:p-8">
          <h2 className="text-h2 font-semibold">Order summary</h2>
          <dl className="mt-5 grid gap-2">
            <div className="flex justify-between gap-4">
              <dt>
                Subtotal ({sets} {sets === 1 ? "set" : "sets"})
              </dt>
              <dd className="tabular-nums">{formatPrice(subtotal)}</dd>
            </div>
            <div className="flex justify-between gap-4">
              <dt>Shipping</dt>
              <dd>{shipping === 0 ? "Free" : formatPrice(shipping)}</dd>
            </div>
            <div className="flex justify-between gap-4 border-t border-white/20 pt-3 text-lg font-medium">
              <dt>Total</dt>
              <dd className="tabular-nums">{formatPrice(subtotal + shipping)}</dd>
            </div>
          </dl>
          <p className="mt-2 text-sm text-white/70">
            Offers and cash on delivery ({formatPrice(policy.codFee)} fee) are applied at checkout.
          </p>
          <button
            type="button"
            onClick={() => setCheckoutNote(true)}
            className="mt-6 inline-flex h-14 w-full items-center justify-center gap-2 rounded-xl bg-white text-lg font-medium text-black transition-opacity hover:opacity-85"
          >
            <Lock className="size-4" aria-hidden /> Checkout
          </button>
          <p aria-live="polite" className="mt-3 text-sm text-white/85">
            {/* [CONFIRM] Replace with the Shopify checkout URL once the store is connected. */}
            {checkoutNote && "Checkout opens once our new store goes live. Your bag is saved on this device."}
          </p>
          <ul className="mt-6 space-y-2 border-t border-white/20 pt-5 text-sm text-white/85">
            <li>Ships in {policy.processing}, delivered in {policy.delivery}</li>
            <li>
              Damaged or wrong set? Replaced if you tell us within {policy.replacementWindow} with {policy.replacementProof}
            </li>
            <li>Secure payments by {policy.paymentGateway}</li>
          </ul>
          <ul aria-label="Payment methods" className="mt-5 flex flex-wrap gap-2">
            {policy.payments.map((method) => (
              <li key={method} className="rounded-md border border-white/30 px-3 py-1 text-sm font-semibold tracking-wide uppercase">
                {method}
              </li>
            ))}
          </ul>
        </div>
      </aside>
    </div>
  )
}
