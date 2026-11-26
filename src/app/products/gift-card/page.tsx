import type { Metadata } from "next"

import { giftCard, ReservedPage } from "@/components/static/reserved-page"

export const metadata: Metadata = {
  title: giftCard.title,
  description: giftCard.description,
  alternates: { canonical: "/products/gift-card" },
  robots: { index: false, follow: true },
}

/** Reserved gift card product (sitemap page 43). */
export default function GiftCardPage() {
  return <ReservedPage spec={giftCard} />
}
