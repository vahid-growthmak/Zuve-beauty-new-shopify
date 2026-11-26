import { Camera, Handshake } from "lucide-react"
import Image from "next/image"
import Link from "next/link"

import { Reveal } from "@/components/motion/reveal"
import { PageHero } from "@/components/page/page-hero"
import { NoteBlock } from "@/components/page/prompts"
import { ProductRail } from "@/components/product/product-rail"
import { SectionTitle } from "@/components/section-title"
import { bestsellers, visibleRating, products } from "@/config/products"
import { siteConfig } from "@/config/site"
import { follow } from "@/content/home"

/**
 * Reviews (sitemap page 19). No counts, averages or quotes until real Judge.me
 * reviews exist (G4); the photo wall shows the brand's own photography and
 * says so. [CONFIRM] creator content needs written permission before it goes here.
 */
export function ReviewsPage() {
  const rated = products.filter((p) => visibleRating(p))

  return (
    <>
      <PageHero
        crumbs={[{ label: "Reviews", href: "/pages/reviews" }]}
        top="Reviews"
        bottom="real hands, real words"
        intro="Zuve launched in February 2026, so our reviews are just getting started. Every review here will come from a real order. We’ll never invent one."
      />

      {/* 19.2 Ratings summary: only when real */}
      {rated.length > 0 ? (
        <ProductRail top="Most reviewed" bottom="loved sets" products={rated} />
      ) : (
        // [CONFIRM] Review rules with the client before launch (Judge.me settings).
        <NoteBlock
          top="Our review"
          bottom="promise"
          text="We don’t show star ratings or review counts until we have enough real ones to be useful. When we do, they’ll appear here and on each set."
          points={[
            "Reviews come only from customers who ordered the set",
            "We don’t edit reviews or hide the critical ones",
            "Ratings show on a set once it has three or more reviews",
          ]}
        />
      )}

      {/* 19.3 Photo wall */}
      <section className="px-gutter bg-cloud-soft py-16 md:py-20 lg:py-[100px]">
        <Reveal className="flex flex-col items-start gap-1 sm:flex-row sm:items-end sm:justify-between sm:gap-6">
          <SectionTitle top="The wall" bottom="your sets, your way" />
          <a href={siteConfig.instagram.href} target="_blank" rel="noreferrer" className="text-link shrink-0 text-lg sm:mb-2">
            Tag {siteConfig.instagram.handle}
          </a>
        </Reveal>
        <p className="mt-5 max-w-[40rem]">
          Photos from our own shoots for now. Tag us wearing your set and, with your permission, we’ll feature it here.
        </p>
        <ul className="mt-8 grid grid-cols-2 gap-2 sm:grid-cols-3 md:mt-12 md:gap-3 lg:grid-cols-4">
          {follow.images.slice(0, 8).map((image) => (
            <li key={image.src} className="relative aspect-square overflow-hidden rounded-lg">
              <Image src={image.src} alt={image.alt} fill sizes="(min-width: 1024px) 24vw, (min-width: 640px) 32vw, 48vw" className="object-cover" />
            </li>
          ))}
          <li className="grid aspect-square place-items-center rounded-lg bg-black p-4 text-center text-white">
            <a href={siteConfig.instagram.href} target="_blank" rel="noreferrer" className="grid justify-items-center gap-3">
              <Camera className="size-7" strokeWidth={1.5} aria-hidden />
              <span className="font-medium">Share your set</span>
            </a>
          </li>
        </ul>
      </section>

      {/* 19.4 Creator collabs */}
      <section className="px-gutter py-16 md:py-20 lg:py-[100px]">
        <div className="grid gap-6 lg:grid-cols-12 lg:gap-10">
          <Reveal className="lg:col-span-5">
            <SectionTitle top="Creators" bottom="wearing Zuve" />
          </Reveal>
          <Reveal delay={0.1} className="lg:col-span-6 lg:col-start-7">
            <p className="text-lead">
              Creators we work with share their sets on Instagram. Follow along to see the nails on real hands, in real light, through a
              real week of wear.
            </p>
            <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
              <a
                href={siteConfig.instagram.href}
                target="_blank"
                rel="noreferrer"
                className="inline-flex h-[52px] items-center justify-center gap-2 rounded-xl bg-black px-6 font-medium text-white transition-opacity hover:opacity-85 max-[479px]:w-full"
              >
                <Camera className="size-4" aria-hidden /> Follow {siteConfig.instagram.handle}
              </a>
              <Link
                href="/pages/collabs"
                className="inline-flex h-[52px] items-center justify-center gap-2 rounded-xl border border-black px-6 font-medium max-[479px]:w-full"
              >
                <Handshake className="size-4" aria-hidden /> Work with us
              </Link>
            </div>
          </Reveal>
        </div>
      </section>

      <ProductRail top="Bestsellers" bottom="start here" products={bestsellers()} link={{ label: "Shop all bestsellers", href: "/collections/bestsellers" }} className="bg-cloud-soft" />
    </>
  )
}
