"use client"

import { useRef } from "react"

import { ArrowButton } from "@/components/arrow-button"
import { cn } from "@/lib/utils"

/**
 * Horizontal, swipeable track with the template's arrow pair beside the title.
 * Arrows move by one card; touch and trackpads scroll natively with snapping.
 * The title shrinks and wraps so the arrows never get pushed off-screen.
 */
export function Carousel({
  title,
  label,
  children,
  footer,
  className,
  trackClassName,
}: {
  title: React.ReactNode
  label: string
  children: React.ReactNode
  footer?: React.ReactNode
  className?: string
  trackClassName?: string
}) {
  const track = useRef<HTMLDivElement>(null)

  function move(direction: 1 | -1) {
    const el = track.current
    if (!el) return
    const card = el.firstElementChild as HTMLElement | null
    const gap = parseFloat(getComputedStyle(el).columnGap) || 0
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches
    el.scrollBy({ left: direction * ((card?.offsetWidth ?? el.clientWidth * 0.8) + gap), behavior: reduce ? "auto" : "smooth" })
  }

  return (
    <div className={cn("min-w-0", className)}>
      {/* On narrow phones the arrows wrap under a long title rather than squeezing it mid-word. */}
      <div className="flex flex-wrap items-end justify-between gap-x-4 gap-y-3 md:gap-x-6">
        <div className="max-w-full min-w-0 flex-auto">{title}</div>
        <div className="ml-auto flex shrink-0 gap-2 pb-1 md:gap-2.5">
          <ArrowButton direction="left" aria-label={`Previous ${label}`} onClick={() => move(-1)} />
          <ArrowButton direction="right" aria-label={`Next ${label}`} onClick={() => move(1)} />
        </div>
      </div>
      <div
        ref={track}
        role="region"
        aria-label={label}
        tabIndex={0}
        className={cn(
          "flex snap-x snap-mandatory gap-3 overflow-x-auto overscroll-x-contain outline-none [scrollbar-width:none] [&::-webkit-scrollbar]:hidden",
          trackClassName,
        )}
      >
        {children}
      </div>
      {footer}
    </div>
  )
}
