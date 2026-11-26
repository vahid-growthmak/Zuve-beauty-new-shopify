"use client"

import { CalendarDays } from "lucide-react"
import { useState } from "react"

import { policy } from "@/config/policies"

const DAY = 86_400_000

/** Steps back `days` business days (Mon–Sat; Sundays don't count) from a date. */
function subtractBusinessDays(date: Date, days: number) {
  const d = new Date(date)
  let left = days
  while (left > 0) {
    d.setTime(d.getTime() - DAY)
    if (d.getUTCDay() !== 0) left--
  }
  return d
}

const format = (d: Date) => d.toLocaleDateString("en-IN", { weekday: "short", day: "numeric", month: "long", timeZone: "UTC" })

// Worst case: slowest processing plus slowest delivery, plus one buffer day.
const metroDays = policy.processingDays[1] + policy.deliveryDays.metro[1] + 1
const otherDays = policy.processingDays[1] + policy.deliveryDays.other[1] + 1

/**
 * Delivery cut-off calendar (sitemap 9.4). Until the client sets per-festival
 * order-by dates each season, this works them out from the stated shipping
 * times for any event date the shopper picks.
 */
export function OrderByCalculator() {
  const [value, setValue] = useState("")
  const event = value ? new Date(`${value}T00:00:00Z`) : null

  return (
    <div className="grid gap-6 rounded-lg bg-black p-6 text-white md:grid-cols-2 md:gap-10 md:p-10">
      <div>
        <CalendarDays className="size-7" strokeWidth={1.5} aria-hidden />
        <h3 className="text-h2 mt-5 font-semibold">When’s the big day?</h3>
        <p className="mt-3 max-w-[30rem] text-white/80">
          Orders are processed in {policy.processing} and delivered in {policy.delivery}. Pick your date and we’ll tell you the last day to
          order, with a day to spare.
        </p>
        <label className="mt-6 block">
          <span className="text-sm text-white/70">Event date</span>
          <input
            type="date"
            value={value}
            onChange={(e) => setValue(e.target.value)}
            className="mt-2 block h-14 w-full rounded-xl border border-white/30 bg-transparent px-4 text-base text-white [color-scheme:dark] sm:max-w-[18rem]"
          />
        </label>
      </div>
      <dl aria-live="polite" className="grid content-end gap-3">
        {[
          { label: "Metro cities", days: metroDays },
          { label: "Rest of India", days: otherDays },
        ].map((row) => (
          <div key={row.label} className="rounded-lg bg-white/10 p-5">
            <dt className="text-sm text-white/70">{row.label}: order by</dt>
            <dd className="mt-1 text-2xl font-medium">
              {event ? format(subtractBusinessDays(event, row.days)) : `${row.days} business days before`}
            </dd>
          </div>
        ))}
        <p className="text-sm text-white/60">Estimates only. Courier delays can happen around festivals, so earlier is always safer.</p>
      </dl>
    </div>
  )
}
