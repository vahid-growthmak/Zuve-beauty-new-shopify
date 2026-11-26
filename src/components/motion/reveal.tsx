"use client"

import { motion, useScroll, useTransform } from "motion/react"
import { useRef } from "react"

import { useMediaQuery } from "@/lib/use-media-query"

/** Soft ease-out used by the template's appear effects. */
export const EASE_OUT = [0.12, 0.23, 0.5, 1] as const

type RevealProps = {
  children: React.ReactNode
  className?: string
  x?: number
  y?: number
  delay?: number
  duration?: number
  /** "view" animates when scrolled into view; "load" animates on mount. */
  trigger?: "view" | "load"
}

/** Fades a block in from an offset (template default: 60px below). */
export function Reveal({
  children,
  className,
  x = 0,
  y = 60,
  delay = 0,
  duration = 0.9,
  trigger = "view",
}: RevealProps) {
  const hidden = { opacity: 0, x, y }
  const shown = { opacity: 1, x: 0, y: 0 }

  return (
    <motion.div
      className={className}
      initial={hidden}
      {...(trigger === "load"
        ? { animate: shown }
        : { whileInView: shown, viewport: { once: true, margin: "0px 0px -10% 0px" } })}
      transition={{ duration, delay, ease: EASE_OUT }}
    >
      {children}
    </motion.div>
  )
}

/**
 * Moves its children vertically while the block crosses the viewport.
 * `distance` is the total travel in px: positive drifts up, negative drifts down.
 * Desktop only: on stacked mobile and tablet layouts parallax knocks cards out
 * of line with their neighbours.
 */
export function Parallax({
  children,
  className,
  distance = 120,
}: {
  children: React.ReactNode
  className?: string
  distance?: number
}) {
  const ref = useRef<HTMLDivElement>(null)
  const desktop = useMediaQuery("(min-width: 1024px)")
  const travel = desktop ? distance : 0
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] })
  const y = useTransform(scrollYProgress, [0, 1], [travel / 2, -travel / 2])

  return (
    <motion.div ref={ref} className={className} style={{ y }}>
      {children}
    </motion.div>
  )
}
