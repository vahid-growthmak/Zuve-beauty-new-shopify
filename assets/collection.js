/*
 * Collection page (sections/main-collection.liquid, Collection §7 and §8).
 * Filtering and sorting stay plain GET forms and links to Shopify's filter URLs,
 * so they work without JS. This file only:
 *   - opens and closes the filter panel (<dialog>: side panel on desktop, bottom sheet on phones),
 *   - drops empty price fields before the filter form submits,
 *   - submits the sort form when the select changes,
 *   - turns "Load more" (a real ?page=2 link) into an in-place append through the
 *     Section Rendering API, keeping the current sort and filters, and brings the
 *     "Showing all [n] sets" line (PDF page 9) with it.
 */
(() => {
  if (customElements.get("collection-grid")) return

  class CollectionGrid extends HTMLElement {
    connectedCallback() {
      this.dialog = this.querySelector("dialog.filter-panel")
      this.addEventListener("click", (event) => this.onClick(event))

      this.querySelector("[data-sort-select]")?.addEventListener("change", (event) => {
        const form = event.target.form
        if (form) form.requestSubmit ? form.requestSubmit() : form.submit()
      })

      this.querySelector("[data-filter-form]")?.addEventListener("submit", (event) => {
        event.currentTarget.querySelectorAll('input[type="number"]').forEach((input) => {
          if (input.value.trim() === "") input.disabled = true
        })
      })

      if (this.dialog) {
        // A click on the dimmed backdrop lands on the <dialog> itself.
        this.dialog.addEventListener("click", (event) => {
          if (event.target === this.dialog) this.closeFilters()
        })
        this.dialog.addEventListener("close", () => {
          document.documentElement.classList.remove("filter-panel-open")
          this.opener?.focus()
        })
      }
    }

    onClick(event) {
      const opener = event.target.closest("[data-filter-open]")
      if (opener) return this.openFilters(opener)
      if (event.target.closest("[data-filter-close]")) return this.closeFilters()
      const more = event.target.closest("[data-load-more]")
      if (more) {
        event.preventDefault()
        this.loadMore(more)
      }
    }

    openFilters(opener) {
      if (!this.dialog || this.dialog.open) return
      this.opener = opener
      if (typeof this.dialog.showModal === "function") {
        this.dialog.showModal()
        document.documentElement.classList.add("filter-panel-open")
      } else {
        this.dialog.setAttribute("open", "")
      }
    }

    closeFilters() {
      if (!this.dialog) return
      if (typeof this.dialog.close === "function") this.dialog.close()
      else this.dialog.removeAttribute("open")
    }

    async loadMore(link) {
      if (this.busy) return
      this.busy = true
      link.setAttribute("aria-busy", "true")
      link.classList.add("opacity-60")
      try {
        const url = new URL(link.href, window.location.href)
        url.searchParams.set("section_id", this.dataset.sectionId)
        const response = await fetch(url, { headers: { Accept: "text/html" } })
        if (!response.ok) throw new Error(String(response.status))
        const doc = new DOMParser().parseFromString(await response.text(), "text/html")
        const items = [...doc.querySelectorAll("[data-product-grid] > li")]
        const grid = this.querySelector("[data-product-grid]")
        if (!grid || !items.length) throw new Error("No products")
        grid.append(...items)
        const pager = this.querySelector("[data-pager]")
        const nextPager = doc.querySelector("[data-pager]")
        if (pager) nextPager ? pager.replaceWith(nextPager) : pager.remove()
        // "Showing 24 of 39 sets" → "Showing all 39 sets" once the last page is in.
        const showing = this.querySelector("[data-showing]")
        const nextShowing = doc.querySelector("[data-showing]")
        if (showing && nextShowing) showing.textContent = nextShowing.textContent
        const status = this.querySelector("[data-grid-status]")
        if (status) status.textContent = `${items.length} more ${items.length === 1 ? "set" : "sets"} loaded.`
        items[0].querySelector("a[href]")?.focus({ preventScroll: true })
        window.Zuve?.reveal?.(grid)
      } catch {
        // Fall back to the real page link.
        window.location.href = link.href
      } finally {
        this.busy = false
        link.removeAttribute("aria-busy")
        link.classList.remove("opacity-60")
      }
    }
  }

  customElements.define("collection-grid", CollectionGrid)
})()
