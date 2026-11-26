import type { Metadata } from "next"
import { notFound } from "next/navigation"
import { Suspense } from "react"

import { CityLanding } from "@/components/page/city-page"
import { GuidePage } from "@/components/page/guide-page"
import { LandingPage } from "@/components/page/landing-page"
import { AboutPage } from "@/components/static/about-page"
import { BuildYourBundlePage, FindMySetPage, TrackOrderPage, WishlistPage } from "@/components/static/tool-pages"
import { ContactPage } from "@/components/static/contact-page"
import { FaqPage } from "@/components/static/faq-page"
import { GiftingPage } from "@/components/static/gifting-page"
import { NailSchoolHub } from "@/components/static/nail-school-hub"
import { OccasionsHub } from "@/components/static/occasions-hub"
import { getReserved, ReservedPage, reservedPages } from "@/components/static/reserved-page"
import { ReviewsPage } from "@/components/static/reviews-page"
import { ShopTheFeed } from "@/components/static/shop-the-feed"
import { isPagePath, pageHandles, pageMetadata } from "@/config/pages"
import { cityPages, getCityPage } from "@/content/cities"
import { getGuide, guides } from "@/content/guides"
import { pressOnNailsIndia } from "@/content/landing"

const built: Record<string, () => React.ReactNode> = {
  "about-us": AboutPage,
  "nail-school": NailSchoolHub,
  occasions: OccasionsHub,
  gifting: GiftingPage,
  reviews: ReviewsPage,
  "shop-the-feed": ShopTheFeed,
  "find-my-set": FindMySetPage,
  "build-your-bundle": BuildYourBundlePage,
  faq: FaqPage,
  contact: ContactPage,
  "track-order": TrackOrderPage,
  wishlist: WishlistPage,
}

export function generateStaticParams() {
  return [
    ...pageHandles(),
    ...guides.map((g) => g.handle),
    ...cityPages.map((c) => c.handle),
    pressOnNailsIndia.handle,
    ...reservedPages.map((r) => r.handle),
  ].map((handle) => ({ handle }))
}

export async function generateMetadata({ params }: PageProps<"/pages/[handle]">): Promise<Metadata> {
  const { handle } = await params
  const path = `/pages/${handle}`
  if (isPagePath(path)) return pageMetadata(path)

  const entry = getGuide(handle) ?? getCityPage(handle) ?? (handle === pressOnNailsIndia.handle ? pressOnNailsIndia : undefined)
  if (entry) {
    return { title: entry.title, description: entry.description, alternates: { canonical: path }, openGraph: { images: [entry.image] } }
  }
  const reserved = getReserved(handle)
  if (reserved) {
    return {
      title: reserved.title,
      description: reserved.description,
      alternates: { canonical: path },
      robots: reserved.noindex ? { index: false, follow: true } : undefined,
    }
  }
  return {}
}

export default function ContentPage({ params }: PageProps<"/pages/[handle]">) {
  return (
    <Suspense>
      {params.then(({ handle }) => (
        <PageView handle={handle} />
      ))}
    </Suspense>
  )
}

function PageView({ handle }: { handle: string }) {
  const Built = built[handle]
  if (Built) return <Built />

  const guide = getGuide(handle)
  if (guide) return <GuidePage guide={guide} />
  const city = getCityPage(handle)
  if (city) return <CityLanding page={city} />
  if (handle === pressOnNailsIndia.handle) return <LandingPage page={pressOnNailsIndia} />
  const reserved = getReserved(handle)
  if (reserved) return <ReservedPage spec={reserved} />

  notFound()
}
