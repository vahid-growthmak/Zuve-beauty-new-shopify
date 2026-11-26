import type { Metadata } from "next"
import { notFound } from "next/navigation"
import { Suspense } from "react"

import { CollectionPage } from "@/components/collection/collection-page"
import { ColourHub } from "@/components/collection/colour-hub"
import { collections, getCollection } from "@/content/collections"

export function generateStaticParams() {
  return [...collections.map(({ handle }) => ({ handle })), { handle: "shop-by-colour" }]
}

export async function generateMetadata({ params }: PageProps<"/collections/[handle]">): Promise<Metadata> {
  const { handle } = await params
  if (handle === "shop-by-colour") {
    return {
      title: "Shop Press-On Nails by Colour",
      description: "Press-on nails by colour: nudes, whites, reds, burgundies, browns, blacks and pinks. Reusable soft-gel sets from Zuve Beauty.",
      alternates: { canonical: "/collections/shop-by-colour" },
    }
  }
  const def = getCollection(handle)
  if (!def) return {}
  return {
    title: def.title,
    description: def.description,
    // Filtered views (?shape=…) canonicalise to the unfiltered collection.
    alternates: { canonical: `/collections/${def.handle}` },
    robots: def.noindex ? { index: false, follow: true } : undefined,
    openGraph: { images: [def.image] },
  }
}

export default function CollectionRoute({ params }: PageProps<"/collections/[handle]">) {
  return (
    <Suspense>
      {params.then(({ handle }) => (
        <CollectionView handle={handle} />
      ))}
    </Suspense>
  )
}

function CollectionView({ handle }: { handle: string }) {
  if (handle === "shop-by-colour") return <ColourHub />
  const def = getCollection(handle)
  if (!def) notFound()
  return <CollectionPage def={def} />
}
