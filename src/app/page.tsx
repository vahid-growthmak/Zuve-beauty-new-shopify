import { BundleBand } from "@/components/home/bundle-band"
import { Capture } from "@/components/home/capture"
import { Comparison } from "@/components/home/comparison"
import { Explore } from "@/components/home/explore"
import { Follow } from "@/components/home/follow"
import { FounderNote } from "@/components/home/founder-note"
import { Hero } from "@/components/home/hero"
import { HowItWorks } from "@/components/home/how-it-works"
import { NailSchool } from "@/components/home/nail-school"
import { Occasions } from "@/components/home/occasions"
import { ReviewsTeaser } from "@/components/home/reviews-teaser"
import { Shapes } from "@/components/home/shapes"
import { SiteHeader } from "@/components/layout/site-header"
import { ProductRail } from "@/components/product/product-rail"
import { SplitRail } from "@/components/product/split-rail"
import { TrustBar } from "@/components/trust"
import { pageMetadata } from "@/config/pages"
import { bestsellers, newIn } from "@/config/products"
import { bestsellersRail, newInRail } from "@/content/home"

export const metadata = pageMetadata("/")

// Section order follows 05_Zuve_Sitemap_v2.csv, page 1 (1.1–1.17).
// The header (1.1) and footer (1.17) wrap every page.
export default function HomePage() {
  return (
    <>
      <SiteHeader overlay />
      <Hero />
      {/* Everything after the hero slides up over it. */}
      <div className="relative z-10 bg-white">
        <TrustBar />
        <ProductRail
          top={bestsellersRail.top}
          bottom={bestsellersRail.bottom}
          products={bestsellers()}
          link={bestsellersRail.link}
        />
        <Shapes />
        <Explore />
        <Comparison />
        <Occasions />
        <HowItWorks />
        <BundleBand />
        <ReviewsTeaser />
        <FounderNote />
        <SplitRail
          image={newInRail.image}
          imageSide="right"
          first={newInRail.first}
          second={newInRail.second}
          products={newIn()}
          description={newInRail.text}
          link={newInRail.link}
        />
        <NailSchool />
        <Follow />
        <Capture />
      </div>
    </>
  )
}
