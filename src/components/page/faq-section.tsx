import Link from "next/link"

import { FaqList } from "@/components/faq-list"
import { Reveal } from "@/components/motion/reveal"
import { JsonLd } from "@/components/page/json-ld"
import { SectionTitle } from "@/components/section-title"
import type { Faq } from "@/content/types"
import { cn } from "@/lib/utils"

/** FAQs in the home page's split layout, with FAQPage structured data. */
export function FaqSection({
  faqs,
  top = "Questions",
  bottom = "answered",
  showAllLink = true,
  className,
}: {
  faqs: Faq[]
  top?: string
  bottom?: string
  showAllLink?: boolean
  className?: string
}) {
  if (!faqs.length) return null

  return (
    <section className={cn("px-gutter py-16 md:py-20 lg:py-[100px]", className)}>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "FAQPage",
          mainEntity: faqs.map((faq) => ({
            "@type": "Question",
            name: faq.q,
            acceptedAnswer: { "@type": "Answer", text: faq.a },
          })),
        }}
      />
      <div className="grid gap-6 lg:grid-cols-12 lg:gap-10">
        <Reveal className="lg:col-span-4">
          <SectionTitle top={top} bottom={bottom} />
          {showAllLink && (
            <Link href="/pages/faq" className="text-link mt-2 text-lg lg:mt-6">
              All FAQs
            </Link>
          )}
        </Reveal>
        <Reveal delay={0.1} className="lg:col-span-8">
          <FaqList items={faqs} />
        </Reveal>
      </div>
    </section>
  )
}
