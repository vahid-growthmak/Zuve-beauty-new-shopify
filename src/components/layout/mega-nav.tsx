import { ArrowRight, ChevronDown } from "lucide-react"
import Image from "next/image"
import Link from "next/link"

import { mainNav, type MainNavItem } from "@/config/site"

// Photo card shown beside single-column menus so every panel spans the width.
const promos: Record<string, { image: string; label: string }> = {
  Shop: { image: "/images/photos/box-set-red-tips.jpg", label: "Shop all sets" },
  Occasions: { image: "/images/photos/flatlay.jpg", label: "All occasions" },
  "Nail School": { image: "/images/photos/leopard-tips-black-jacket.jpg", label: "Visit Nail School" },
}

/**
 * Desktop navigation. Menus open on hover and on keyboard focus
 * (focus-within), and every top-level label is itself a live link.
 */
export function MegaNav() {
  return (
    <nav aria-label="Main" className="ml-[min(4vw,4rem)] h-full max-lg:hidden">
      <ul className="flex h-full items-center gap-5 text-lg xl:text-xl">
        {mainNav.map((item) => (
          <li key={item.href} className="group/nav flex h-full items-center">
            <Link href={item.href} className="inline-flex items-center gap-1 opacity-90 transition-opacity hover:opacity-60 touch:min-h-12">
              {item.title}
              {item.groups && (
                <ChevronDown className="size-4 transition-transform group-hover/nav:rotate-180" aria-hidden />
              )}
            </Link>
            {item.groups && <MenuPanel item={item} />}
          </li>
        ))}
      </ul>
    </nav>
  )
}

function MenuPanel({ item }: { item: MainNavItem }) {
  const promo = promos[item.title]

  return (
    <div className="invisible absolute inset-x-0 top-full z-50 translate-y-1 opacity-0 transition duration-200 group-focus-within/nav:visible group-focus-within/nav:translate-y-0 group-focus-within/nav:opacity-100 group-hover/nav:visible group-hover/nav:translate-y-0 group-hover/nav:opacity-100">
      <div className="border-t border-cloud bg-white text-black shadow-[0_30px_40px_-30px_rgb(0_0_0/0.3)]">
        <div className="px-gutter grid grid-cols-12 gap-8 py-10">
          <div
            className="col-span-9 grid gap-8"
            style={{ gridTemplateColumns: `repeat(${Math.max(item.groups!.length, 3)}, minmax(0, 1fr))` }}
          >
            {item.groups!.map((group) => (
              <div key={group.title}>
                <p className="text-sm font-semibold uppercase">{group.title}</p>
                <ul className="mt-4 space-y-2.5 text-lg">
                  {group.items.map((link) => (
                    <li key={link.href}>
                      <Link href={link.href} className="transition-opacity hover:opacity-60 touch:inline-flex touch:min-h-12 touch:items-center">
                        {link.title}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
          {promo && (
            <Link href={item.href} className="group/promo relative col-span-3 block aspect-[4/3] overflow-hidden rounded-lg">
              <Image
                src={promo.image}
                alt=""
                fill
                sizes="25vw"
                className="object-cover transition-transform duration-700 group-hover/promo:scale-105"
              />
              <span className="absolute inset-x-3 bottom-3 inline-flex items-center justify-between rounded-md bg-white px-4 py-2.5">
                {promo.label} <ArrowRight className="size-4" aria-hidden />
              </span>
            </Link>
          )}
        </div>
      </div>
    </div>
  )
}
