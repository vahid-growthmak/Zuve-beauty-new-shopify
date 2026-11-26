"use client"

import { SlidersHorizontal, X } from "lucide-react"
import Link from "next/link"
import { usePathname, useRouter, useSearchParams } from "next/navigation"
import { useMemo, useState } from "react"

import { ProductCard } from "@/components/product/product-card"
import type { Product } from "@/config/products"
import { cn } from "@/lib/utils"

const PAGE_SIZE = 24

const facets = [
  { key: "shape", label: "Shape", value: (p: Product) => p.shape },
  { key: "length", label: "Length", value: (p: Product) => p.length },
  { key: "finish", label: "Finish", value: (p: Product) => p.finish },
  { key: "colour", label: "Colour", value: (p: Product) => p.colour[0].toUpperCase() + p.colour.slice(1) },
  { key: "mood", label: "Mood", value: (p: Product) => (p.mood === "soft-muse" ? "Soft Muse" : "Dark Siren") },
] as const

const sorts = {
  featured: "Featured",
  newest: "Newest",
  "price-asc": "Price: low to high",
  "price-desc": "Price: high to low",
} as const
type Sort = keyof typeof sorts

function sortProducts(list: Product[], sort: Sort) {
  const copy = [...list]
  if (sort === "newest") copy.sort((a, b) => b.added.localeCompare(a.added))
  if (sort === "price-asc") copy.sort((a, b) => a.price - b.price)
  if (sort === "price-desc") copy.sort((a, b) => b.price - a.price)
  return copy
}

/** The grid with no filters applied; also the Suspense fallback before search params are read. */
export function StaticGrid({ products }: { products: Product[] }) {
  return (
    <ul className="grid grid-cols-2 gap-2 sm:grid-cols-3 sm:gap-3 lg:grid-cols-4 lg:gap-4">
      {products.slice(0, PAGE_SIZE).map((product) => (
        <li key={product.slug} className="min-w-0">
          <ProductCard product={product} layout="grid" />
        </li>
      ))}
    </ul>
  )
}

/**
 * Filter & sort bar, product grid and pagination (sitemap 2.3–2.7). Filter
 * state lives in the query string; the page's canonical stays unfiltered.
 */
export function CollectionGrid({ products, defaultSort = "featured" }: { products: Product[]; defaultSort?: Sort }) {
  const params = useSearchParams()
  const router = useRouter()
  const pathname = usePathname()
  const [open, setOpen] = useState(false)

  const selected = Object.fromEntries(facets.map((f) => [f.key, params.getAll(f.key)])) as Record<string, string[]>
  const sort = (params.get("sort") as Sort) in sorts ? (params.get("sort") as Sort) : defaultSort
  const page = Math.max(1, Number(params.get("page")) || 1)

  const available = useMemo(
    () =>
      facets
        .map((f) => ({ ...f, options: [...new Set(products.map(f.value))].sort() }))
        .filter((f) => f.options.length > 1),
    [products],
  )

  const filtered = sortProducts(
    products.filter((p) => facets.every((f) => !selected[f.key].length || selected[f.key].includes(f.value(p)))),
    sort,
  )
  const pages = Math.max(1, Math.ceil(filtered.length / PAGE_SIZE))
  const shown = filtered.slice((page - 1) * PAGE_SIZE, page * PAGE_SIZE)
  const activeCount = Object.values(selected).reduce((n, v) => n + v.length, 0)

  function update(mutate: (next: URLSearchParams) => void) {
    const next = new URLSearchParams(params.toString())
    mutate(next)
    next.delete("page")
    const query = next.toString()
    router.replace(query ? `${pathname}?${query}` : pathname, { scroll: false })
  }

  function toggle(key: string, value: string) {
    update((next) => {
      const values = next.getAll(key)
      next.delete(key)
      const updated = values.includes(value) ? values.filter((v) => v !== value) : [...values, value]
      updated.forEach((v) => next.append(key, v))
    })
  }

  function pageHref(n: number) {
    const next = new URLSearchParams(params.toString())
    if (n === 1) next.delete("page")
    else next.set("page", String(n))
    const query = next.toString()
    return query ? `${pathname}?${query}` : pathname
  }

  return (
    <div>
      <div className="flex flex-wrap items-center justify-between gap-3 border-y border-cloud py-3">
        <div className="flex items-center gap-3">
          {available.length > 0 && (
            <button
              type="button"
              aria-expanded={open}
              aria-controls="collection-filters"
              onClick={() => setOpen((o) => !o)}
              className="inline-flex h-12 items-center gap-2 rounded-xl border border-black px-4 font-medium transition-colors hover:bg-black hover:text-white"
            >
              <SlidersHorizontal className="size-4" aria-hidden />
              Filter{activeCount > 0 && ` (${activeCount})`}
            </button>
          )}
          <p aria-live="polite" className="text-mist">
            {filtered.length} {filtered.length === 1 ? "set" : "sets"}
          </p>
        </div>
        <label className="flex items-center gap-2">
          <span className="text-mist max-[379px]:sr-only">Sort</span>
          <select
            value={sort}
            onChange={(event) =>
              update((next) => {
                if (event.target.value === defaultSort) next.delete("sort")
                else next.set("sort", event.target.value)
              })
            }
            className="h-12 rounded-xl border border-black/30 bg-white px-3 outline-none focus:border-black"
          >
            {Object.entries(sorts).map(([value, label]) => (
              <option key={value} value={value}>
                {label}
              </option>
            ))}
          </select>
        </label>
      </div>

      {open && available.length > 0 && (
        <div id="collection-filters" className="space-y-5 border-b border-cloud py-5">
          {available.map((facet) => (
            <fieldset key={facet.key}>
              <legend className="text-sm font-semibold uppercase">{facet.label}</legend>
              <div className="mt-2 flex flex-wrap gap-2">
                {facet.options.map((option) => {
                  const on = selected[facet.key].includes(option)
                  return (
                    <button
                      key={option}
                      type="button"
                      aria-pressed={on}
                      onClick={() => toggle(facet.key, option)}
                      className={cn(
                        "inline-flex min-h-11 items-center rounded-full border px-4 transition-colors touch:min-h-12",
                        on ? "border-black bg-black text-white" : "border-black/30 hover:border-black",
                      )}
                    >
                      {option}
                    </button>
                  )
                })}
              </div>
            </fieldset>
          ))}
          {activeCount > 0 && (
            <button
              type="button"
              onClick={() => update((next) => facets.forEach((f) => next.delete(f.key)))}
              className="inline-flex min-h-12 items-center gap-2 underline underline-offset-4"
            >
              <X className="size-4" aria-hidden /> Clear all filters
            </button>
          )}
        </div>
      )}

      <div className="mt-6 md:mt-8">
        {shown.length ? (
          <ul className="grid grid-cols-2 gap-2 sm:grid-cols-3 sm:gap-3 lg:grid-cols-4 lg:gap-4">
            {shown.map((product) => (
              <li key={product.slug} className="min-w-0">
                <ProductCard product={product} layout="grid" />
              </li>
            ))}
          </ul>
        ) : (
          <div className="rounded-lg bg-cloud-soft p-8 text-center">
            <p className="text-lg">No sets match these filters.</p>
            <button
              type="button"
              onClick={() => update((next) => facets.forEach((f) => next.delete(f.key)))}
              className="mt-3 inline-flex min-h-12 items-center underline underline-offset-4"
            >
              Clear filters
            </button>
          </div>
        )}
      </div>

      {pages > 1 && (
        <nav aria-label="Pagination" className="mt-10 flex flex-wrap items-center justify-center gap-2">
          {Array.from({ length: pages }, (_, i) => i + 1).map((n) => (
            <Link
              key={n}
              href={pageHref(n)}
              aria-current={n === page ? "page" : undefined}
              className={cn(
                "grid size-12 place-items-center rounded-full border",
                n === page ? "border-black bg-black text-white" : "border-black/30 hover:border-black",
              )}
            >
              {n}
            </Link>
          ))}
        </nav>
      )}
    </div>
  )
}
