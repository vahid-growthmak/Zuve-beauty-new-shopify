/*
 * Collection filter & sort bar (replaces the client-side CollectionGrid state).
 * Filtering itself is plain links to Shopify's filter URLs; this only toggles
 * the filter panel (remembered for the tab, so it stays open between filter
 * clicks) and submits the sort form when the select changes.
 */
(() => {
  const KEY = "zuve-filters-open"

  class FilterToggle extends HTMLElement {
    connectedCallback() {
      this.button = this.querySelector("button")
      this.panel = document.getElementById(this.button?.getAttribute("aria-controls") || "")
      if (!this.button || !this.panel) return
      let remembered = false
      try {
        remembered = sessionStorage.getItem(KEY) === "1"
      } catch {}
      if (remembered) this.set(true)
      this.button.addEventListener("click", () => this.set(this.button.getAttribute("aria-expanded") !== "true"))
    }
    set(open) {
      this.button.setAttribute("aria-expanded", String(open))
      this.panel.hidden = !open
      try {
        sessionStorage.setItem(KEY, open ? "1" : "0")
      } catch {}
    }
  }
  if (!customElements.get("filter-toggle")) customElements.define("filter-toggle", FilterToggle)

  class SortSelect extends HTMLElement {
    connectedCallback() {
      this.querySelector("select")?.addEventListener("change", (event) => {
        const form = event.target.form
        if (form) form.requestSubmit ? form.requestSubmit() : form.submit()
      })
    }
  }
  if (!customElements.get("sort-select")) customElements.define("sort-select", SortSelect)
})()
