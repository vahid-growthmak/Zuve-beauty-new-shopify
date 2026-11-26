import { Play } from "lucide-react"
import Image from "next/image"
import Link from "next/link"

import { ArticleCard } from "@/components/journal/article-card"
import { Reveal } from "@/components/motion/reveal"
import { PageHero } from "@/components/page/page-hero"
import { FindMySetPrompt } from "@/components/page/prompts"
import { SectionTitle } from "@/components/section-title"
import { LinkTiles } from "@/components/static/link-tiles"
import { siteConfig } from "@/config/site"
import { guides } from "@/content/guides"
import { articles } from "@/content/journal"

// [CONFIRM] Swap these for the brand's real how-to reels (embedded or linked
// individually) once they're picked. Until then each tile opens Instagram.
const tutorials = [
  { title: "Applying a full set", image: "/images/photos/leopard-tips-black-jacket.jpg" },
  { title: "Sizing each finger", image: "/images/photos/box-set-red-tips.jpg" },
  { title: "Soak-off removal", image: "/images/photos/ceramic-cup.jpg" },
  { title: "Storing for next time", image: "/images/photos/branded-set-velvet.jpg" },
]

/** Nail School hub (sitemap page 21): intro, guide cards, video tutorials, latest journal. */
export function NailSchoolHub() {
  const latest = [...articles].sort((a, b) => b.date.localeCompare(a.date)).slice(0, 3)

  return (
    <>
      <PageHero
        crumbs={[{ label: "Nail School", href: "/pages/nail-school" }]}
        top="Nail School"
        bottom="learn the ritual"
        intro="Everything you need to wear press-ons well: how to size, apply, remove and reuse a set, and how they compare with salon extensions."
        image="/images/photos/white-french-black-bag.jpg"
      />

      {/* 21.3 Guide cards */}
      <section className="px-gutter py-16 md:py-20 lg:py-[100px]">
        <Reveal>
          <SectionTitle top="The guides" bottom="start here" />
        </Reveal>
        <LinkTiles
          className="mt-8 md:mt-12"
          columns={2}
          tiles={guides.map((guide) => ({ title: guide.title, text: guide.description, href: `/pages/${guide.handle}`, image: guide.image }))}
        />
      </section>

      {/* 21.4 Video tutorials */}
      <section className="overflow-hidden bg-cloud-soft py-16 md:py-20 lg:py-[100px]">
        <Reveal className="px-gutter flex flex-col items-start gap-1 sm:flex-row sm:items-end sm:justify-between sm:gap-6">
          <SectionTitle top="Watch" bottom="short tutorials" />
          <a href={siteConfig.instagram.href} target="_blank" rel="noreferrer" className="text-link shrink-0 text-lg sm:mb-2">
            More on Instagram
          </a>
        </Reveal>
        <ul className="px-gutter mt-8 flex snap-x snap-mandatory gap-3 overflow-x-auto [scrollbar-width:none] md:mt-12 lg:grid lg:grid-cols-4 lg:gap-4 lg:overflow-visible">
          {tutorials.map((tutorial) => (
            <li key={tutorial.title} className="w-[min(64vw,16rem)] shrink-0 snap-start lg:w-auto">
              <a href={siteConfig.instagram.href} target="_blank" rel="noreferrer" className="group block">
                <div className="relative aspect-[9/14] overflow-hidden rounded-lg">
                  <Image src={tutorial.image} alt="" fill sizes="(min-width: 1024px) 24vw, 64vw" className="object-cover transition-transform duration-700 group-hover:scale-105" />
                  <span className="absolute inset-0 grid place-items-center bg-black/15">
                    <span className="grid size-14 place-items-center rounded-full bg-white/90 text-black">
                      <Play className="size-5 translate-x-0.5 fill-current" aria-hidden />
                    </span>
                  </span>
                </div>
                <p className="mt-4 font-medium">{tutorial.title}</p>
                <p className="text-sm text-mist">Reel on {siteConfig.instagram.handle}</p>
              </a>
            </li>
          ))}
        </ul>
      </section>

      {/* 21.5 Latest from the journal */}
      <section className="px-gutter py-16 md:py-20 lg:py-[100px]">
        <Reveal className="flex flex-col items-start gap-1 sm:flex-row sm:items-end sm:justify-between sm:gap-6">
          <SectionTitle top="The journal" bottom="latest reads" />
          <Link href="/blogs/news" className="text-link shrink-0 text-lg sm:mb-2">
            View all
          </Link>
        </Reveal>
        <ul className="mt-8 grid gap-12 md:mt-12 md:grid-cols-2 md:gap-8 lg:grid-cols-3">
          {latest.map((article, i) => (
            <li key={article.slug}>
              <Reveal delay={i * 0.08}>
                <ArticleCard article={article} />
              </Reveal>
            </li>
          ))}
        </ul>
      </section>
      <FindMySetPrompt />
    </>
  )
}
