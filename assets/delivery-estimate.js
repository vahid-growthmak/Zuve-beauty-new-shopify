/*
 * <delivery-estimate>: delivery check by pincode (Product §3, the occasion
 * collection pages and the city pages).
 *
 * "Never a guessed date" (Collection §6, Product §3): until the Shiprocket
 * serviceability API is connected, the check validates the pincode and states
 * the shipping policy from Theme settings (window.Zuve.policy), with no
 * calendar date. To show the courier's real date, define
 *   window.Zuve.deliveryLookup = async (pincode) => ({ serviceable, date })
 * (for example from a Shiprocket app proxy). If it throws, the policy line shows.
 */
(() => {
  if (customElements.get("delivery-estimate")) return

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

    line(text, className = "") {
      const p = document.createElement("p")
      p.className = className
      p.textContent = text
      return p
    }

    async check() {
      const pincode = this.input.value
      this.output.textContent = ""
      if (!/^[1-9][0-9]{5}$/.test(pincode)) {
        this.output.append(this.line(this.dataset.error || "Enter a valid 6-digit pincode.", "text-wine"))
        return
      }
      const policy = (window.Zuve && window.Zuve.policy) || {}
      const lookup = window.Zuve && window.Zuve.deliveryLookup
      if (typeof lookup === "function") {
        try {
          const result = await lookup(pincode)
          if (result && result.serviceable === false) {
            this.output.append(this.line(`Sorry, we can't deliver to ${pincode} yet.`, "text-wine"))
            return
          }
          if (result && result.date) {
            this.output.append(this.line(`Arrives by ${result.date} at ${pincode}.`, "font-semibold"))
            return
          }
        } catch {
          // Fall through to the policy line below.
        }
      }
      const processing = policy.processingText || "1 to 2 business days"
      const delivery = policy.deliveryText || "4 to 7 business days"
      this.output.append(
        this.line(`Ships in ${processing}, then ${delivery} to ${pincode}.`, "font-semibold"),
        this.line(this.dataset.note || "Your exact delivery date is confirmed when your order ships.", "text-mist"),
      )
    }
  }

  customElements.define("delivery-estimate", DeliveryEstimate)
})()
