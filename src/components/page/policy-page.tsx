import { Check } from "lucide-react"

import { Reveal } from "@/components/motion/reveal"
import { PageHero } from "@/components/page/page-hero"
import { Prose } from "@/components/page/prose"
import { siteConfig } from "@/config/site"
import type { PolicyDoc } from "@/content/types"

/** Policy pages (sitemap 31–34): plain-language summary, then the full policy. */
export function PolicyPage({ doc }: { doc: PolicyDoc }) {
  return (
    <>
      <PageHero crumbs={[{ label: doc.title, href: `/policies/${doc.handle}` }]} top={doc.title} bottom="in plain words" intro={doc.description} />
      <section className="px-gutter py-12 md:py-16">
        <Reveal className="max-w-[44rem] rounded-lg bg-cloud p-6 md:p-8">
          <h2 className="text-h2 font-semibold">The short version</h2>
          <ul className="mt-5 space-y-3">
            {doc.summary.map((point) => (
              <li key={point} className="flex gap-3">
                <Check className="mt-1 size-5 shrink-0" strokeWidth={1.75} aria-hidden />
                <span>{point}</span>
              </li>
            ))}
          </ul>
        </Reveal>
      </section>
      <section className="px-gutter pb-16 md:pb-20 lg:pb-[100px]">
        <Prose sections={doc.sections} />
        {doc.pendingLegalText && (
          // [CONFIRM] Paste the client's current legal text into src/content/policies-content.ts.
          <p className="mt-12 max-w-[44rem] text-mist">
            The full text of this policy is being moved over from our current store. For anything not covered here, email{" "}
            <a href={`mailto:${siteConfig.email}`} className="underline underline-offset-4">
              {siteConfig.email}
            </a>
            .
          </p>
        )}
      </section>
    </>
  )
}
