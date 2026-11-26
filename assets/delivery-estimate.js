/*
 * <delivery-estimate>: estimated delivery dates by pincode (sitemap 14.6, city
 * pages). Until the Shiprocket serviceability API is connected, dates come from
 * the stated shipping times in Theme settings (window.Zuve.policy): processing
 * days, then metro or other delivery days. Couriers deliver Monday to Saturday.
 * Swap estimate() for the API call; show nothing if it fails (Z-05).
 */
(() => {
  if (customElements.get("delivery-estimate")) return

  const addBusinessDays = (from, days) => {
    const date = new Date(from)
    let added = 0
    while (added < days) {
      date.setDate(date.getDate() + 1)
      if (date.getDay() !== 0) added++
    }
    return date
  }

  const estimate = (pincode) => {
    const policy = (window.Zuve && window.Zuve.policy) || {}
    const prefixes = (policy.metroPrefixes || []).filter(Boolean)
    const metro = prefixes.some((prefix) => pincode.startsWith(prefix))
    const [shipMin, shipMax] = metro ? policy.metroDays || [4, 5] : policy.otherDays || [4, 7]
    const [procMin, procMax] = policy.processingDays || [1, 2]
    const today = new Date()
    const format = (d) => d.toLocaleDateString("en-IN", { weekday: "short", day: "numeric", month: "short" })
    return {
      metro,
      from: format(addBusinessDays(today, procMin + shipMin)),
      to: format(addBusinessDays(today, procMax + shipMax)),
    }
  }

  class DeliveryEstimate extends HTMLElement {
    connectedCallback() {
      this.input = this.querySelector('input[name="pincode"]')
      this.output = this.querySelector("[data-result]")
      this.input?.addEventListener("input", () => {
        this.input.value = this.input.value.replace(/\D/g, "").slice(0, 6)
      })
      this.querySelector("form")?.addEventListener("submit", (event) => {
        event.preventDefault()
        this.check()
      })
    }

    check() {
      const pincode = this.input.value
      this.output.textContent = ""
      if (!/^[1-9][0-9]{5}$/.test(pincode)) {
        const error = document.createElement("p")
        error.className = "text-destructive"
        error.textContent = this.dataset.error || "Enter a valid 6-digit pincode."
        this.output.append(error)
        return
      }
      const result = estimate(pincode)
      const line = document.createElement("p")
      const strong = document.createElement("strong")
      strong.className = "font-semibold"
      strong.textContent = `${result.from} – ${result.to}`
      const note = document.createElement("span")
      note.className = "block text-mist"
      note.textContent = `${result.metro ? this.dataset.metroNote || "" : ""}${this.dataset.note || ""}`
      line.append("Estimated delivery ", strong, note)
      this.output.append(line)
    }
  }

  customElements.define("delivery-estimate", DeliveryEstimate)
})()
