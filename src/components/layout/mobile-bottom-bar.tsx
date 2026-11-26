"use client"

import { House, ShoppingBag, Sparkles, Store } from "lucide-react"
import Link from "next/link"

import { bottomBar } from "@/config/site"
import { useCartCount } from "@/lib/cart"

const icons = { Home: House, Shop: Store, "Find My Set": Sparkles, Cart: ShoppingBag }

/** Sticky bottom bar on phones and tablets: Home, Shop, Find My Set, Cart (sitemap 1.1). */
export function MobileBottomBar() {
  const count = useCartCount()

  return (
    <nav
      aria-label="Quick links"
      className="fixed inset-x-0 bottom-0 z-40 border-t border-cloud bg-white/95 pb-[env(safe-area-inset-bottom)] backdrop-blur lg:hidden"
    >
      <ul className="mx-auto grid h-16 max-w-xl grid-cols-4">
        {bottomBar.map((item) => {
          const Icon = icons[item.title as keyof typeof icons]
          return (
            <li key={item.href}>
              <Link
                href={item.href}
                className="relative flex h-full flex-col items-center justify-center gap-1 text-sm leading-none tracking-tight whitespace-nowrap min-[360px]:px-1 min-[360px]:tracking-normal"
              >
                <Icon className="size-[22px] shrink-0" strokeWidth={1.5} aria-hidden />
                {item.title}
                {item.title === "Cart" && count > 0 && (
                  <span className="absolute top-1.5 left-1/2 ml-1.5 grid h-5 min-w-5 place-items-center rounded-full bg-black px-1 text-sm leading-none font-semibold text-white tabular-nums">
                    {count}
                    <span className="sr-only"> {count === 1 ? "item" : "items"}</span>
                  </span>
                )}
              </Link>
            </li>
          )
        })}
      </ul>
    </nav>
  )
}
