"use client"

import { useSyncExternalStore } from "react"

const subscribe = () => () => {}

// The clock can't be read while prerendering under Cache Components, so the
// year is filled in on the client after hydration.
export function CurrentYear() {
  const year = useSyncExternalStore(subscribe, () => new Date().getFullYear(), () => null)
  return <>{year}</>
}
