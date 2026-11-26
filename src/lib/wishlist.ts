import { useSyncExternalStore } from "react"

// Saved sets, kept in localStorage until customer accounts arrive with Shopify.

const KEY = "zuve-wishlist"
const EMPTY: string[] = []
const listeners = new Set<() => void>()
let cache: string[] | null = null

function read(): string[] {
  try {
    const parsed = JSON.parse(localStorage.getItem(KEY) ?? "[]")
    return Array.isArray(parsed) ? parsed : EMPTY
  } catch {
    return EMPTY
  }
}

function get() {
  cache ??= read()
  return cache
}

function subscribe(onChange: () => void) {
  listeners.add(onChange)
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

export function toggleWishlist(slug: string) {
  const current = get()
  cache = current.includes(slug) ? current.filter((s) => s !== slug) : [slug, ...current]
  try {
    localStorage.setItem(KEY, JSON.stringify(cache))
  } catch {
    // In-memory only when storage is unavailable.
  }
  listeners.forEach((listener) => listener())
}

/** Saved product slugs, newest first; empty on the server. */
export function useWishlist() {
  return useSyncExternalStore(subscribe, get, () => EMPTY)
}
