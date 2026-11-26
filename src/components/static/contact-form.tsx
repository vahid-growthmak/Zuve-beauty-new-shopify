"use client"

import { Send } from "lucide-react"
import { useState } from "react"

import { siteConfig } from "@/config/site"

const topics = ["Order or delivery", "Damaged or wrong set", "Sizing help", "Bulk or bridal order", "Something else"]

const field =
  "mt-2 block w-full rounded-xl border border-black/20 bg-white px-4 text-base transition-colors focus:border-black focus:outline-none"

/**
 * Contact form (sitemap 29.3). There's no form backend yet, so it opens the
 * shopper's email app with everything filled in. [CONFIRM] Swap for a real
 * endpoint with Cloudflare Turnstile spam protection when one is chosen.
 */
export function ContactForm() {
  const [sent, setSent] = useState(false)

  return (
    <form
      className="grid gap-5"
      onSubmit={(event) => {
        event.preventDefault()
        const data = new FormData(event.currentTarget)
        const order = String(data.get("order") || "").trim()
        const subject = `${data.get("topic")}${order ? ` (order ${order})` : ""}`
        const body = [
          String(data.get("message") || ""),
          "",
          `Name: ${data.get("name")}`,
          `Email: ${data.get("email")}`,
          ...(order ? [`Order number: ${order}`] : []),
        ].join("\n")
        window.location.href = `mailto:${siteConfig.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`
        setSent(true)
      }}
    >
      <div className="grid gap-5 sm:grid-cols-2">
        <label className="block">
          <span className="text-sm text-mist">Name</span>
          <input name="name" required autoComplete="name" className={`${field} h-14`} />
        </label>
        <label className="block">
          <span className="text-sm text-mist">Email</span>
          <input name="email" type="email" required autoComplete="email" className={`${field} h-14`} />
        </label>
      </div>
      <div className="grid gap-5 sm:grid-cols-2">
        <label className="block">
          <span className="text-sm text-mist">Order number (optional)</span>
          <input name="order" inputMode="numeric" placeholder="#1001" className={`${field} h-14`} />
        </label>
        <label className="block">
          <span className="text-sm text-mist">Topic</span>
          <select name="topic" className={`${field} h-14 appearance-none`} defaultValue={topics[0]}>
            {topics.map((topic) => (
              <option key={topic}>{topic}</option>
            ))}
          </select>
        </label>
      </div>
      <label className="block">
        <span className="text-sm text-mist">Message</span>
        <textarea name="message" required rows={5} className={`${field} py-3`} />
      </label>
      <p className="text-sm text-mist">
        For a damaged or wrong set, add your unboxing video when your email app opens. We only use your details to reply.
      </p>
      <button
        type="submit"
        className="inline-flex h-[52px] w-fit items-center justify-center gap-2 rounded-xl bg-black px-7 font-medium text-white transition-opacity hover:opacity-85 max-[479px]:w-full"
      >
        <Send className="size-4" aria-hidden /> Send message
      </button>
      <p aria-live="polite" className="text-sm">
        {sent && `Your email app should open with the message ready. If it doesn’t, write to ${siteConfig.email}.`}
      </p>
    </form>
  )
}
