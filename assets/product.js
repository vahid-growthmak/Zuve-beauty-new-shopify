/*
 * Product page behaviour (PDF pages 13-15): the gallery, Add to bag and the
 * phone sticky bar. Relies on window.Zuve from theme.js. Every form here is a
 * real Shopify form, so Add to bag still works (by page submit) if this file
 * fails to load. The "Product information" row at the foot of the page is a
 * native <details>, so it needs nothing from here.
 */
(() => {
  const Zuve = window.Zuve || {}
  const reduceMotion = () => window.matchMedia("(prefers-reduced-motion: reduce)").matches
  const desktop = window.matchMedia("(min-width: 1024px)")
  const define = (name, element) => {
    if (!customElements.get(name)) customElements.define(name, element)
  }
  const money = (cents) => (Zuve.formatMoney ? Zuve.formatMoney(cents) : `₹${Math.round(cents / 100)}`)

  /** Swaps a button's [data-label-default] for [data-label-added] for a moment. */
  const flashAdded = (button, ms = 2200) => {
    const idle = button.querySelector("[data-label-default]")
    const added = button.querySelector("[data-label-added]")
    if (!idle || !added) return
    idle.hidden = true
    added.hidden = false
    clearTimeout(button.addedTimer)
    button.addedTimer = setTimeout(() => {
      idle.hidden = false
      added.hidden = true
    }, ms)
  }

  /* ------------------------------------------------------------- gallery */
  // One scroll-snap track for every screen size. Phones swipe it (4:5 photos,
  // the next one peeking in) with dots and a "1 / 6" counter; desktop shows one
  // photo at a time and the thumbnails scroll the track to theirs. The dashed
  // "shot still to come" panels are slides like any other.
  class ProductGallery extends HTMLElement {
    connectedCallback() {
      this.track = this.querySelector("[data-gallery-track]")
      if (!this.track) return
      this.slides = [...this.track.querySelectorAll("[data-gallery-slide]")]
      this.counter = this.querySelector("[data-gallery-counter]")
      this.dots = [...this.querySelectorAll("[data-gallery-dot]")]
      this.thumbs = [...this.querySelectorAll("[data-gallery-thumb]")]
      this.active = 0
      this.track.addEventListener(
        "scroll",
        () => {
          cancelAnimationFrame(this.frame)
          this.frame = requestAnimationFrame(() => this.sync())
        },
        { passive: true },
      )
      this.thumbs.forEach((thumb, index) => thumb.addEventListener("click", () => this.go(index)))
      this.track.addEventListener("keydown", (event) => {
        if (event.key === "ArrowRight" || event.key === "ArrowLeft") {
          event.preventDefault()
          this.go(this.active + (event.key === "ArrowRight" ? 1 : -1))
        }
      })
    }

    offset(index) {
      return this.slides[index].offsetLeft - this.slides[0].offsetLeft
    }

    go(index) {
      if (!this.slides.length) return
      const next = Math.max(0, Math.min(this.slides.length - 1, index))
      this.track.scrollTo({ left: this.offset(next), behavior: reduceMotion() ? "auto" : "smooth" })
      this.setActive(next)
    }

    sync() {
      if (!this.slides.length) return
      const left = this.track.scrollLeft
      const end = this.track.scrollWidth - this.track.clientWidth
      let index = 0
      if (end > 0 && left >= end - 2) {
        index = this.slides.length - 1
      } else {
        let best = Infinity
        this.slides.forEach((_, i) => {
          const distance = Math.abs(this.offset(i) - left)
          if (distance < best) {
            best = distance
            index = i
          }
        })
      }
      this.setActive(index)
    }

    setActive(index) {
      if (index === this.active) return
      this.active = index
      if (this.counter) this.counter.textContent = String(index + 1)
      this.dots.forEach((dot, i) => dot.classList.toggle("is-active", i === index))
      this.thumbs.forEach((thumb, i) => thumb.setAttribute("aria-current", String(i === index)))
      this.slides.forEach((slide, i) => {
        if (i !== index) slide.querySelectorAll("video").forEach((video) => video.pause())
      })
    }
  }
  define("product-gallery", ProductGallery)

  /* ---------------------------------------------------------- add to bag */
  // Quantity − 1 + (1 to 10); the button reads "Add to bag · ₹799" and its price
  // follows the quantity. Adds through the AJAX Cart API (Zuve.cart.add), which
  // also updates the bag count in the header and the bottom bar. The sticky
  // button submits this same form (form="…"), so it adds the chosen quantity too.
  class ProductForm extends HTMLElement {
    connectedCallback() {
      this.form = this.querySelector("form")
      if (!this.form) return
      this.input = this.querySelector("[data-quantity-input]")
      this.priceLabel = this.querySelector("[data-add-price]")
      this.error = this.querySelector("[data-form-error]")
      this.status = this.querySelector("[data-form-status]")
      this.max = Number(this.dataset.maxQuantity) || 10
      this.unitPrice = Number(this.dataset.unitPrice) || 0
      this.querySelectorAll("[data-quantity-step]").forEach((button) =>
        button.addEventListener("click", () => this.setQuantity(this.quantity + Number(button.dataset.quantityStep))),
      )
      this.input?.addEventListener("change", () => this.setQuantity(this.quantity))
      this.form.addEventListener("submit", (event) => this.submit(event))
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
      if (this.priceLabel && this.unitPrice) this.priceLabel.textContent = money(this.unitPrice * quantity)
    }

    showError(message) {
      if (!this.error) return
      this.error.textContent = message || ""
      this.error.hidden = !message
    }

    async submit(event) {
      if (!Zuve.cart) return // No theme.js: let the browser post the form.
      event.preventDefault()
      if (this.busy) return
      this.busy = true
      const buttons = [this.form.querySelector('button[type="submit"]'), ...document.querySelectorAll(`button[form="${this.form.id}"]`)].filter(Boolean)
      buttons.forEach((button) => button.setAttribute("aria-busy", "true"))
      this.showError()
      const id = Number(new FormData(this.form).get("id"))
      const quantity = this.quantity
      try {
        await Zuve.cart.add([{ id, quantity }])
        buttons.forEach((button) => flashAdded(button))
        if (this.status) this.status.textContent = `${quantity} added to your bag.`
      } catch (error) {
        this.showError(error.message)
        if (event.submitter && event.submitter !== buttons[0]) buttons[0]?.scrollIntoView({ block: "center", behavior: reduceMotion() ? "auto" : "smooth" })
      } finally {
        this.busy = false
        buttons.forEach((button) => button.removeAttribute("aria-busy"))
      }
    }
  }
  define("product-form", ProductForm)

  /* --------------------------------------------------------- sticky bar */
  // Phones and tablets: shows whenever the main Add to bag row is out of view
  // (under the sticky header, above it, or still below the fold), and gets out
  // of the footer's way. The bar itself sits above the bottom quick bar (CSS).
  class StickyBuyBar extends HTMLElement {
    connectedCallback() {
      this.target = document.getElementById(this.dataset.target)
      if (!this.target || !("IntersectionObserver" in window)) return
      this.targetVisible = true
      this.footerVisible = false
      this.observeTarget()
      this.onResize = () => {
        clearTimeout(this.resizeTimer)
        this.resizeTimer = setTimeout(() => this.observeTarget(), 200)
      }
      window.addEventListener("resize", this.onResize)
      const footer = document.querySelector("footer")
      if (footer) {
        this.footerObserver = new IntersectionObserver(([entry]) => {
          this.footerVisible = entry.isIntersecting
          this.update()
        })
        this.footerObserver.observe(footer)
      }
    }

    disconnectedCallback() {
      this.targetObserver?.disconnect()
      this.footerObserver?.disconnect()
      window.removeEventListener("resize", this.onResize)
    }

    // "In view" means clear of the sticky header and of the bars fixed at the bottom.
    observeTarget() {
      this.targetObserver?.disconnect()
      const header = document.querySelector("[data-site-header]")
      const top = header ? Math.round(header.getBoundingClientRect().height) : 0
      const bottom = Math.round((parseFloat(getComputedStyle(this).bottom) || 0) + this.offsetHeight)
      this.targetObserver = new IntersectionObserver(
        ([entry]) => {
          this.targetVisible = entry.isIntersecting && entry.intersectionRatio >= 0.5
          this.update()
        },
        { rootMargin: `-${top}px 0px -${bottom}px 0px`, threshold: [0, 0.5, 1] },
      )
      this.targetObserver.observe(this.target)
    }

    update() {
      const visible = !this.targetVisible && !this.footerVisible && !desktop.matches
      this.classList.toggle("is-visible", visible)
      this.setAttribute("aria-hidden", String(!visible))
      this.querySelectorAll("a, button").forEach((el) => (el.tabIndex = visible ? 0 : -1))
    }
  }
  define("sticky-buy-bar", StickyBuyBar)

  /*
   * <product-tabs>: the Description / Review / Shipping / Return tabs in the
   * About section. Every panel stays in the page code; only the selected one
   * is shown. Arrow keys, Home and End move between tabs, as the WAI-ARIA
   * tabs pattern expects. A ?tab= or #tab- link opens a named tab.
   */
  class ProductTabs extends HTMLElement {
    connectedCallback() {
      this.tabs = [...this.querySelectorAll("[data-tab]")]
      this.panels = [...this.querySelectorAll("[data-tab-panel]")]
      if (this.tabs.length < 2) return
      this.tabs.forEach((tab, i) => {
        tab.addEventListener("click", () => this.select(i))
        tab.addEventListener("keydown", (event) => this.onKey(event, i))
      })
      const wanted = new URLSearchParams(location.search).get("tab") || (location.hash.startsWith("#tab-") ? location.hash.slice(5) : "")
      if (wanted) {
        const i = this.tabs.findIndex((t) => t.textContent.trim().toLowerCase() === wanted.toLowerCase())
        if (i > -1) this.select(i, false)
      }
    }
    onKey(event, i) {
      const last = this.tabs.length - 1
      const next = { ArrowRight: i + 1, ArrowDown: i + 1, ArrowLeft: i - 1, ArrowUp: i - 1, Home: 0, End: last }[event.key]
      if (next === undefined) return
      event.preventDefault()
      this.select(Math.max(0, Math.min(last, next)))
    }
    select(index, focus = true) {
      this.tabs.forEach((tab, i) => {
        const on = i === index
        tab.setAttribute("aria-selected", String(on))
        tab.tabIndex = on ? 0 : -1
        if (on && focus) tab.focus()
      })
      this.panels.forEach((panel, i) => (panel.hidden = i !== index))
    }
  }
  define("product-tabs", ProductTabs)

})()
