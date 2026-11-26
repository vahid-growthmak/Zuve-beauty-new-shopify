/*
 * Product page behaviour (sitemap 14.3–14.16), ported from the React client
 * components in src/components/product/. Relies on window.Zuve from theme.js.
 * Every form here is a real Shopify product form, so Add to bag still works
 * (by page submit) if this file fails to load.
 */
(() => {
  const Zuve = window.Zuve || {}
  const reduceMotion = () => window.matchMedia("(prefers-reduced-motion: reduce)").matches
  const define = (name, element) => {
    if (!customElements.get(name)) customElements.define(name, element)
  }

  /** Shows the "Added" label for a moment, like the React AddToBag button. */
  const flashAdded = (root, ms = 2000) => {
    const idle = root.querySelector("[data-label-default]")
    const added = root.querySelector("[data-label-added]")
    if (!idle || !added) return
    idle.hidden = true
    added.hidden = false
    clearTimeout(root.addedTimer)
    root.addedTimer = setTimeout(() => {
      idle.hidden = false
      added.hidden = true
    }, ms)
  }

  const showError = (root, message) => {
    const error = root.querySelector("[data-form-error]")
    if (!error) return
    error.textContent = message || ""
    error.hidden = !message
  }

  /* ------------------------------------------------------------- 14.3 gallery */
  // Phones: a swipe track with a "2 / 5" counter. Larger screens: main photo with
  // a thumbnail strip; the new photo fades and settles in over the old one.
  class ProductGallery extends HTMLElement {
    connectedCallback() {
      this.track = this.querySelector("[data-gallery-track]")
      this.counter = this.querySelector("[data-gallery-counter]")
      this.slides = [...this.querySelectorAll("[data-gallery-slide]")]
      this.thumbs = [...this.querySelectorAll("[data-gallery-thumb]")]
      this.active = 0

      this.track?.addEventListener(
        "scroll",
        () => {
          if (!this.counter) return
          const index = Math.round(this.track.scrollLeft / this.track.clientWidth)
          this.counter.textContent = String(index + 1)
        },
        { passive: true },
      )
      this.thumbs.forEach((thumb) => thumb.addEventListener("click", () => this.show(Number(thumb.dataset.galleryThumb))))
    }

    show(index) {
      if (index === this.active || !this.slides[index]) return
      const previous = this.slides[this.active]
      const next = this.slides[index]
      next.hidden = false
      next.style.zIndex = "1"
      previous.style.zIndex = "0"
      if (!reduceMotion()) {
        next.classList.remove("gallery-enter")
        void next.offsetWidth
        next.classList.add("gallery-enter")
      }
      clearTimeout(this.hideTimer)
      this.hideTimer = setTimeout(() => {
        this.slides.forEach((slide, i) => {
          if (i !== index) slide.hidden = true
        })
      }, reduceMotion() ? 0 : 600)

      this.thumbs.forEach((thumb, i) => {
        const current = i === index
        thumb.setAttribute("aria-current", String(current))
        thumb.classList.toggle("ring-1", current)
        thumb.classList.toggle("ring-black", current)
        thumb.classList.toggle("ring-offset-2", current)
        thumb.classList.toggle("opacity-70", !current)
        thumb.classList.toggle("hover:opacity-100", !current)
      })
      this.active = index
    }
  }
  define("product-gallery", ProductGallery)

  /* ---------------------------------------------------------- 14.4 add to bag */
  // Quantity stepper (1–10) and Add to bag through the AJAX Cart API.
  class ProductForm extends HTMLElement {
    connectedCallback() {
      this.form = this.querySelector("form")
      this.input = this.querySelector("[data-quantity-input]")
      this.max = Number(this.dataset.maxQuantity) || 10
      this.querySelectorAll("[data-quantity-step]").forEach((button) =>
        button.addEventListener("click", () => this.setQuantity(this.quantity + Number(button.dataset.quantityStep))),
      )
      this.input?.addEventListener("change", () => this.setQuantity(this.quantity))
      this.form?.addEventListener("submit", (event) => this.submit(event))
      this.setQuantity(this.quantity)
    }

    get quantity() {
      const value = parseInt(this.input?.value || "1", 10)
      return Number.isFinite(value) ? value : 1
    }

    setQuantity(value) {
      if (!this.input) return
      const quantity = Math.min(this.max, Math.max(1, value))
      this.input.value = String(quantity)
      const minus = this.querySelector('[data-quantity-step="-1"]')
      const plus = this.querySelector('[data-quantity-step="1"]')
      if (minus) minus.disabled = quantity <= 1
      if (plus) plus.disabled = quantity >= this.max
    }

    async submit(event) {
      if (!Zuve.cart) return // No theme.js: let the browser post the form.
      event.preventDefault()
      if (this.busy) return
      this.busy = true
      showError(this)
      const data = new FormData(this.form)
      try {
        await Zuve.cart.add([{ id: Number(data.get("id")), quantity: Number(data.get("quantity")) || 1 }])
        flashAdded(this)
      } catch (error) {
        showError(this, error.message)
      } finally {
        this.busy = false
      }
    }
  }
  define("product-form", ProductForm)

  /* ------------------------------------------------------- 14.16 sticky bar */
  // Appears once the main Add to bag button has scrolled up past the top of the
  // screen (not before it's reached), and gets out of the footer's way.
  class StickyBuyBar extends HTMLElement {
    connectedCallback() {
      const target = document.getElementById(this.dataset.target)
      if (!target) return
      this.pastButton = false
      this.footerInView = false
      this.buttonObserver = new IntersectionObserver(([entry]) => {
        this.pastButton = !entry.isIntersecting && entry.boundingClientRect.top < 0
        this.update()
      })
      this.footerObserver = new IntersectionObserver(([entry]) => {
        this.footerInView = entry.isIntersecting
        this.update()
      })
      this.buttonObserver.observe(target)
      const footer = document.querySelector("footer")
      if (footer) this.footerObserver.observe(footer)
    }

    disconnectedCallback() {
      this.buttonObserver?.disconnect()
      this.footerObserver?.disconnect()
    }

    update() {
      const visible = this.pastButton && !this.footerInView
      this.classList.toggle("is-visible", visible)
      this.querySelectorAll("[data-sticky-button]").forEach((button) => (button.tabIndex = visible ? 0 : -1))
    }
  }
  define("sticky-buy-bar", StickyBuyBar)

  /* ----------------------------------------------------- 14.6 delivery date */
  // Shared with the city pages: <delivery-estimate> in assets/delivery-estimate.js
  // (snippets/delivery-estimate.liquid). That's where the Shiprocket API call goes.

  /* ------------------------------------------------------ 14.7 bundle upsell */
  // Pick a second in-stock set and see whether the pair clears free shipping;
  // both sets go into the bag in one request.
  class BundleUpsell extends HTMLElement {
    connectedCallback() {
      this.options = [...this.querySelectorAll("[data-bundle-option]")]
      this.options.forEach((option) => option.querySelector("input")?.addEventListener("change", () => this.update()))
      this.querySelector("[data-bundle-add]")?.addEventListener("click", () => this.add())
      this.update()
    }

    get selected() {
      return this.querySelector("[data-bundle-option] input:checked")
    }

    update() {
      const selected = this.selected
      this.options.forEach((option) => {
        const on = option.querySelector("input") === selected
        option.classList.toggle("border-black", on)
        option.classList.toggle("border-cloud", !on)
        option.classList.toggle("hover:border-black/40", !on)
      })
      if (!selected) return
      const total = Number(this.dataset.currentPrice) + Number(selected.dataset.price)
      const shortBy = Number(this.dataset.freeFrom) - total
      const money = (cents) => (Zuve.formatMoney ? Zuve.formatMoney(cents) : String(cents / 100))
      const name = this.querySelector("[data-bundle-name]")
      const totalEl = this.querySelector("[data-bundle-total]")
      const gap = this.querySelector("[data-bundle-gap]")
      if (name) name.textContent = selected.dataset.name
      if (totalEl) totalEl.textContent = money(total)
      if (gap) {
        gap.textContent =
          shortBy <= 0 ? this.dataset.shipsFree : (this.dataset.shortBy || "[amount] away from free shipping.").replace("[amount]", money(shortBy))
      }
    }

    async add() {
      const selected = this.selected
      if (!selected || !Zuve.cart || this.busy) return
      this.busy = true
      showError(this)
      try {
        await Zuve.cart.add([
          { id: Number(this.dataset.currentVariant), quantity: 1 },
          { id: Number(selected.value), quantity: 1 },
        ])
        flashAdded(this)
      } catch (error) {
        showError(this, error.message)
      } finally {
        this.busy = false
      }
    }
  }
  define("bundle-upsell", BundleUpsell)

  /* ---------------------------------------------------- 14.15 recently viewed */
  // Kept in localStorage on this device; the cards come from the product-card
  // snippet through the Section Rendering API. Hidden until there's something to show.
  class RecentlyViewed extends HTMLElement {
    async connectedCallback() {
      const current = this.dataset.handle
      if (!Zuve.recent || !current) return
      const handles = Zuve.recent
        .record(current)
        .filter((handle) => handle !== current)
        .slice(0, Number(this.dataset.limit) || 6)
      if (!handles.length || !Zuve.fetchCards) return
      const cards = await Zuve.fetchCards(handles, "rail")
      const track = this.querySelector("[data-carousel-track]")
      if (!cards.length || !track) return
      track.innerHTML = cards.join("")
      this.hidden = false
      Zuve.reveal?.(this)
    }
  }
  define("recently-viewed", RecentlyViewed)
})()
