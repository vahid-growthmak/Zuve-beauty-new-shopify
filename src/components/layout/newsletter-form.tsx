"use client"

import { useState } from "react"

import { siteConfig } from "@/config/site"
import { cn } from "@/lib/utils"

// The WhatsApp and email platforms are still to be chosen (sitemap Decision 5),
// so the form doesn't store anything yet and says so instead of faking success.
export function NewsletterForm({ tone = "dark", className }: { tone?: "dark" | "light"; className?: string }) {
  const [submitted, setSubmitted] = useState(false)
  const dark = tone === "dark"

  return (
    <form
      className={className}
      onSubmit={(event) => {
        event.preventDefault()
        setSubmitted(true)
      }}
    >
      <div className="flex items-end gap-4">
        <label className="flex-1">
          <span className="sr-only">Your email</span>
          <input
            type="email"
            required
            autoComplete="email"
            placeholder="Your email"
            className={cn(
              "h-12 w-full border-b bg-transparent text-lg outline-none",
              dark
                ? "border-white/80 text-white placeholder:text-white/80 focus:border-white"
                : "border-black/60 text-black placeholder:text-mist focus:border-black",
            )}
          />
        </label>
        <button
          type="submit"
          className={cn(
            "h-12 shrink-0 border-b text-lg transition-opacity hover:opacity-70 lg:text-xl",
            dark ? "border-white" : "border-black",
          )}
        >
          Submit
        </button>
      </div>
      <p aria-live="polite" className={cn("mt-3 min-h-5 text-sm", dark ? "text-white/70" : "text-mist")}>
        {submitted &&
          `Email sign-ups open soon. Until then, follow ${siteConfig.instagram.handle} for new drops.`}
      </p>
    </form>
  )
}
