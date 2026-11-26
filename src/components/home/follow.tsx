"use client"

import { motion, useScroll, useTransform } from "motion/react"
import Image from "next/image"
import Link from "next/link"
import { useRef } from "react"

import { Reveal } from "@/components/motion/reveal"
import { SectionTitle } from "@/components/section-title"
import { siteConfig } from "@/config/site"
import { follow } from "@/content/home"
import { cn } from "@/lib/utils"

// Desktop: seven tiles, small ones stepping down and up around a large centre tile.
const tiles = [
  "w-[13vw] mt-[5.9vw]",
  "w-[13vw] mt-[10.8vw]",
  "w-[13vw] mt-[5.9vw]",
  "w-[27vw] aspect-[389/467]!",
  "w-[13vw] mt-[5.9vw]",
  "w-[13vw] mt-[10.8vw]",
  "w-[13vw] mt-[5.9vw]",
]

/**
 * Instagram / Shop the Feed (sitemap 1.15). Desktop keeps the template's
 * staggered strip that drifts sideways on scroll; phones and tablets get a
 * swipeable row that stays inside the screen.
 */
export function Follow() {
  const ref = useRef<HTMLDivElement>(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] })
  const x = useTransform(scrollYProgress, [0, 1], ["4vw", "-4vw"])

  return (
    <section className="overflow-hidden bg-cloud-soft py-16 md:py-20 lg:py-[100px]">
      <Reveal className="px-gutter text-center">
        <a href={siteConfig.instagram.href} target="_blank" rel="noopener" className="block">
          <SectionTitle top={follow.top} bottom={siteConfig.instagram.handle} align="center" />
        </a>
        <Link href={follow.link.href} className="text-link mt-2 text-lg lg:mt-6">
          {follow.link.label}
        </Link>
      </Reveal>

      <ul
        aria-label="Instagram photos"
        className="mt-8 flex snap-x snap-mandatory gap-3 overflow-x-auto overscroll-x-contain px-[var(--gutter)] [scroll-padding-inline:var(--gutter)] [scrollbar-width:none] md:mt-12 lg:hidden [&::-webkit-scrollbar]:hidden"
      >
        {follow.images.map((image) => (
          <li key={image.src} className="relative aspect-[187/224] w-[44vw] shrink-0 snap-start overflow-hidden rounded-lg sm:w-[30vw] md:w-[24vw]">
            <Image src={image.src} alt={image.alt} fill sizes="(min-width: 768px) 24vw, (min-width: 640px) 30vw, 44vw" className="object-cover" />
          </li>
        ))}
      </ul>

      <div ref={ref} className="mt-[100px] flex justify-center max-lg:hidden">
        <motion.ul style={{ x }} className="flex shrink-0 items-start gap-[15px]">
          {follow.images.map((image, i) => (
            <li key={image.src} className={cn("relative aspect-[187/224] shrink-0 overflow-hidden rounded-lg", tiles[i])}>
              <Image src={image.src} alt={image.alt} fill sizes={i === 3 ? "27vw" : "13vw"} className="object-cover" />
            </li>
          ))}
        </motion.ul>
      </div>
    </section>
  )
}
