import { useSyncExternalStore } from "react"

// A minimal bag kept in localStorage until the Shopify cart is wired up.

export type CartLine = { slug: string; quantity: number }

const KEY = "zuve-bag"
const EMPTY: CartLine[] = []
const listeners = new Set<() => void>()
let cache: CartLine[] | null = null

function read(): CartLine[] {
  try {
    const parsed = JSON.parse(localStorage.getItem(KEY) ?? "[]")
    return Array.isArray(parsed) ? parsed : EMPTY
  } catch {
    return EMPTY
  }
}

function getLines() {
  cache ??= read()
  return cache
}

function subscribe(onChange: () => void) {
  listeners.add(onChange)
  // Keep tabs in sync.
  const onStorage = (event: StorageEvent) => {
    if (event.key !== KEY) return
    cache = null
    onChange()
  }
  window.addEventListener("storage", onStorage)
  return () => {
    listeners.delete(onChange)
    window.removeEventListener("storage", onStorage)
  }
}

function save(next: CartLine[]) {
  cache = next
  try {
    localStorage.setItem(KEY, JSON.stringify(cache))
  } catch {
    // Storage can be unavailable (private mode); the in-memory bag still works.
  }
  listeners.forEach((listener) => listener())
}

export function addToCart(slug: string, quantity = 1) {
  const lines = getLines()
  const existing = lines.find((line) => line.slug === slug)
  save(
    existing
      ? lines.map((line) => (line.slug === slug ? { ...line, quantity: line.quantity + quantity } : line))
      : [...lines, { slug, quantity }],
  )
}

/** Sets a line's quantity; 0 removes it. */
export function setQuantity(slug: string, quantity: number) {
  save(
    quantity <= 0
      ? getLines().filter((line) => line.slug !== slug)
      : getLines().map((line) => (line.slug === slug ? { ...line, quantity } : line)),
  )
}

/** Bag lines; empty on the server. */
export function useCartLines() {
  return useSyncExternalStore(subscribe, getLines, () => EMPTY)
}

/** Total number of sets in the bag; 0 on the server. */
export function useCartCount() {
  return useCartLines().reduce((sum, line) => sum + line.quantity, 0)
}
