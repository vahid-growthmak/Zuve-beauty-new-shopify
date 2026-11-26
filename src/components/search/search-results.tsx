"use client"

import { Search } from "lucide-react"
import Link from "next/link"
import { usePathname, useRouter, useSearchParams } from "next/navigation"
import { useState } from "react"

import { ProductCard } from "@/components/product/product-card"
import { bestsellers, moods, products, type Product } from "@/config/products"
import { cn } from "@/lib/utils"

const haystack = (p: Product) =>
  [p.name, p.shape, p.length, p.finish, p.colour, moods[p.mood].name, ...p.occasions, p.blurb].join(" ").toLowerCase()

function search(query: string) {
  const terms = query.toLowerCase().split(/\s+/).filter(Boolean)
  if (!terms.length) return []
  return products.filter((p) => terms.every((term) => haystack(p).includes(term.replace(/s$/, ""))))
}

const suggestions = ["French", "Almond", "Red", "Nude", "Chrome", "Short", "Bridal", "Cat-eye"]

/** Search results + filters (sitemap 35.2) and the no-results fallback (35.3). */
export function SearchResults() {
  const params = useSearchParams()
  const router = useRouter()
  const pathname = usePathname()
  const query = params.get("q") ?? ""
  const [value, setValue] = useState(query)
  const [shape, setShape] = useState<string | null>(null)

  const results = search(query)
  const shapes = [...new Set(results.map((p) => p.shape))]
  const filtered = shape ? results.filter((p) => p.shape === shape) : results

  function submit(q: string) {
    setShape(null)
    router.replace(q ? `${pathname}?q=${encodeURIComponent(q)}` : pathname, { scroll: false })
  }

  return (
    <>
      <form
        role="search"
        onSubmit={(e) => {
          e.preventDefault()
          submit(value.trim())
        }}
        className="flex max-w-[44rem] items-center gap-3 border-b border-black"
      >
        <Search className="size-6 shrink-0" strokeWidth={1.5} aria-hidden />
        <label className="flex-1">
          <span className="sr-only">Search sets</span>
          <input
            type="search"
            value={value}
            onChange={(e) => setValue(e.target.value)}
            placeholder="Try “red almond” or “French”"
            autoFocus
            className="h-16 w-full bg-transparent text-xl outline-none placeholder:text-mist md:text-2xl"
          />
        </label>
        <button type="submit" className="h-12 shrink-0 text-lg underline underline-offset-4">
          Search
        </button>
      </form>
      <div className="mt-5 flex flex-wrap gap-2">
        {suggestions.map((s) => (
          <button
            key={s}
            type="button"
            onClick={() => {
              setValue(s)
              submit(s)
            }}
            className="inline-flex min-h-10 items-center rounded-full bg-cloud px-4 text-sm transition-colors hover:bg-black hover:text-white touch:min-h-12"
          >
            {s}
          </button>
        ))}
      </div>

      {query && (
        <div className="mt-12">
          <p aria-live="polite" className="text-mist">
            {results.length} {results.length === 1 ? "set" : "sets"} for “{query}”
          </p>
          {shapes.length > 1 && (
            <div role="group" aria-label="Filter by shape" className="mt-4 flex flex-wrap gap-2">
              {[null, ...shapes].map((s) => (
                <button
                  key={s ?? "all"}
                  type="button"
                  aria-pressed={shape === s}
                  onClick={() => setShape(s)}
                  className={cn(
                    "inline-flex min-h-10 items-center rounded-full border px-4 text-sm touch:min-h-12",
                    shape === s ? "border-black bg-black text-white" : "border-black/20 hover:border-black",
                  )}
                >
                  {s ?? "All shapes"}
                </button>
              ))}
            </div>
          )}
          {filtered.length > 0 ? (
            <ul className="mt-6 grid grid-cols-2 gap-2 sm:grid-cols-3 sm:gap-3 lg:grid-cols-4 lg:gap-4">
              {filtered.map((product) => (
                <li key={product.slug} className="min-w-0">
                  <ProductCard product={product} layout="grid" />
                </li>
              ))}
            </ul>
          ) : (
            <div className="mt-6 rounded-lg bg-cloud p-6 md:p-10">
              <h2 className="text-h2 font-semibold">No sets match that yet</h2>
              <p className="mt-3 max-w-[34rem]">Try a colour, shape or finish, or let us match you with four quick questions.</p>
              <Link
                href="/pages/find-my-set"
                className="mt-6 inline-flex h-[52px] items-center justify-center rounded-xl bg-black px-7 font-medium text-white transition-opacity hover:opacity-85 max-[479px]:w-full"
              >
                Find My Set
              </Link>
            </div>
          )}
        </div>
      )}

      {(!query || filtered.length === 0) && (
        <div className="mt-14">
          <h2 className="text-lg font-semibold">Bestsellers</h2>
          <ul className="mt-4 grid grid-cols-2 gap-2 sm:grid-cols-3 sm:gap-3 lg:grid-cols-4 lg:gap-4">
            {bestsellers(4).map((product) => (
              <li key={product.slug} className="min-w-0">
                <ProductCard product={product} layout="grid" />
              </li>
            ))}
          </ul>
        </div>
      )}
    </>
  )
}
