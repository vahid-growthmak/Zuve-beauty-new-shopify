/* Track order (sitemap 30.2): opens the courier's tracking page for an AWB. */
(() => {
  class TrackOrder extends HTMLElement {
    connectedCallback() {
      this.querySelector("[data-track-form]")?.addEventListener("submit", (event) => {
        event.preventDefault()
        const awb = String(new FormData(event.currentTarget).get("awb") || "").replace(/\s+/g, "")
        if (!awb) return
        const base = (window.Zuve && window.Zuve.trackingUrl) || "https://shiprocket.co/tracking/"
        window.open(`${base}${encodeURIComponent(awb)}`, "_blank", "noopener,noreferrer")
      })
    }
  }
  if (!customElements.get("track-order")) customElements.define("track-order", TrackOrder)
})()
