/*
 * Cart page (sections/main-cart.liquid). Progressive enhancement: the steppers
 * and Remove links work without JS as GET /cart/change links; with JS they call
 * Zuve.cart.change() (theme.js), then this section is re-rendered through the
 * Section Rendering API so the Liquid stays the single source of markup.
 * Quick-adds on the page (one-tap add-ons) fire `cart:updated`, which also
 * re-renders the section.
 */
(() => {
  if (customElements.get("cart-items")) return

  class CartItems extends HTMLElement {
    connectedCallback() {
      this.sectionId = this.dataset.sectionId
      this.status = document.querySelector("[data-cart-status]")
      this.onClick = (event) => {
        const control = event.target.closest("[data-cart-change]")
        if (!control || !this.contains(control) || !window.Zuve?.cart) return
        event.preventDefault()
        this.update(Number(control.dataset.line), Number(control.dataset.quantity), control.dataset.focusKey || "removed")
      }
      this.onCartUpdated = () => {
        if (!this.busy) this.render()
      }
      this.addEventListener("click", this.onClick)
      document.addEventListener("cart:updated", this.onCartUpdated)
    }

    disconnectedCallback() {
      this.removeEventListener("click", this.onClick)
      document.removeEventListener("cart:updated", this.onCartUpdated)
    }

    async update(line, quantity, focusKey) {
      if (this.busy) return
      this.busy = true
      this.setAttribute("aria-busy", "true")
      this.showError("")
      try {
        // One request: the change also returns this section re-rendered.
        const cart = await window.Zuve.cart.change(line, quantity, [this.sectionId])
        await this.render(focusKey, cart.sections?.[this.sectionId])
        this.announce(cart.item_count ? `Bag updated: ${cart.item_count} ${cart.item_count === 1 ? "set" : "sets"}` : "Your bag is empty")
      } catch (error) {
        this.showError(error.message)
      } finally {
        this.busy = false
        this.removeAttribute("aria-busy")
      }
    }

    async render(focusKey, html) {
      if (!html) {
        const root = (window.Zuve?.routes?.cart || "/cart").replace(/\/$/, "")
        const response = await fetch(`${root}?sections=${encodeURIComponent(this.sectionId)}`, { headers: { Accept: "application/json" } })
        if (!response.ok) return
        html = (await response.json())[this.sectionId]
      }
      if (!html) return
      const fresh = new DOMParser().parseFromString(html, "text/html").querySelector("cart-items")
      if (!fresh) return
      this.innerHTML = fresh.innerHTML
      window.Zuve?.reveal?.(this)
      // Keep keyboard users on the control they used (or the next sensible one).
      if (!focusKey) return
      const target =
        this.querySelector(`[data-focus-key="${CSS.escape(focusKey)}"]`) ||
        this.querySelector("[data-cart-change]") ||
        this.querySelector("a")
      target?.focus()
    }

    showError(message) {
      const box = this.querySelector("[data-cart-error]")
      if (box) box.textContent = message
    }

    announce(message) {
      if (this.status) this.status.textContent = message
    }
  }

  customElements.define("cart-items", CartItems)
})()
