"use client"

import { AnimatePresence, motion } from "motion/react"
import Image from "next/image"
import { useEffect, useState } from "react"

import { EASE_OUT } from "@/components/motion/reveal"
import { AddToBag } from "@/components/product/add-to-bag"

/** Bottom bar that appears once the main Add to bag button scrolls out of view. */
export function StickyBuyBar({
  slug,
  name,
  price,
  image,
  targetId,
}: {
  slug: string
  name: string
  price: string
  image: string
  targetId: string
}) {
  const [pastButton, setPastButton] = useState(false)
  const [footerInView, setFooterInView] = useState(false)
  const visible = pastButton && !footerInView

  useEffect(() => {
    const target = document.getElementById(targetId)
    const footer = document.querySelector("footer")
    if (!target) return
    const buttonObserver = new IntersectionObserver(([entry]) => {
      // Show only after the button has scrolled up past the top, not before it's reached.
      setPastButton(!entry.isIntersecting && entry.boundingClientRect.top < 0)
    })
    // Get out of the way of the footer's links and copyright line.
    const footerObserver = new IntersectionObserver(([entry]) => setFooterInView(entry.isIntersecting))
    buttonObserver.observe(target)
    if (footer) footerObserver.observe(footer)
    return () => {
      buttonObserver.disconnect()
      footerObserver.disconnect()
    }
  }, [targetId])

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          initial={{ y: "100%" }}
          animate={{ y: 0 }}
          exit={{ y: "100%" }}
          transition={{ duration: 0.4, ease: EASE_OUT }}
          // Sits above the mobile quick-links bar (h-16) on small screens.
          className="fixed inset-x-0 bottom-[calc(4rem+env(safe-area-inset-bottom))] z-40 border-t border-cloud bg-white/95 backdrop-blur lg:bottom-0"
        >
          <div className="px-gutter flex items-center gap-4 py-3">
            <div className="relative size-12 shrink-0 overflow-hidden rounded-md max-sm:hidden">
              <Image src={image} alt="" fill sizes="48px" className="object-cover" />
            </div>
            <p className="min-w-0 flex-1 max-sm:hidden">
              <span className="block truncate">{name}</span>
              <span className="text-sm whitespace-nowrap text-mist tabular-nums">{price}</span>
            </p>
            <div className="w-full sm:w-80">
              <AddToBag slug={slug} name={name} price={price} compact />
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
