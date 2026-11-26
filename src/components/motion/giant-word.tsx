"use client"

import { motion, type Variants } from "motion/react"
import { useEffect, useRef, useState } from "react"

import { EASE_OUT } from "@/components/motion/reveal"
import { cn } from "@/lib/utils"

const letter: Variants = {
  hidden: { opacity: 0, y: "45%" },
  shown: { opacity: 1, y: "0%", transition: { duration: 1, ease: EASE_OUT } },
}

/**
 * One line of oversized type that always spans its container's full width,
 * like the template's "ORGANIC". Letters rise in one by one.
 * `estimate` is the text's width in em, used until the real width is measured.
 */
export function GiantWord({
  text,
  className,
  estimate,
  trigger = "view",
  delay = 0,
  as: Tag = "p",
}: {
  text: string
  className?: string
  estimate: number
  trigger?: "view" | "load"
  delay?: number
  as?: "h1" | "h2" | "p"
}) {
  const measureRef = useRef<HTMLSpanElement>(null)
  const [widthEm, setWidthEm] = useState(estimate)

  useEffect(() => {
    const node = measureRef.current
    if (!node) return
    // Re-measure when the web font swaps in and changes the glyph widths.
    const observer = new ResizeObserver(() => {
      const fontSize = parseFloat(getComputedStyle(node).fontSize)
      setWidthEm(node.getBoundingClientRect().width / fontSize)
    })
    observer.observe(node)
    return () => observer.disconnect()
  }, [])

  const MotionTag = motion[Tag]

  return (
    <div className="relative [container-type:inline-size]">
      {/* Hidden copy at a fixed size, used only to measure the word. */}
      <span aria-hidden className="pointer-events-none invisible absolute top-0 left-0 size-0 overflow-hidden">
        <span ref={measureRef} className={cn("text-giant inline-block text-[100px] whitespace-pre", className)}>
          {text}
        </span>
      </span>
      <MotionTag
        aria-label={text}
        className={cn("text-giant whitespace-pre", className)}
        style={{ fontSize: `${100 / widthEm}cqw` }}
        initial="hidden"
        {...(trigger === "load"
          ? { animate: "shown" }
          : { whileInView: "shown", viewport: { once: true, margin: "0px 0px -5% 0px" } })}
        variants={{ hidden: {}, shown: { transition: { delayChildren: delay, staggerChildren: 0.06 } } }}
      >
        {[...text].map((char, i) => (
          <motion.span key={i} aria-hidden className="inline-block" variants={letter}>
            {char === " " ? " " : char}
          </motion.span>
        ))}
      </MotionTag>
    </div>
  )
}
