import { ArrowRight } from "lucide-react"
import Image from "next/image"
import Link from "next/link"

import { Reveal } from "@/components/motion/reveal"
import { DataTable } from "@/components/page/data-table"
import { FaqSection } from "@/components/page/faq-section"
import { PageHero } from "@/components/page/page-hero"
import { Prose } from "@/components/page/prose"
import { Steps } from "@/components/page/steps"
import { ProductRail } from "@/components/product/product-rail"
import { SectionTitle } from "@/components/section-title"
import { getProduct, type Product } from "@/config/products"
import { getGuide } from "@/content/guides"
import type { Guide } from "@/content/types"

/** Nail School guide (sitemap 22–25): content, visual steps, shop the guide, related guides. */
export function GuidePage({ guide }: { guide: Guide }) {
  const items = guide.products.map(getProduct).filter((p): p is Product => Boolean(p))
  const related = guide.related.map(getGuide).filter((g): g is Guide => Boolean(g))

  return (
    <>
      <PageHero
        crumbs={[
          { label: "Nail School", href: "/pages/nail-school" },
          { label: guide.title, href: `/pages/${guide.handle}` },
        ]}
        top={guide.top}
        bottom={guide.bottom}
        intro={guide.intro}
        image={guide.image}
      />
      <Steps steps={guide.steps} />
      <section className="px-gutter pb-16 md:pb-20 lg:pb-[100px]">
        <Prose sections={guide.sections} />
        {guide.table && (
          <div className="mt-14 max-w-[60rem]">
            <DataTable table={guide.table} />
          </div>
        )}
      </section>
      {items.length > 0 && (
        <ProductRail top="Shop" bottom="the guide" products={items} link={{ label: "Shop all sets", href: "/collections/all" }} className="bg-cloud-soft" />
      )}
      <FaqSection faqs={guide.faqs} />
      {related.length > 0 && <RelatedGuides guides={related} />}
    </>
  )
}

export function RelatedGuides({ guides, top = "Keep", bottom = "learning" }: { guides: Guide[]; top?: string; bottom?: string }) {
  return (
    <section className="px-gutter pb-16 md:pb-20 lg:pb-[100px]">
      <Reveal>
        <SectionTitle top={top} bottom={bottom} />
      </Reveal>
      <ul className="mt-8 grid gap-6 md:mt-12 md:grid-cols-2 lg:grid-cols-3">
        {guides.map((g, i) => (
          <li key={g.handle}>
            <Reveal delay={i * 0.08} y={30}>
              <Link href={`/pages/${g.handle}`} className="group block">
                <div className="relative aspect-[642/433] overflow-hidden rounded-lg">
                  <Image src={g.image} alt="" fill sizes="(min-width: 1024px) 30vw, (min-width: 768px) 45vw, 100vw" className="object-cover transition-transform duration-700 group-hover:scale-105" />
                </div>
                <h3 className="text-h2 mt-5 font-semibold">{g.title}</h3>
                <p className="mt-2 text-mist">{g.description}</p>
                <span className="mt-3 inline-flex min-h-12 items-center gap-2 underline underline-offset-4">
                  Read the guide <ArrowRight className="size-4" aria-hidden />
                </span>
              </Link>
            </Reveal>
          </li>
        ))}
      </ul>
    </section>
  )
}
