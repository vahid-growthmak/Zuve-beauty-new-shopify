import type { Metadata } from "next"
import Image from "next/image"
import Link from "next/link"

import { ArticleCard, formatDate } from "@/components/journal/article-card"
import { Reveal } from "@/components/motion/reveal"
import { PageHero } from "@/components/page/page-hero"
import { articles } from "@/content/journal"

export const metadata: Metadata = {
  title: "Journal: Press-On Nail Guides, Trends & Tips",
  description: "Guides, comparisons and tips on press-on nails in India: shapes, festive nails, salon costs, wear tips and fixes.",
  alternates: { canonical: "/blogs/news" },
}

/** Journal index (sitemap 26): featured article, then the grid. */
export default function JournalPage() {
  const [featured, ...rest] = articles

  return (
    <>
      <PageHero
        crumbs={[{ label: "Journal", href: "/blogs/news" }]}
        top="The journal"
        bottom="notes from the studio"
        intro="Guides, honest comparisons and practical fixes for wearing press-on nails in India."
      />
      <section className="px-gutter py-12 md:py-16 lg:py-[100px]">
        <Reveal>
          <Link href={`/blogs/news/${featured.slug}`} className="group grid gap-6 lg:grid-cols-12 lg:items-center lg:gap-10">
            <div className="relative aspect-[16/10] overflow-hidden rounded-lg lg:col-span-7">
              <Image src={featured.image} alt="" fill priority sizes="(min-width: 1024px) 58vw, 100vw" className="object-cover transition-transform duration-700 group-hover:scale-105" />
            </div>
            <div className="lg:col-span-5">
              <p className="text-sm text-mist">
                Latest · {featured.category} · {formatDate(featured.date)}
              </p>
              <h2 className="text-h1 mt-3">{featured.title}</h2>
              <p className="mt-4">{featured.description}</p>
              <span className="mt-4 inline-flex min-h-12 items-center underline underline-offset-4">Read the article</span>
            </div>
          </Link>
        </Reveal>
        <ul className="mt-16 grid gap-12 md:mt-20 md:grid-cols-2 md:gap-8 lg:mt-[100px] lg:grid-cols-3 lg:gap-10">
          {rest.map((article, i) => (
            <li key={article.slug}>
              <Reveal delay={(i % 3) * 0.08}>
                <ArticleCard article={article} />
              </Reveal>
            </li>
          ))}
        </ul>
      </section>
    </>
  )
}
