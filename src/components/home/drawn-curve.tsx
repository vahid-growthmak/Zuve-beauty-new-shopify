"use client"

import { motion } from "motion/react"

import { EASE_OUT } from "@/components/motion/reveal"

/** The thin hand-drawn arc beside the promise heading; draws itself in view. */
export function DrawnCurve({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 420 430" fill="none" aria-hidden className={className}>
      <motion.path
        d="M2 18C150 -14 330 6 396 120C440 196 410 330 336 414"
        stroke="currentColor"
        strokeWidth="1"
        initial={{ pathLength: 0 }}
        whileInView={{ pathLength: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 2, ease: EASE_OUT }}
      />
      <motion.path
        d="M336 414L338 398M336 414L350 406"
        stroke="currentColor"
        strokeWidth="1"
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        transition={{ delay: 1.8, duration: 0.3 }}
      />
    </svg>
  )
}
