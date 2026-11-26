"use client"

import { ArrowRight, ChevronDown, Menu, X } from "lucide-react"
import { AnimatePresence, motion } from "motion/react"
import Link from "next/link"
import { useEffect, useRef, useState } from "react"

import { Logo } from "@/components/brand/logo"
import { EASE_OUT } from "@/components/motion/reveal"
import { mainNav, siteConfig } from "@/config/site"

/**
 * Full-screen navigation drawer for phones and tablets. Locks page scroll,
 * closes on Escape, returns focus to the menu button, and keeps the CTA
 * pinned at the bottom clear of the home indicator.
 */
export function MobileMenu() {
  const [open, setOpen] = useState(false)
  const openerRef = useRef<HTMLButtonElement>(null)
  const closeRef = useRef<HTMLButtonElement>(null)
  const close = () => setOpen(false)

  useEffect(() => {
    if (!open) return
    const { body } = document
    const previousOverflow = body.style.overflow
    body.style.overflow = "hidden"
    closeRef.current?.focus()
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpen(false)
    }
    window.addEventListener("keydown", onKey)
    const opener = openerRef.current
    return () => {
      body.style.overflow = previousOverflow
      window.removeEventListener("keydown", onKey)
      opener?.focus()
    }
  }, [open])

  return (
    <>
      <button
        ref={openerRef}
        type="button"
        aria-label="Open menu"
        aria-expanded={open}
        onClick={() => setOpen(true)}
        className="grid size-12 place-items-center lg:hidden"
      >
        <Menu className="size-7" strokeWidth={1.5} aria-hidden />
      </button>

      <AnimatePresence>
        {open && (
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-label="Menu"
            initial={{ opacity: 0, x: "8%" }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: "8%" }}
            transition={{ duration: 0.3, ease: EASE_OUT }}
            className="fixed inset-0 z-[100] flex h-dvh flex-col bg-black/95 pt-[env(safe-area-inset-top)] text-white backdrop-blur-xl lg:hidden"
          >
            <div className="px-gutter flex h-16 shrink-0 items-center justify-between">
              <Logo tone="light" className="size-12" />
              <button
                ref={closeRef}
                type="button"
                aria-label="Close menu"
                onClick={close}
                className="grid size-12 place-items-center"
              >
                <X className="size-7" strokeWidth={1.5} aria-hidden />
              </button>
            </div>

            <nav aria-label="Mobile" className="px-gutter mt-4 flex-1 overflow-y-auto overscroll-contain pb-6">
              <ul className="divide-y divide-white/15 border-y border-white/15">
                {mainNav.map((item) =>
                  item.groups ? (
                    <li key={item.href}>
                      <details className="group">
                        <summary className="text-h2 flex min-h-14 cursor-pointer list-none items-center justify-between gap-4 py-3 [&::-webkit-details-marker]:hidden">
                          {item.title}
                          <ChevronDown className="size-6 shrink-0 transition-transform group-open:rotate-180" aria-hidden />
                        </summary>
                        <div className="space-y-6 pb-6">
                          <Link href={item.href} onClick={close} className="text-link gap-2 text-lg">
                            All {item.title.toLowerCase()} <ArrowRight className="size-4" aria-hidden />
                          </Link>
                          {item.groups.map((group) => (
                            <div key={group.title}>
                              <p className="text-sm font-semibold text-white/60 uppercase">{group.title}</p>
                              <ul className="mt-1 grid grid-cols-1 gap-x-4 min-[400px]:grid-cols-2">
                                {group.items.map((link) => (
                                  <li key={link.href}>
                                    <Link href={link.href} onClick={close} className="flex min-h-12 items-center text-lg">
                                      {link.title}
                                    </Link>
                                  </li>
                                ))}
                              </ul>
                            </div>
                          ))}
                        </div>
                      </details>
                    </li>
                  ) : (
                    <li key={item.href}>
                      <Link href={item.href} onClick={close} className="text-h2 flex min-h-14 items-center py-3">
                        {item.title}
                      </Link>
                    </li>
                  ),
                )}
              </ul>
            </nav>

            <div className="px-gutter shrink-0 space-y-3 border-t border-white/15 pt-4 pb-[max(1rem,env(safe-area-inset-bottom))]">
              <Link
                href="/collections/bestsellers"
                onClick={close}
                className="flex h-[52px] w-full items-center justify-center gap-2 rounded-xl bg-white px-6 font-medium text-black"
              >
                Shop Bestsellers <ArrowRight className="size-4" aria-hidden />
              </Link>
              <a href={`mailto:${siteConfig.email}`} className="flex min-h-12 items-center justify-center text-sm text-white/70">
                {siteConfig.email}
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}
