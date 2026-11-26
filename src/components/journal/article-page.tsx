import Image from "next/image"
import Link from "next/link"

import { SiteHeader } from "@/components/layout/site-header"
import { ArticleCard, formatDate } from "@/components/journal/article-card"
import { Reveal } from "@/components/motion/reveal"
import { Breadcrumbs } from "@/components/page/breadcrumbs"
import { DataTable } from "@/components/page/data-table"
import { FaqSection } from "@/components/page/faq-section"
import { JsonLd } from "@/components/page/json-ld"
import { Prose } from "@/components/page/prose"
import { ProductRail } from "@/components/product/product-rail"
import { SectionTitle } from "@/components/section-title"
import { getProduct, type Product } from "@/config/products"
import { shapeLinks, siteConfig } from "@/config/site"
import { getArticle } from "@/content/journal"
import type { Article } from "@/content/types"

/** Journal article (sitemap 27, 83–88): body, data table, product callouts, FAQ, related articles. */
export function ArticlePage({ article }: { article: Article }) {
  const items = article.products.map(getProduct).filter((p): p is Product => Boolean(p))
  const related = article.related.map(getArticle).filter((a): a is Article => Boolean(a))
  const url = new URL(`/blogs/news/${article.slug}`, siteConfig.url).toString()

  return (
    <>
      <SiteHeader />
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "Article",
          headline: article.title,
          description: article.description,
          datePublished: article.date,
          image: new URL(article.image, siteConfig.url).toString(),
          mainEntityOfPage: url,
          author: { "@type": "Organization", name: siteConfig.name },
          publisher: { "@type": "Organization", name: siteConfig.legalName },
        }}
      />
      <article>
        <header className="px-gutter pt-8 md:pt-12 lg:pt-16">
          <Breadcrumbs items={[{ label: "Journal", href: "/blogs/news" }, { label: article.title, href: `/blogs/news/${article.slug}` }]} />
          <Reveal y={30} className="mt-6 max-w-[56rem] lg:mt-10">
            <p className="text-sm text-mist">
              {article.category} · {formatDate(article.date)} · {article.readMinutes} min read
            </p>
            <h1 className="text-h1 mt-3 max-md:text-[2.125rem] md:max-lg:text-5xl">{article.title}</h1>
            <p className="text-lead mt-5 max-w-[44rem]">{article.intro}</p>
          </Reveal>
          <div className="relative mt-8 aspect-[16/9] overflow-hidden rounded-lg md:mt-12 lg:aspect-[21/9]">
            <Image src={article.image} alt="" fill priority sizes="100vw" className="object-cover" />
          </div>
        </header>

        <div className="px-gutter py-14 md:py-16 lg:py-[100px]">
          <Prose sections={article.sections} />
          {article.table && (
            <div className="mt-14 max-w-[60rem]">
              <DataTable table={article.table} />
            </div>
          )}
          {article.slug === "nail-shape-guide-almond-coffin-square" && (
            <nav aria-label="Shop by shape" className="mt-10 flex flex-wrap gap-2">
              {shapeLinks.map((link) => (
                <Link key={link.href} href={link.href} className="inline-flex min-h-11 items-center rounded-full border border-black px-5 transition-colors hover:bg-black hover:text-white touch:min-h-12">
                  Shop {link.title.toLowerCase()} nails
                </Link>
              ))}
            </nav>
          )}
        </div>
      </article>

      {items.length > 0 && (
        <ProductRail top="Shop" bottom="this article" products={items} link={{ label: "Shop all sets", href: "/collections/all" }} className="bg-cloud-soft" />
      )}
      <FaqSection faqs={article.faqs} />
      {related.length > 0 && (
        <section className="px-gutter pb-16 md:pb-20 lg:pb-[100px]">
          <Reveal className="flex flex-col items-start gap-1 sm:flex-row sm:items-end sm:justify-between sm:gap-6">
            <SectionTitle top="Keep" bottom="reading" />
            <Link href="/pages/nail-school" className="text-link shrink-0 text-lg sm:mb-2">
              Nail School
            </Link>
          </Reveal>
          <ul className="mt-8 grid gap-12 md:mt-12 md:grid-cols-2 md:gap-8 lg:grid-cols-3">
            {related.map((a) => (
              <li key={a.slug}>
                <ArticleCard article={a} />
              </li>
            ))}
          </ul>
        </section>
      )}
    </>
  )
}
