"use client"

import { useEffect, useSyncExternalStore } from "react"

import { ProductRail } from "@/components/product/product-rail"
import { getProduct, type Product } from "@/config/products"

// Recently viewed (sitemap 14.15), kept in localStorage on this device.

const KEY = "zuve-recently-viewed"
const listeners = new Set<() => void>()

function read() {
  try {
    return localStorage.getItem(KEY) ?? ""
  } catch {
    return ""
  }
}

function subscribe(onChange: () => void) {
  listeners.add(onChange)
  return () => listeners.delete(onChange)
}

function record(slug: string) {
  const previous = read().split(",").filter(Boolean)
  const next = [slug, ...previous.filter((s) => s !== slug)].slice(0, 10).join(",")
  try {
    localStorage.setItem(KEY, next)
  } catch {
    // Storage unavailable: the rail just stays hidden.
  }
  listeners.forEach((listener) => listener())
}

export function RecentlyViewed({ current }: { current: string }) {
  const stored = useSyncExternalStore(subscribe, read, () => "")

  useEffect(() => {
    record(current)
  }, [current])

  const items = stored
    .split(",")
    .filter((slug) => slug && slug !== current)
    .map((slug) => getProduct(slug))
    .filter((p): p is Product => Boolean(p))
    .slice(0, 6)

  if (!items.length) return null
  return <ProductRail top="Recently" bottom="viewed" products={items} className="pt-0 md:pt-0" />
}
