"use client"

import { useMediaQuery, usePrefersReducedMotion } from "@/lib/use-media-query"

/**
 * The ZUVĒ intro film. Not loaded on phones (no 1080p autoplay on mobile,
 * Report 1 Z-15) or for visitors who prefer reduced motion: they keep the poster.
 */
export function HeroVideo({ poster }: { poster: string }) {
  const desktop = useMediaQuery("(min-width: 768px)")
  const reduceMotion = usePrefersReducedMotion()
  if (!desktop || reduceMotion) return null

  return (
    <video
      aria-hidden
      autoPlay
      muted
      loop
      playsInline
      preload="metadata"
      poster={poster}
      className="absolute inset-0 size-full object-cover"
    >
      <source src="/video/zuve-intro.mp4" type="video/mp4" />
    </video>
  )
}
