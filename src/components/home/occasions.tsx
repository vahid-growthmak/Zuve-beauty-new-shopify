"use client"

import { AnimatePresence, motion } from "motion/react"
import Image from "next/image"
import Link from "next/link"
import { useState } from "react"

import { ArrowButton } from "@/components/arrow-button"
import { EASE_OUT, Reveal } from "@/components/motion/reveal"
import { SectionTitle } from "@/components/section-title"
import { occasions } from "@/content/home"

const items = occasions.items

/**
 * The template's orbit slider: the current photo inside an outlined ellipse,
 * the neighbours peeking in from the edges, joined by a thin line.
 */
export function Occasions() {
  const [index, setIndex] = useState(0)
  const current = items[index]
  const previous = items[(index - 1 + items.length) % items.length]
  const next = items[(index + 1) % items.length]
  const go = (step: 1 | -1) => setIndex((i) => (i + step + items.length) % items.length)

  return (
    <section className="overflow-hidden bg-cloud-soft py-16 md:py-20 lg:pt-[100px] lg:pb-[120px]">
      <Reveal className="px-gutter text-center">
        <SectionTitle top={occasions.top} bottom={occasions.bottom} align="center" />
        <Link href={occasions.link.href} className="text-link mt-2 text-lg lg:mt-6">
          {occasions.link.label}
        </Link>
      </Reveal>

      {/* Phones and tablets stack the orbit (ellipse, arrows, copy); desktop keeps the template layout. */}
      <div className="relative mt-10 md:mt-12 lg:mt-[150px] lg:h-[40rem]">
        {/* Thread connecting the side photos through the ellipse. */}
        <svg
          aria-hidden
          viewBox="0 0 1440 120"
          preserveAspectRatio="none"
          className="absolute top-[190px] left-0 hidden h-[110px] w-full lg:block"
          fill="none"
        >
          <path d="M60 10C260 40 420 90 590 96M850 96C1020 90 1180 40 1380 10" stroke="currentColor" strokeWidth="1" />
        </svg>

        <SidePhoto item={previous} side="left" />
        <SidePhoto item={next} side="right" />

        <div className="relative mx-auto h-[23rem] w-[15rem] min-[390px]:h-[26rem] min-[390px]:w-[16.5rem] md:h-[32rem] md:w-[21rem] lg:absolute lg:top-0 lg:left-1/2 lg:h-[40rem] lg:w-[28rem] lg:-translate-x-1/2">
          <div aria-hidden className="absolute inset-0 rounded-[50%] border border-black" />
          <div className="absolute top-[12%] left-1/2 aspect-[280/371] w-[62%] -translate-x-1/2">
            <AnimatePresence mode="popLayout" initial={false}>
              <motion.div
                key={current.name}
                initial={{ opacity: 0, rotate: 4, y: 20 }}
                animate={{ opacity: 1, rotate: -2, y: 0 }}
                exit={{ opacity: 0, rotate: -6, y: -10 }}
                transition={{ duration: 0.6, ease: EASE_OUT }}
                className="absolute inset-0 overflow-hidden rounded-lg"
              >
                <Image src={current.image} alt="" fill sizes="(min-width: 1024px) 280px, 200px" className="object-cover" />
              </motion.div>
            </AnimatePresence>
          </div>
        </div>

        <div className="px-gutter mt-6 flex justify-center gap-3 md:mt-8 lg:absolute lg:top-[354px] lg:left-[13.5%] lg:mt-0 lg:gap-2.5 lg:px-0">
          <ArrowButton direction="left" aria-label="Previous occasion" onClick={() => go(-1)} />
          <ArrowButton direction="right" aria-label="Next occasion" onClick={() => go(1)} />
        </div>

        <div aria-live="polite" className="px-gutter mx-auto mt-6 max-w-[28rem] text-center md:mt-8 lg:absolute lg:top-[440px] lg:left-[67.4%] lg:mx-0 lg:mt-0 lg:w-[26%] lg:max-w-none lg:px-0 lg:text-left">
          <AnimatePresence mode="wait" initial={false}>
            <motion.div
              key={current.name}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.4, ease: EASE_OUT }}
            >
              <h3 className="text-h2 normal-case">{current.name}</h3>
              <p className="mt-3 lg:mt-5">{current.text}</p>
              <Link href={current.href} className="text-link mt-1 lg:mt-5">
                {current.cta}
              </Link>
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </section>
  )
}

function SidePhoto({ item, side }: { item: (typeof items)[number]; side: "left" | "right" }) {
  return (
    <div
      aria-hidden
      className={
        side === "left"
          ? "absolute top-[63px] -left-[5.5%] hidden aspect-[187/252] w-[13%] rotate-[5deg] overflow-hidden rounded-lg lg:block"
          : "absolute top-[63px] -right-[5.5%] hidden aspect-[187/252] w-[13%] -rotate-[5deg] overflow-hidden rounded-lg lg:block"
      }
    >
      <AnimatePresence mode="popLayout" initial={false}>
        <motion.div
          key={item.name}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.5 }}
          className="absolute inset-0"
        >
          <Image src={item.image} alt="" fill sizes="13vw" className="object-cover" />
        </motion.div>
      </AnimatePresence>
    </div>
  )
}
