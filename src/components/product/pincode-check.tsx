"use client"

import { Truck } from "lucide-react"
import { useState } from "react"

import { policy } from "@/config/policies"
import { cn } from "@/lib/utils"

// Delivery estimate (sitemap 14.6). Until the Shiprocket serviceability API is
// connected, dates are worked out from the stated shipping times: processing
// 1–2 business days, then 4–5 days to metros and 4–7 elsewhere.
// Swap `estimate` for the API call; show nothing if it fails (Z-05).

const METRO_PREFIXES = ["110", "400", "560", "600", "700", "500"] // Delhi, Mumbai, Bengaluru, Chennai, Kolkata, Hyderabad

function addBusinessDays(from: Date, days: number) {
  const date = new Date(from)
  let added = 0
  while (added < days) {
    date.setDate(date.getDate() + 1)
    if (date.getDay() !== 0) added++ // Couriers deliver Monday to Saturday.
  }
  return date
}

function estimate(pincode: string) {
  const metro = METRO_PREFIXES.some((prefix) => pincode.startsWith(prefix))
  const [shipMin, shipMax] = metro ? policy.deliveryDays.metro : policy.deliveryDays.other
  const [procMin, procMax] = policy.processingDays
  const today = new Date()
  const format = (d: Date) => d.toLocaleDateString("en-IN", { weekday: "short", day: "numeric", month: "short" })
  return { metro, from: format(addBusinessDays(today, procMin + shipMin)), to: format(addBusinessDays(today, procMax + shipMax)) }
}

export function PincodeCheck({ className }: { className?: string }) {
  const [pincode, setPincode] = useState("")
  const [result, setResult] = useState<ReturnType<typeof estimate> | null>(null)
  const [error, setError] = useState("")

  return (
    <div className={cn("rounded-lg bg-cloud-soft p-5", className)}>
      <p className="flex items-center gap-2 font-semibold">
        <Truck className="size-5" strokeWidth={1.5} aria-hidden /> When will it arrive?
      </p>
      <form
        className="mt-3 flex gap-2"
        onSubmit={(event) => {
          event.preventDefault()
          if (!/^[1-9][0-9]{5}$/.test(pincode)) {
            setResult(null)
            setError("Enter a valid 6-digit pincode.")
            return
          }
          setError("")
          setResult(estimate(pincode))
        }}
      >
        <label className="flex-1">
          <span className="sr-only">Pincode</span>
          <input
            inputMode="numeric"
            autoComplete="postal-code"
            maxLength={6}
            placeholder="Enter pincode"
            value={pincode}
            onChange={(event) => setPincode(event.target.value.replace(/\D/g, ""))}
            className="h-12 w-full rounded-xl border border-black/30 bg-white px-4 outline-none focus:border-black"
          />
        </label>
        <button type="submit" className="h-12 shrink-0 rounded-xl border border-black px-5 font-medium transition-colors hover:bg-black hover:text-white">
          Check
        </button>
      </form>
      <div aria-live="polite" className="mt-2 text-sm">
        {error && <p className="text-destructive">{error}</p>}
        {result && (
          <p>
            Estimated delivery <strong className="font-semibold">{result.from} – {result.to}</strong>
            <span className="block text-mist">
              {result.metro ? "Metro delivery. " : ""}Estimated from our usual shipping times; your exact date is
              confirmed when your order ships.
            </span>
          </p>
        )}
      </div>
    </div>
  )
}
