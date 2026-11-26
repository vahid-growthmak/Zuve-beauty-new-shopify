import Link from "next/link"

import { FaqList } from "@/components/faq-list"
import { Reveal } from "@/components/motion/reveal"
import { SectionTitle } from "@/components/section-title"
import { claims, policy } from "@/config/policies"
import type { Product } from "@/config/products"

/** Product FAQ (sitemap 14.13): fit, wear and events, from the shared figures. */
export function ProductFaq({ product }: { product: Product }) {
  const faqs = [
    {
      q: `Will ${product.name} fit my nails?`,
      a: `The set has ${product.nails} nails in a range of sizes, designed for Indian nail sizes. Match one to each finger with the Size & Fit Guide, or send us a photo and we’ll help you choose.`,
    },
    {
      q: "How long will they stay on?",
      a: `About ${claims.wearWithTabs} with the adhesive tabs in the box. For longer wear, use nail glue instead of tabs.`,
    },
    {
      q: "Can I wear them for a wedding or a long event?",
      a: `Yes. For long functions, use nail glue rather than tabs, and order early: orders are processed in ${policy.processing} and delivered in ${policy.delivery}.`,
    },
    {
      q: "Can I reuse this set?",
      a: `Yes, ${claims.reuse}. Soak, ease the nails off with the cuticle stick, clean off the adhesive and store them in the box.`,
    },
  ]

  return (
    <section className="px-gutter py-16 md:py-20 lg:py-[100px]">
      <div className="grid gap-10 lg:grid-cols-12">
        <Reveal className="lg:col-span-4">
          <SectionTitle top="Good to" bottom="know" />
          <Link href="/pages/faq" className="text-link mt-2 text-lg lg:mt-6">
            All FAQs
          </Link>
        </Reveal>
        <Reveal delay={0.1} className="lg:col-span-8">
          <FaqList items={faqs} />
        </Reveal>
      </div>
    </section>
  )
}
