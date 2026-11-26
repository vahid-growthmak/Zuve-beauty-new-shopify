import { ArrowRight } from "lucide-react"
import Image from "next/image"
import Link from "next/link"

import { Reveal } from "@/components/motion/reveal"
import { bundle } from "@/content/home"

/**
 * Bundle offer (sitemap 1.10) in the template's pinned full-bleed band: the
 * photo stays put while the copy scrolls over it.
 */
export function BundleBand() {
  return (
    <section className="relative text-white">
      <div aria-hidden className="absolute inset-0">
        <div className="sticky top-0 h-svh overflow-hidden">
          <Image src={bundle.image.src} alt="" fill sizes="100vw" className="object-cover" />
          <div className="absolute inset-0 bg-black/45" />
        </div>
      </div>

      <div className="px-gutter relative py-16 md:py-20 lg:pt-[110px] lg:pb-[100px]">
        <div className="lg:grid lg:grid-cols-12">
          <Reveal y={30} className="max-w-[20rem] lg:col-span-3 lg:col-start-10 lg:max-w-none">
            <p>{bundle.aside}</p>
          </Reveal>
        </div>

        <Reveal>
          <h2 className="text-band mt-8 lg:-mt-6">
            {bundle.lines.map((line) => (
              <span key={line} className="block">
                {line}
              </span>
            ))}
          </h2>
        </Reveal>
        <Reveal delay={0.1}>
          <p className="text-h3 mt-6 max-w-[12ch] md:mt-8 lg:mt-[50px]">{bundle.statement}</p>
          <Link
            href={bundle.cta.href}
            className="mt-6 inline-flex h-[52px] items-center justify-center gap-2 rounded-xl bg-white px-6 font-medium text-black transition-opacity hover:opacity-85 max-[479px]:w-full lg:mt-8 lg:h-auto lg:py-3.5 lg:text-lg lg:font-normal"
          >
            {bundle.cta.label} <ArrowRight className="size-4" aria-hidden />
          </Link>
        </Reveal>

        <Reveal className="mt-16 md:mt-24 lg:mt-[30vh] lg:ml-[51%] lg:max-w-[26rem]">
          <p className="text-h3 uppercase">
            {bundle.feature.before} <span className="text-serif-lg normal-case">{bundle.feature.italic}</span>{" "}
            {bundle.feature.after}
          </p>
          <p className="mt-4 lg:mt-8">{bundle.feature.text}</p>
        </Reveal>

        <Reveal className="mt-16 flex flex-col gap-2 md:mt-24 md:flex-row md:items-end md:justify-between md:gap-8 lg:mt-[20vh]">
          <p className="text-h3">
            <span className="text-serif-lg">{bundle.closing.italic}</span> {bundle.closing.rest}
          </p>
          <Link href={bundle.cta.href} className="text-link text-lead w-fit">
            Pick your two sets
          </Link>
        </Reveal>
      </div>
    </section>
  )
}
