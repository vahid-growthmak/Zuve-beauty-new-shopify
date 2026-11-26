import { ArrowRight } from "lucide-react"
import Link from "next/link"

import { ReviewsTeaser } from "@/components/home/reviews-teaser"
import { Reveal } from "@/components/motion/reveal"
import { DataTable } from "@/components/page/data-table"
import { FaqSection } from "@/components/page/faq-section"
import { PageHero } from "@/components/page/page-hero"
import { Prose } from "@/components/page/prose"
import { Steps } from "@/components/page/steps"
import { ProductRail } from "@/components/product/product-rail"
import { SectionTitle } from "@/components/section-title"
import { bestsellers } from "@/config/products"
import { lengthLinks, shapeLinks } from "@/config/site"
import { howItWorks } from "@/content/home"
import type { KeywordLanding } from "@/content/types"

const chip =
  "inline-flex min-h-11 items-center rounded-full border border-black px-5 transition-colors hover:bg-black hover:text-white touch:min-h-12"

/** Keyword landing page /pages/press-on-nails-india (sitemap 76). */
export function LandingPage({ page }: { page: KeywordLanding }) {
  return (
    <>
      <PageHero crumbs={[{ label: "Press-on nails India", href: `/pages/${page.handle}` }]} top={page.top} bottom={page.bottom} intro={page.intro} image={page.image}>
        <Link
          href="/collections/bestsellers"
          className="mt-6 inline-flex h-[52px] items-center justify-center gap-2 rounded-xl bg-black px-6 font-medium text-white transition-opacity hover:opacity-85 max-[479px]:w-full"
        >
          Shop Bestsellers <ArrowRight className="size-4" aria-hidden />
        </Link>
      </PageHero>

      <section className="px-gutter py-16 md:py-20 lg:py-[100px]">
        <Prose sections={[page.whatAre, page.whySoftGel]} />
        <div className="mt-14 max-w-[64rem]">
          <DataTable table={page.table} />
        </div>
      </section>

      <Steps steps={howItWorks.steps.map((s) => ({ title: s.title.replace(/^\d+\s/, ""), text: s.text }))} top="On in" bottom="ten minutes" />

      <section className="px-gutter bg-cloud-soft py-16 md:py-20 lg:py-[100px]">
        <Reveal>
          <SectionTitle top="Shop by shape," bottom="length & colour" />
        </Reveal>
        <div className="mt-8 space-y-6">
          {[
            { label: "Shape", links: shapeLinks },
            { label: "Length", links: lengthLinks },
            { label: "Colour", links: [{ title: "All colours", href: "/collections/shop-by-colour" }] },
          ].map((group) => (
            <div key={group.label}>
              <p className="text-sm font-semibold uppercase">{group.label}</p>
              <ul className="mt-2 flex flex-wrap gap-2">
                {group.links.map((link) => (
                  <li key={link.href}>
                    <Link href={link.href} className={chip}>
                      {link.title}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </section>

      <ProductRail top="Bestsellers" bottom="start here" products={bestsellers()} link={{ label: "Shop all bestsellers", href: "/collections/bestsellers" }} />
      <ReviewsTeaser />
      <FaqSection faqs={page.faqs} />
    </>
  )
}
