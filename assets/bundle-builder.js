/*
 * Build a Bundle (sitemap 12.3–12.5). The picks are server-rendered; this adds
 * the shape/length chips, the live summary (subtotal, shipping, free-shipping
 * gap) and "add all to bag" through Zuve.cart.add().
 */
(() => {
  const escapeHtml = (value) =>
    String(value).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c])

  class BundleBuilder extends HTMLElement {
    connectedCallback() {
      this.freeFrom = Number(this.dataset.freeFrom) || 0
      this.flat = Number(this.dataset.flat) || 0
      this.filters = { shape: "All", length: "All" }
      this.picked = []
      this.items = [...this.querySelectorAll("[data-set]")]
      this.$ = (selector) => this.querySelector(selector)

      this.querySelectorAll("[data-filter]").forEach((group) => {
        group.querySelectorAll("[data-value]").forEach((chip) => {
          chip.addEventListener("click", () => {
            this.filters[group.dataset.filter] = chip.dataset.value
            group.querySelectorAll("[data-value]").forEach((c) => c.setAttribute("aria-pressed", String(c === chip)))
            this.applyFilters()
          })
        })
      })

      this.items.forEach((item) => {
        const button = item.querySelector("[data-handle]")
        button.addEventListener("click", () => this.toggle(button.dataset.handle))
      })

      this.$("[data-chosen]").addEventListener("click", (event) => {
        const remove = event.target.closest("[data-remove]")
        if (remove) this.toggle(remove.dataset.remove)
      })

      this.$("[data-add]").addEventListener("click", () => this.addAll())
      this.render()
    }

    product(handle) {
      const button = this.querySelector(`[data-handle="${CSS.escape(handle)}"]`)
      return button && { handle, name: button.dataset.name, price: Number(button.dataset.price), variantId: Number(button.dataset.variantId), button }
    }

    applyFilters() {
      let visible = 0
      for (const item of this.items) {
        const show =
          (this.filters.shape === "All" || item.dataset.shape === this.filters.shape) &&
          (this.filters.length === "All" || item.dataset.length === this.filters.length)
        item.hidden = !show
        if (show) visible++
      }
      this.$("[data-no-sets]").hidden = visible > 0
    }

    toggle(handle) {
      this.added = false
      this.picked = this.picked.includes(handle) ? this.picked.filter((h) => h !== handle) : [...this.picked, handle]
      this.render()
    }

    render() {
      const money = window.Zuve.formatMoney
      const chosen = this.picked.map((h) => this.product(h)).filter(Boolean)
      const subtotal = chosen.reduce((sum, p) => sum + p.price, 0)
      const free = this.freeFrom > 0 && subtotal >= this.freeFrom
      const toFree = Math.max(0, this.freeFrom - subtotal)

      this.items.forEach((item) => {
        const button = item.querySelector("[data-handle]")
        button.setAttribute("aria-pressed", String(this.picked.includes(button.dataset.handle)))
      })

      this.$("[data-empty]").hidden = chosen.length > 0
      const list = this.$("[data-chosen]")
      list.hidden = chosen.length === 0
      list.innerHTML = chosen
        .map(
          (p) => `<li class="flex items-center justify-between gap-3 py-3">
            <span class="min-w-0">${escapeHtml(p.name)}</span>
            <span class="flex shrink-0 items-center gap-1">
              <span class="whitespace-nowrap tabular-nums">${money(p.price)}</span>
              <button type="button" data-remove="${escapeHtml(p.handle)}" class="grid size-12 cursor-pointer place-items-center text-white/70 hover:text-white" aria-label="Remove ${escapeHtml(p.name)}">×</button>
            </span>
          </li>`,
        )
        .join("")

      this.$("[data-subtotal]").textContent = money(subtotal)
      this.$("[data-shipping]").textContent = chosen.length === 0 ? "–" : free ? "Free" : money(this.flat)
      this.$("[data-progress]").style.width = `${this.freeFrom ? Math.min(100, (subtotal / this.freeFrom) * 100) : 0}%`
      this.$("[data-shipping-note]").textContent = free
        ? `Free shipping unlocked: you save ${money(this.flat)}.`
        : `${money(toFree)} away from free shipping.`

      const add = this.$("[data-add]")
      add.disabled = chosen.length < 2
      this.$("[data-add-label]").hidden = Boolean(this.added)
      this.$("[data-added]").hidden = !this.added
      this.$("[data-add-label]").textContent = chosen.length < 2 ? `Pick ${2 - chosen.length} more` : `Add ${chosen.length} sets to bag`
      this.$("[data-view-bag]").hidden = !this.added
    }

    async addAll() {
      const chosen = this.picked.map((h) => this.product(h)).filter(Boolean)
      if (chosen.length < 2 || this.busy) return
      this.busy = true
      const error = this.$("[data-error]")
      error.hidden = true
      try {
        await window.Zuve.cart.add(chosen.map((p) => ({ id: p.variantId, quantity: 1 })))
        this.added = true
      } catch (e) {
        error.textContent = e.message
        error.hidden = false
      } finally {
        this.busy = false
        this.render()
      }
    }
  }

  if (!customElements.get("bundle-builder")) customElements.define("bundle-builder", BundleBuilder)
})()
