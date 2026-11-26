/*
 * Home page behaviour (loaded by sections/hero.liquid and sections/occasions-orbit.liquid).
 *   <hero-video>      the ZUVĒ intro film, injected only on screens ≥768px without
 *                     reduced motion (Report 1 Z-15); everyone else keeps the poster.
 *   <occasion-orbit>  the orbit slider: swaps the photo in the ellipse, the side
 *                     photos (previous / next) and the copy.
 */
(() => {
  if (!customElements.get("hero-video")) {
    class HeroVideo extends HTMLElement {
      connectedCallback() {
        this.wide = window.matchMedia("(min-width: 768px)")
        this.reduce = window.matchMedia("(prefers-reduced-motion: reduce)")
        this.update = () => this.render()
        this.wide.addEventListener("change", this.update)
        this.reduce.addEventListener("change", this.update)
        this.render()
      }
      disconnectedCallback() {
        this.wide.removeEventListener("change", this.update)
        this.reduce.removeEventListener("change", this.update)
      }
      render() {
        const show = this.wide.matches && !this.reduce.matches && Boolean(this.dataset.src)
        if (show && !this.video) {
          const video = document.createElement("video")
          video.setAttribute("aria-hidden", "true")
          video.muted = true
          video.autoplay = true
          video.loop = true
          video.playsInline = true
          video.preload = "metadata"
          if (this.dataset.poster) video.poster = this.dataset.poster
          video.className = "absolute inset-0 size-full object-cover"
          video.src = this.dataset.src
          this.append(video)
          this.video = video
          video.play?.().catch(() => {})
        } else if (!show && this.video) {
          this.video.remove()
          this.video = null
        }
      }
    }
    customElements.define("hero-video", HeroVideo)
  }

  if (!customElements.get("occasion-orbit")) {
    // Shows item `active` in a list of slot elements, replaying `animation` on the newcomer.
    const swap = (nodes, active, animation) => {
      nodes.forEach((node, i) => {
        if (i === active) {
          if (!node.hidden) return
          node.hidden = false
          node.classList.remove(animation)
          void node.offsetWidth
          node.classList.add(animation)
        } else {
          node.hidden = true
        }
      })
    }

    class OccasionOrbit extends HTMLElement {
      connectedCallback() {
        this.copies = [...this.querySelectorAll("[data-orbit-copy]")]
        this.count = this.copies.length
        this.index = 0
        this.querySelector("[data-orbit-prev]")?.addEventListener("click", () => this.go(-1))
        this.querySelector("[data-orbit-next]")?.addEventListener("click", () => this.go(1))
        // Theme Editor: selecting an occasion block shows it.
        this.onBlockSelect = (event) => {
          const i = this.copies.indexOf(event.target)
          if (i > -1) this.show(i)
        }
        document.addEventListener("shopify:block:select", this.onBlockSelect)
      }
      disconnectedCallback() {
        document.removeEventListener("shopify:block:select", this.onBlockSelect)
      }
      go(step) {
        if (this.count < 2) return
        this.show((this.index + step + this.count) % this.count)
      }
      show(i) {
        const n = this.count
        this.index = i
        swap([...this.querySelectorAll("[data-orbit-photo]")], i, "orbit-enter")
        swap([...this.querySelectorAll('[data-orbit-side="previous"] [data-orbit-item]')], (i - 1 + n) % n, "orbit-fade")
        swap([...this.querySelectorAll('[data-orbit-side="next"] [data-orbit-item]')], (i + 1) % n, "orbit-fade")
        swap(this.copies, i, "fade-swap")
      }
    }
    customElements.define("occasion-orbit", OccasionOrbit)
  }
})()
