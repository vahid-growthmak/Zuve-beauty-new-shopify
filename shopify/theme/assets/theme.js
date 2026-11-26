/*
 * Zuve theme core. Vanilla JS and custom elements standing in for the React
 * client components of the Next.js app: Motion's Reveal / Parallax / GiantWord,
 * the carousel, announcement bar, mobile menu, and the localStorage bag, which
 * is now Shopify's real cart (AJAX Cart API).
 *
 * Shared API on window.Zuve (config comes from layout/theme.liquid):
 *   Zuve.formatMoney(cents)            → "₹1,500" in the shop's money format
 *   Zuve.cart.add(items)               → POST /cart/add.js, refreshes counts, fires `cart:updated`
 *   Zuve.cart.change(line, qty, ids)   → POST /cart/change.js (+ re-rendered sections), fires `cart:updated`
 *   Zuve.cart.refresh()                → GET /cart.js, refreshes counts, fires `cart:updated`
 *   Zuve.wishlist.get/has/toggle       → saved product handles, fires `wishlist:change`
 *   Zuve.recent.get/record             → recently viewed handles
 *   Zuve.fetchCards(handles, layout)   → product-card HTML via the Section Rendering API
 *   Zuve.reveal(root)                  → start reveal-on-scroll inside newly inserted HTML
 */
(() => {
  const Zuve = (window.Zuve = window.Zuve || {})
  const routes = Zuve.routes || { root: "/", cart: "/cart", cartAdd: "/cart/add", cartChange: "/cart/change" }
  const mq = (query) => window.matchMedia(query).matches
  const reduceMotion = () => mq("(prefers-reduced-motion: reduce)")
  const isDesktop = () => mq("(min-width: 1024px)")
  const designMode = () => Boolean(window.Shopify && window.Shopify.designMode)

  Zuve.reduceMotion = reduceMotion
  Zuve.isDesktop = isDesktop

  /* ------------------------------------------------------------------ money */
  Zuve.formatMoney = (cents, format = Zuve.moneyFormat || "₹{{amount_no_decimals}}") => {
    const value = Number(cents || 0) / 100
    const group = (n, decimals, thousands = ",", decimal = ".") => {
      const [whole, fraction] = n.toFixed(decimals).split(".")
      return whole.replace(/\B(?=(\d{3})+(?!\d))/g, thousands) + (fraction ? decimal + fraction : "")
    }
    return format.replace(/\{\{\s*(\w+)\s*\}\}/, (_, key) => {
      switch (key) {
        case "amount_no_decimals":
          return group(Math.round(value), 0)
        case "amount_with_comma_separator":
          return group(value, 2, ".", ",")
        case "amount_no_decimals_with_comma_separator":
          return group(Math.round(value), 0, ".")
        case "amount_with_apostrophe_separator":
          return group(value, 2, "'")
        default:
          // Matches Liquid's money_without_trailing_zeros, used across the theme.
          return group(value, 2).replace(/\.00$/, "")
      }
    })
  }

  /* ----------------------------------------------------------------- reveal */
  // Replaces Motion's whileInView fade-up. theme.css hides [data-reveal] until
  // `.is-revealed` is added; reduced motion shows everything immediately.
  const revealTargets = "[data-reveal]:not(.is-revealed), giant-word:not(.is-revealed), .drawn-curve:not(.is-revealed)"
  const revealObserver = new IntersectionObserver(
    (entries) => {
      for (const entry of entries) {
        if (!entry.isIntersecting) continue
        entry.target.classList.add("is-revealed")
        revealObserver.unobserve(entry.target)
      }
    },
    { rootMargin: "0px 0px -10% 0px" },
  )
  const revealNow = (el) => requestAnimationFrame(() => requestAnimationFrame(() => el.classList.add("is-revealed")))

  Zuve.reveal = (root = document) => {
    root.querySelectorAll(revealTargets).forEach((el) => {
      if (designMode() || reduceMotion()) return el.classList.add("is-revealed")
      const trigger = el.dataset.reveal === "load" || el.dataset.trigger === "load"
      if (trigger) revealNow(el)
      else revealObserver.observe(el)
    })
  }

  /* --------------------------------------------------------------- parallax */
  // [data-parallax="120"]: drifts up by up to 120px while crossing the viewport
  // (desktop only: on stacked layouts parallax knocks cards out of line).
  // [data-drift]: sideways drift of the Instagram strip, 4vw → -4vw.
  let scrollFrame = 0
  const updateScrollEffects = () => {
    scrollFrame = 0
    const active = isDesktop() && !reduceMotion()
    const vh = window.innerHeight
    document.querySelectorAll("[data-parallax], [data-drift]").forEach((el) => {
      if (!active) {
        el.style.transform = ""
        return
      }
      const box = (el.parentElement || el).getBoundingClientRect()
      const progress = Math.min(1, Math.max(0, (vh - box.top) / (vh + box.height)))
      if (el.hasAttribute("data-drift")) {
        el.style.transform = `translate3d(${4 - progress * 8}vw, 0, 0)`
      } else {
        const travel = Number(el.dataset.parallax) || 120
        el.style.transform = `translate3d(0, ${travel / 2 - progress * travel}px, 0)`
      }
    })
  }
  const requestScrollEffects = () => {
    if (!scrollFrame) scrollFrame = requestAnimationFrame(updateScrollEffects)
  }
  window.addEventListener("scroll", requestScrollEffects, { passive: true })
  window.addEventListener("resize", requestScrollEffects)

  /* ------------------------------------------------------------- giant word */
  class GiantWord extends HTMLElement {
    connectedCallback() {
      const measure = this.querySelector("[data-measure]")
      const word = this.querySelector("[aria-label]")
      if (!measure || !word || !("ResizeObserver" in window)) return
      // Re-measure when the web font swaps in and changes the glyph widths.
      this.observer = new ResizeObserver(() => {
        const fontSize = parseFloat(getComputedStyle(measure).fontSize)
        const widthEm = measure.getBoundingClientRect().width / fontSize
        if (widthEm > 0) word.style.fontSize = `${100 / widthEm}cqw`
      })
      this.observer.observe(measure)
    }
    disconnectedCallback() {
      this.observer?.disconnect()
    }
  }
  customElements.define("giant-word", GiantWord)

  /* --------------------------------------------------------------- carousel */
  class CarouselRail extends HTMLElement {
    connectedCallback() {
      this.track = this.querySelector("[data-carousel-track]")
      this.querySelector("[data-carousel-prev]")?.addEventListener("click", () => this.move(-1))
      this.querySelector("[data-carousel-next]")?.addEventListener("click", () => this.move(1))
    }
    move(direction) {
      const track = this.track
      if (!track) return
      const card = track.firstElementChild
      const gap = parseFloat(getComputedStyle(track).columnGap) || 0
      track.scrollBy({
        left: direction * ((card ? card.offsetWidth : track.clientWidth * 0.8) + gap),
        behavior: reduceMotion() ? "auto" : "smooth",
      })
    }
  }
  customElements.define("carousel-rail", CarouselRail)

  /* -------------------------------------------------------- announcement bar */
  class AnnouncementRotator extends HTMLElement {
    connectedCallback() {
      this.items = [...this.querySelectorAll("[data-announcement]")]
      this.index = 0
      if (this.items.length < 2 || reduceMotion()) return
      this.timer = setInterval(() => this.show((this.index + 1) % this.items.length), 4000)
    }
    disconnectedCallback() {
      clearInterval(this.timer)
    }
    show(next) {
      this.items[this.index].hidden = true
      const item = this.items[next]
      item.hidden = false
      item.classList.remove("fade-swap")
      void item.offsetWidth
      item.classList.add("fade-swap")
      this.index = next
    }
  }
  customElements.define("announcement-rotator", AnnouncementRotator)

  /* ------------------------------------------------------------ mobile menu */
  // Full-screen drawer for phones and tablets: locks page scroll, closes on
  // Escape and link taps, returns focus to the menu button.
  class MobileMenu extends HTMLElement {
    connectedCallback() {
      this.opener = this.querySelector("[data-menu-open]")
      this.panel = this.querySelector("[data-menu-panel]")
      this.closer = this.querySelector("[data-menu-close]")
      this.onKey = (event) => event.key === "Escape" && this.close()
      this.opener?.addEventListener("click", () => this.open())
      this.closer?.addEventListener("click", () => this.close())
      this.panel?.addEventListener("click", (event) => {
        if (event.target.closest("a")) this.close(false)
      })
    }
    open() {
      if (!this.panel) return
      this.previousOverflow = document.body.style.overflow
      document.body.style.overflow = "hidden"
      this.panel.hidden = false
      requestAnimationFrame(() => this.panel.classList.add("is-open"))
      this.opener?.setAttribute("aria-expanded", "true")
      this.closer?.focus()
      window.addEventListener("keydown", this.onKey)
    }
    close(returnFocus = true) {
      if (!this.panel || this.panel.hidden) return
      document.body.style.overflow = this.previousOverflow || ""
      this.panel.classList.remove("is-open")
      this.opener?.setAttribute("aria-expanded", "false")
      window.removeEventListener("keydown", this.onKey)
      const hide = () => (this.panel.hidden = true)
      if (reduceMotion()) hide()
      else setTimeout(hide, 300)
      if (returnFocus) this.opener?.focus()
    }
  }
  customElements.define("mobile-menu", MobileMenu)

  /* ------------------------------------------------------------------- cart */
  const jsonHeaders = { "Content-Type": "application/json", Accept: "application/json" }

  Zuve.cart = {
    async add(items) {
      const response = await fetch(`${routes.cartAdd}.js`, {
        method: "POST",
        headers: jsonHeaders,
        body: JSON.stringify({ items }),
      })
      const data = await response.json()
      if (!response.ok) throw new Error(data.description || data.message || "Couldn’t add to bag")
      await Zuve.cart.refresh()
      return data
    },
    /**
     * Sets a line's quantity (0 removes it). Pass section IDs to get them
     * re-rendered in the same request, as `cart.sections[id]`.
     */
    async change(line, quantity, sections = []) {
      const body = { line, quantity }
      if (sections.length) {
        body.sections = sections.join(",")
        body.sections_url = window.location.pathname
      }
      const response = await fetch(`${routes.cartChange}.js`, {
        method: "POST",
        headers: jsonHeaders,
        body: JSON.stringify(body),
      })
      const cart = await response.json()
      if (!response.ok) throw new Error(cart.description || cart.message || "Couldn’t update the bag")
      Zuve.cart.updateCount(cart.item_count)
      document.dispatchEvent(new CustomEvent("cart:updated", { detail: cart }))
      return cart
    },
    async refresh() {
      const cart = await (await fetch(`${routes.cart}.js`, { headers: { Accept: "application/json" } })).json()
      Zuve.cart.updateCount(cart.item_count)
      document.dispatchEvent(new CustomEvent("cart:updated", { detail: cart }))
      return cart
    },
    updateCount(count) {
      document.querySelectorAll("[data-cart-count]").forEach((el) => {
        el.textContent = count
        ;(el.closest("[data-cart-count-wrap]") || el).hidden = count === 0
      })
      document.querySelectorAll("[data-cart-link]").forEach((el) => {
        el.setAttribute("aria-label", count ? `Bag, ${count} ${count === 1 ? "item" : "items"}` : "Bag")
      })
    },
  }

  /** Bag button on product cards: a 32px circle inside a 48px touch target. */
  class QuickAdd extends HTMLElement {
    connectedCallback() {
      this.button = this.querySelector("button")
      this.button?.addEventListener("click", (event) => this.add(event))
    }
    async add(event) {
      event.preventDefault()
      event.stopPropagation()
      if (this.busy) return
      this.busy = true
      const name = this.dataset.name
      try {
        await Zuve.cart.add([{ id: Number(this.dataset.variantId), quantity: 1 }])
        this.toggleAdded(true)
        this.button.setAttribute("aria-label", `${name} added to bag`)
        setTimeout(() => {
          this.toggleAdded(false)
          this.button.setAttribute("aria-label", `Add ${name} to bag`)
        }, 1600)
      } catch (error) {
        this.button.setAttribute("aria-label", error.message)
      } finally {
        this.busy = false
      }
    }
    toggleAdded(added) {
      this.querySelector("[data-icon-default]").hidden = added
      this.querySelector("[data-icon-added]").hidden = !added
    }
  }
  customElements.define("quick-add", QuickAdd)

  /* --------------------------------------------------------------- storage */
  const store = (key) => ({
    read() {
      try {
        const parsed = JSON.parse(localStorage.getItem(key) || "[]")
        return Array.isArray(parsed) ? parsed : []
      } catch {
        return []
      }
    },
    write(value) {
      try {
        localStorage.setItem(key, JSON.stringify(value))
      } catch {
        // Storage unavailable (private mode): the feature just stays empty.
      }
    },
  })

  // Saved sets, kept on this device (wishlist, sitemap page 38).
  const wishlistStore = store("zuve-wishlist")
  Zuve.wishlist = {
    get: () => wishlistStore.read(),
    has: (handle) => wishlistStore.read().includes(handle),
    toggle(handle) {
      const current = wishlistStore.read()
      const next = current.includes(handle) ? current.filter((h) => h !== handle) : [handle, ...current]
      wishlistStore.write(next)
      document.dispatchEvent(new CustomEvent("wishlist:change", { detail: next }))
      return next.includes(handle)
    },
  }

  /** Save-for-later heart. Markup: <wishlist-button data-handle data-name><button>…</button></wishlist-button> */
  class WishlistButton extends HTMLElement {
    connectedCallback() {
      this.button = this.querySelector("button")
      this.sync = () => this.render()
      this.button?.addEventListener("click", () => Zuve.wishlist.toggle(this.dataset.handle))
      document.addEventListener("wishlist:change", this.sync)
      this.render()
    }
    disconnectedCallback() {
      document.removeEventListener("wishlist:change", this.sync)
    }
    render() {
      const saved = Zuve.wishlist.has(this.dataset.handle)
      const name = this.dataset.name
      this.button?.setAttribute("aria-pressed", String(saved))
      this.button?.setAttribute("aria-label", saved ? `Remove ${name} from wishlist` : `Save ${name} to wishlist`)
      this.querySelector("svg")?.classList.toggle("fill-current", saved)
    }
  }
  customElements.define("wishlist-button", WishlistButton)

  // Recently viewed (sitemap 14.15), newest first, kept on this device.
  const recentStore = store("zuve-recently-viewed")
  Zuve.recent = {
    get: () => recentStore.read(),
    record(handle) {
      const next = [handle, ...recentStore.read().filter((h) => h !== handle)].slice(0, 10)
      recentStore.write(next)
      return next
    },
  }

  /**
   * Product cards for a list of handles, rendered by sections/product-card-ajax.liquid
   * in each product's context, so the markup comes from the same snippet as everywhere else.
   */
  Zuve.fetchCards = async (handles, layout = "rail") => {
    const parser = new DOMParser()
    const results = await Promise.all(
      handles.map(async (handle) => {
        try {
          const response = await fetch(`${routes.root.replace(/\/$/, "")}/products/${encodeURIComponent(handle)}?section_id=product-card-ajax`)
          if (!response.ok) return ""
          const doc = parser.parseFromString(await response.text(), "text/html")
          const card = doc.querySelector(`[data-card-layout="${layout}"]`)
          return card && card.dataset.available === "true" ? card.innerHTML : ""
        } catch {
          return ""
        }
      }),
    )
    return results.filter(Boolean)
  }

  /* ---------------------------------------------------------------- start up */
  const start = () => {
    Zuve.reveal()
    updateScrollEffects()
  }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", start)
  else start()

  // Theme Editor: re-run effects for sections added or re-rendered in the editor.
  document.addEventListener("shopify:section:load", (event) => {
    Zuve.reveal(event.target)
    updateScrollEffects()
  })
})()
