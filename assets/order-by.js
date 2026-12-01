/* Order-by calculator (Occasions 9.4): last day to order for an event date. */
(() => {
  const DAY = 86400000

  // Steps back `days` business days (Monday to Saturday; Sundays don't count) from a date.
  const subtractBusinessDays = (date, days) => {
    const d = new Date(date)
    let left = days
    while (left > 0) {
      d.setTime(d.getTime() - DAY)
      if (d.getUTCDay() !== 0) left--
    }
    return d
  }

  const format = (d) => d.toLocaleDateString("en-IN", { weekday: "short", day: "numeric", month: "long", timeZone: "UTC" })

  class OrderByCalculator extends HTMLElement {
    connectedCallback() {
      this.input = this.querySelector("[data-event-date]")
      this.outputs = [...this.querySelectorAll("[data-order-by]")]
      this.input?.addEventListener("input", () => this.render())
      this.input?.addEventListener("change", () => this.render())
    }
    render() {
      const value = this.input.value
      const event = value ? new Date(`${value}T00:00:00Z`) : null
      for (const output of this.outputs) {
        const days = Number(output.dataset.orderBy)
        output.textContent = event ? format(subtractBusinessDays(event, days)) : `${days} business days before`
      }
    }
  }
  if (!customElements.get("order-by-calculator")) customElements.define("order-by-calculator", OrderByCalculator)
})()
