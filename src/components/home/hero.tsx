import { ArrowRight } from "lucide-react"
import Image from "next/image"
import Link from "next/link"

import { HeroVideo } from "@/components/home/hero-video"
import { GiantWord } from "@/components/motion/giant-word"
import { Reveal } from "@/components/motion/reveal"
import { hero } from "@/content/home"

/**
 * Hero (sitemap 1.2). Sticky, so the next section slides up over it like a
 * curtain (the template's hero behaviour). One H1, one solid CTA, one text
 * link. The poster paints first; the film only plays on larger screens.
 */
export function Hero() {
  return (
    <section className="sticky top-0 h-svh min-h-[34rem] overflow-hidden bg-black text-white lg:min-h-[36rem]">
      <Image src={hero.poster} alt="" fill priority sizes="100vw" className="object-cover" />
      <HeroVideo poster={hero.poster} />
      <div aria-hidden className="absolute inset-0 bg-gradient-to-b from-black/40 via-black/20 to-black/55" />

      <div className="px-gutter absolute inset-x-0 bottom-0 pb-4 md:pb-[1.5vw]">
        <Reveal trigger="load" delay={0.4} y={30}>
          {/* Phones and tablets get a larger H1; desktop keeps the template sizes. */}
          <h1>
            <span className="text-h2 block max-lg:text-[2rem] max-lg:leading-none md:max-lg:text-[2.75rem]">
              {hero.heading.first}
            </span>
            <span className="text-serif-lg block max-lg:text-[2.375rem] md:max-lg:text-[3.25rem]">
              {hero.heading.second}
            </span>
          </h1>
          <p className="text-lead mt-3 max-w-[30rem] lg:mt-4">{hero.promise}</p>
          <div className="mt-5 flex flex-col gap-1 min-[480px]:flex-row min-[480px]:items-center min-[480px]:gap-6 lg:mt-6">
            <Link
              href={hero.primary.href}
              className="inline-flex h-[52px] items-center justify-center gap-2 rounded-xl bg-white px-6 font-medium text-black transition-opacity hover:opacity-85 max-[479px]:w-full lg:h-auto lg:py-3.5 lg:text-lg lg:font-normal"
            >
              {hero.primary.label} <ArrowRight className="size-4" aria-hidden />
            </Link>
            <Link href={hero.secondary.href} className="text-link text-lead max-[479px]:justify-center">
              {hero.secondary.label}
            </Link>
          </div>
        </Reveal>
        <GiantWord text={hero.word} trigger="load" delay={0.1} estimate={7.1} className="mt-4 md:mt-8" />
      </div>
    </section>
  )
}
