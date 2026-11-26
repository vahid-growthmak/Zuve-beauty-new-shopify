import Image from "next/image"
import Link from "next/link"

import { FaqList } from "@/components/faq-list"
import { Reveal } from "@/components/motion/reveal"
import { SectionTitle } from "@/components/section-title"
import { homeFaqs, nailSchool } from "@/content/home"

/** Nail School teaser + top 5 FAQs (sitemap 1.14), in the template's blog layout. */
export function NailSchool() {
  return (
    <section className="px-gutter py-16 md:py-20 lg:py-[100px]">
      <Reveal className="flex flex-col items-start gap-1 sm:flex-row sm:items-end sm:justify-between sm:gap-6">
        <SectionTitle top={nailSchool.top} bottom={nailSchool.bottom} />
        <Link href={nailSchool.link.href} className="text-link shrink-0 text-lg sm:mb-2 md:text-xl">
          {nailSchool.link.label}
        </Link>
      </Reveal>

      <div className="mt-8 grid gap-12 md:mt-12 md:grid-cols-2 md:gap-8 lg:mt-[100px] lg:gap-10">
        {nailSchool.guides.map((guide, i) => (
          <Reveal key={guide.href} delay={i * 0.1}>
            <article className="group">
              <div className="relative aspect-[642/433] overflow-hidden rounded-lg">
                <Image
                  src={guide.image}
                  alt=""
                  fill
                  sizes="(min-width: 768px) 45vw, 100vw"
                  className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                />
              </div>
              <h3 className="text-h2 mt-6 max-w-[18ch] font-semibold lg:mt-10">{guide.title}</h3>
              <p className="mt-4 max-w-[34rem]">{guide.text}</p>
              <Link href={guide.href} className="text-link mt-2 lg:mt-8">
                Read More<span className="sr-only">: {guide.title}</span>
              </Link>
            </article>
          </Reveal>
        ))}
      </div>

      <div className="mt-16 grid gap-6 md:mt-20 lg:mt-[120px] lg:grid-cols-12 lg:gap-10">
        <Reveal className="lg:col-span-4">
          <SectionTitle top={nailSchool.faqTitle.top} bottom={nailSchool.faqTitle.bottom} />
          <Link href={nailSchool.faqLink.href} className="text-link mt-2 text-lg lg:mt-6">
            {nailSchool.faqLink.label}
          </Link>
        </Reveal>
        <Reveal delay={0.1} className="lg:col-span-8">
          <FaqList items={homeFaqs} />
        </Reveal>
      </div>
    </section>
  )
}
