"use client"

import { AnimatePresence, motion } from "motion/react"
import Link from "next/link"
import { useEffect, useState } from "react"

import { formatPrice, offers, policy } from "@/config/policies"
import { usePrefersReducedMotion } from "@/lib/use-media-query"

// Rotating announcement bar (sitemap 1.1, Report 1 §7.1): free-shipping
// threshold, COD and the active offer. Short copy on phones so every message
// fits on one line at 320px and the bar never changes height.
const messages = [
  {
    text: `Free shipping on orders from ${formatPrice(policy.freeShippingFrom)}`,
    short: `Free shipping from ${formatPrice(policy.freeShippingFrom)}`,
    href: "/policies/shipping-policy",
  },
  {
    text: `Cash on delivery available (${formatPrice(policy.codFee)} fee)`,
    short: `COD available · ${formatPrice(policy.codFee)} fee`,
    href: "/policies/shipping-policy",
  },
  { text: `${offers.firstOrder} when you join our list`, short: offers.firstOrder, href: "#signup" },
]

export function AnnouncementBar() {
  const [index, setIndex] = useState(0)
  const reduceMotion = usePrefersReducedMotion()

  useEffect(() => {
    if (reduceMotion) return
    const timer = setInterval(() => setIndex((i) => (i + 1) % messages.length), 4000)
    return () => clearInterval(timer)
  }, [reduceMotion])

  const message = messages[index]

  return (
    <div className="bg-black pt-[env(safe-area-inset-top)] text-white">
      <div className="relative flex h-10 items-center justify-center overflow-hidden px-4 text-center text-sm touch:h-12">
        <AnimatePresence mode="wait" initial={false}>
          <motion.div
            key={message.text}
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.35 }}
            className="flex h-full min-w-0 items-center"
          >
            <Link href={message.href} className="flex h-full items-center truncate hover:underline">
              <span className="sm:hidden">{message.short}</span>
              <span className="max-sm:hidden">{message.text}</span>
            </Link>
          </motion.div>
        </AnimatePresence>
        {/* All messages for screen readers, since the visible one rotates. */}
        <ul className="sr-only">
          {messages.map((m) => (
            <li key={m.text}>{m.text}</li>
          ))}
        </ul>
      </div>
    </div>
  )
}
