import { ArrowRight, Heart, Search } from "lucide-react"
import Link from "next/link"

import { Logo } from "@/components/brand/logo"
import { AnnouncementBar } from "@/components/layout/announcement-bar"
import { BagLink } from "@/components/layout/bag-link"
import { MegaNav } from "@/components/layout/mega-nav"
import { MobileMenu } from "@/components/layout/mobile-menu"
import { cn } from "@/lib/utils"

// 48 × 48px touch targets below desktop.
const iconLink = "grid size-12 place-items-center rounded-full transition-opacity hover:opacity-60 lg:size-11 touch:size-12"

/**
 * Global header (sitemap 1.1): announcement bar, logo, attribute mega-menu,
 * search, wishlist and bag. `overlay` sits on the home hero with white text and
 * scrolls away with the page, as in the template; other pages get a solid bar.
 */
export function SiteHeader({ overlay = false }: { overlay?: boolean }) {
  return (
    <header
      className={cn(
        "inset-x-0 top-0 z-50",
        overlay ? "absolute text-white" : "relative border-b border-cloud bg-white text-black",
      )}
    >
      <AnnouncementBar />
      <div className="px-gutter flex h-16 items-center gap-4 md:h-[88px] lg:gap-6">
        <Logo tone={overlay ? "light" : "dark"} className="size-12 shrink-0 md:size-[68px]" />
        <MegaNav />

        <div className="ml-auto flex shrink-0 items-center gap-0 lg:gap-1.5">
          <Link href="/search" aria-label="Search" className={iconLink}>
            <Search className="size-[22px]" strokeWidth={1.5} aria-hidden />
          </Link>
          <Link href="/pages/wishlist" aria-label="Wishlist" className={cn(iconLink, "max-sm:hidden")}>
            <Heart className="size-[22px]" strokeWidth={1.5} aria-hidden />
          </Link>
          <BagLink />
          <Link
            href="/collections/bestsellers"
            className={cn(
              "ml-3 inline-flex items-center gap-2 rounded-xl border px-4 py-2.5 text-lg transition-colors max-xl:hidden",
              overlay
                ? "border-white/70 hover:bg-white hover:text-black"
                : "border-black hover:bg-black hover:text-white",
            )}
          >
            Shop Bestsellers <ArrowRight className="size-4" aria-hidden />
          </Link>
          <MobileMenu />
        </div>
      </div>
    </header>
  )
}
