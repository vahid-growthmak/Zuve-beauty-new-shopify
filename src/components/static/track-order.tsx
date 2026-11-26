"use client"

import { PackageSearch } from "lucide-react"
import { useState } from "react"

/**
 * Tracking widget (sitemap 30.2). Opens Shiprocket's public tracking page for
 * the AWB in the shipping email. [CONFIRM] Swap for the Shiprocket tracking
 * API (order number + phone lookup) once credentials are available.
 */
export function TrackOrderForm() {
  const [awb, setAwb] = useState("")
  const clean = awb.replace(/\s+/g, "")

  return (
    <form
      className="rounded-lg bg-cloud p-6 md:p-10"
      onSubmit={(event) => {
        event.preventDefault()
        if (!clean) return
        window.open(`https://shiprocket.co/tracking/${encodeURIComponent(clean)}`, "_blank", "noopener,noreferrer")
      }}
    >
      <PackageSearch className="size-7" strokeWidth={1.5} aria-hidden />
      <h2 className="text-h2 mt-5 font-semibold">Where’s my order?</h2>
      <p className="mt-3 max-w-[34rem]">
        Enter the tracking number (AWB) from your shipping email or SMS. Tracking opens on our courier partner’s page.
      </p>
      <div className="mt-6 flex flex-col gap-3 sm:flex-row">
        <label className="flex-1">
          <span className="sr-only">Tracking number</span>
          <input
            value={awb}
            onChange={(e) => setAwb(e.target.value)}
            required
            placeholder="Tracking number (AWB)"
            autoComplete="off"
            className="h-14 w-full rounded-xl border border-black/20 bg-white px-4 text-base focus:border-black focus:outline-none"
          />
        </label>
        <button
          type="submit"
          className="inline-flex h-14 items-center justify-center rounded-xl bg-black px-7 font-medium text-white transition-opacity hover:opacity-85"
        >
          Track order
        </button>
      </div>
    </form>
  )
}
