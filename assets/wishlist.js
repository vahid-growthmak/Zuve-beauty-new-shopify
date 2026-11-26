/*
 * Wishlist page (sitemap 38.2): renders the saved handles (Zuve.wishlist) as
 * product cards via Zuve.fetchCards(), with a Remove link under each, and
 * re-renders whenever the wishlist changes. Sets that no longer exist or have
 * sold out are skipped by fetchCards.
 */
(() => {
  const escapeHtml = (value) =>
    String(value).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c])

  class WishlistGrid extends HTMLElement {
    connectedCallback() {
      this.$ = (selector) => this.querySelector(selector)
      this.onChange = () => this.render()
      document.addEventListener("wishlist:change", this.onChange)
      this.$("[data-list]").addEventListener("click", (event) => {
        const remove = event.target.closest("[data-remove]")
        if (remove) window.Zuve.wishlist.toggle(remove.dataset.remove)
      })
      this.render()
    }

    disconnectedCallback() {
      document.removeEventListener("wishlist:change", this.onChange)
    }

    async render() {
      const token = (this.token = {})
      const handles = window.Zuve.wishlist.get()
      const cards = handles.length ? await window.Zuve.fetchCards(handles, "grid") : []
      if (token !== this.token) return // A newer render started meanwhile.

      // fetchCards drops missing/sold-out sets, so pair cards back with their handles.
      const parser = new DOMParser()
      const items = cards.map((html) => {
        const link = parser.parseFromString(html, "text/html").querySelector("a[href*='/products/']")
        const path = (link?.getAttribute("href") || "").split("?")[0]
        const handle = decodeURIComponent(path.split("/products/")[1] || "")
        return { html, handle, name: link?.textContent.trim() || "" }
      })

      this.$("[data-loading]").hidden = true
      this.$("[data-empty]").hidden = items.length > 0
      this.$("[data-filled]").hidden = items.length === 0
      this.$("[data-count]").textContent = `${items.length} saved ${items.length === 1 ? "set" : "sets"}. Saved on this device.`
      this.$("[data-list]").innerHTML = items
        .map(
          ({ html, handle, name }) => `<li class="min-w-0">${html}
            <button type="button" data-remove="${escapeHtml(handle)}" class="mt-1 inline-flex min-h-12 cursor-pointer items-center text-sm underline underline-offset-4">Remove<span class="sr-only"> ${escapeHtml(name)}</span></button>
          </li>`,
        )
        .join("")
      window.Zuve.reveal?.(this)
    }
  }

  if (!customElements.get("wishlist-grid")) customElements.define("wishlist-grid", WishlistGrid)
})()
