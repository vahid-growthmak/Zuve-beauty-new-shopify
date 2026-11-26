"use client"

import { AnimatePresence, motion } from "motion/react"
import Image from "next/image"
import { useState } from "react"

import { EASE_OUT } from "@/components/motion/reveal"
import { cn } from "@/lib/utils"

/**
 * Media gallery (sitemap 14.3). Phones get a swipeable track with a counter so
 * the buy box stays in the first screen (Report 1 Z-09); larger screens get
 * the main photo with a thumbnail strip.
 */
export function ProductGallery({ images, name, className }: { images: string[]; name: string; className?: string }) {
  const [active, setActive] = useState(0)
  const [swiped, setSwiped] = useState(0)
  const alt = (i: number) => `${name} press-on nails, photo ${i + 1} of ${images.length}`

  return (
    <div className={className}>
      {/* Phones: swipe through every photo. */}
      <div className="relative lg:hidden">
        <ul
          aria-label={`${name} photos`}
          onScroll={(event) => {
            const el = event.currentTarget
            setSwiped(Math.round(el.scrollLeft / el.clientWidth))
          }}
          className="flex snap-x snap-mandatory overflow-x-auto rounded-lg [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
        >
          {images.map((src, i) => (
            <li key={src} className="relative aspect-[5/4] w-full shrink-0 snap-center bg-cloud short:aspect-[16/10] shorter:aspect-[2/1]">
              <Image src={src} alt={alt(i)} fill priority={i === 0} sizes="100vw" className="object-cover" />
            </li>
          ))}
        </ul>
        <span
          aria-hidden
          className="absolute right-3 bottom-3 rounded-full bg-white/90 px-3 py-1 text-sm tabular-nums"
        >
          {swiped + 1} / {images.length}
        </span>
      </div>

      {/* Larger screens: main photo plus thumbnails. */}
      <div className="max-lg:hidden">
        <div className="relative aspect-[4/5] overflow-hidden rounded-lg bg-cloud">
          <AnimatePresence mode="popLayout" initial={false}>
            <motion.div
              key={images[active]}
              initial={{ opacity: 0, scale: 1.04 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.6, ease: EASE_OUT }}
              className="absolute inset-0"
            >
              <Image src={images[active]} alt={alt(active)} fill priority={active === 0} sizes="55vw" className="object-cover" />
            </motion.div>
          </AnimatePresence>
        </div>
        <ul className="mt-3 grid grid-cols-5 gap-3">
          {images.map((src, i) => (
            <li key={src}>
              <button
                type="button"
                aria-label={`Show photo ${i + 1}`}
                aria-current={i === active}
                onClick={() => setActive(i)}
                className={cn(
                  "relative block aspect-square w-full overflow-hidden rounded-md bg-cloud transition-opacity",
                  i === active ? "ring-1 ring-black ring-offset-2" : "opacity-70 hover:opacity-100",
                )}
              >
                <Image src={src} alt="" fill sizes="11vw" className="object-cover" />
              </button>
            </li>
          ))}
        </ul>
      </div>
    </div>
  )
}
