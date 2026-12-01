/*
 * Homepage behaviour, loaded by the home-* sections that need it (each guards
 * its custom element, so loading the file more than once is harmless).
 *   <home-tabs>    Accessible tabs: "Shop press-on nails" (PDF pages 1–2) and
 *                  the occasions (PDF page 4). Roving focus with the arrow keys,
 *                  Home and End. Elements with [data-tab-link="<panel id>"] (the
 *                  "Shop all" link) show only with their panel.
 *   <mood-toggle>  PDF page 3, Soft or Dark: aria-pressed buttons swap the photo
 *                  and the panel beside it.
 *   <loop-video>   PDF page 5: muted, looping application video with a pause / play
 *                  button. Plays only while in view, never by itself with reduced motion.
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

  const reduceMotion = () => window.matchMedia("(prefers-reduced-motion: reduce)").matches

  if (!customElements.get("home-tabs")) {
    class HomeTabs extends HTMLElement {
      connectedCallback() {
        this.tabs = [...this.querySelectorAll('[role="tab"]')]
        this.tabs.forEach((tab) => {
          tab.addEventListener("click", () => this.select(tab))
          tab.addEventListener("keydown", (event) => this.onKey(event, tab))
        })
        // Theme Editor: selecting a tab's block shows its panel.
        this.onBlockSelect = (event) => {
          if (!this.contains(event.target)) return
          const panel = event.target.closest('[role="tabpanel"]')
          const tab = panel && this.tabs.find((t) => t.getAttribute("aria-controls") === panel.id)
          if (tab) this.select(tab)
        }
        document.addEventListener("shopify:block:select", this.onBlockSelect)
      }
      disconnectedCallback() {
        document.removeEventListener("shopify:block:select", this.onBlockSelect)
      }
      onKey(event, tab) {
        const i = this.tabs.indexOf(tab)
        const last = this.tabs.length - 1
        const next = { ArrowRight: i === last ? 0 : i + 1, ArrowLeft: i === 0 ? last : i - 1, Home: 0, End: last }[event.key]
        if (next === undefined) return
        event.preventDefault()
        this.select(this.tabs[next], true)
      }
      select(tab, focus = false) {
        const id = tab.getAttribute("aria-controls")
        this.tabs.forEach((t) => {
          const on = t === tab
          t.setAttribute("aria-selected", String(on))
          t.tabIndex = on ? 0 : -1
          const panel = document.getElementById(t.getAttribute("aria-controls"))
          if (panel) panel.hidden = !on
        })
        this.querySelectorAll("[data-tab-link]").forEach((link) => (link.hidden = link.dataset.tabLink !== id))
        if (focus) tab.focus()
      }
    }
    customElements.define("home-tabs", HomeTabs)
  }

  if (!customElements.get("mood-toggle")) {
    class MoodToggle extends HTMLElement {
      connectedCallback() {
        this.buttons = [...this.querySelectorAll("[data-mood-button]")]
        this.buttons.forEach((button) => button.addEventListener("click", () => this.show(button.dataset.moodButton)))
      }
      show(mood) {
        if (this.dataset.mood === mood) return
        this.dataset.mood = mood
        this.buttons.forEach((button) => button.setAttribute("aria-pressed", String(button.dataset.moodButton === mood)))
        this.querySelectorAll("[data-mood-panel]").forEach((panel) => {
          const on = panel.dataset.moodPanel === mood
          panel.hidden = !on
          if (on) {
            panel.classList.remove("fade-swap")
            void panel.offsetWidth
            panel.classList.add("fade-swap")
          }
        })
      }
    }
    customElements.define("mood-toggle", MoodToggle)
  }

  if (!customElements.get("loop-video")) {
    class LoopVideo extends HTMLElement {
      connectedCallback() {
        this.video = this.querySelector("video")
        this.button = this.querySelector("[data-video-toggle]")
        if (!this.video) return
        this.video.muted = true
        this.video.loop = true
        this.video.playsInline = true
        this.userPaused = reduceMotion()
        this.sync = () => this.render()
        this.video.addEventListener("play", this.sync)
        this.video.addEventListener("pause", this.sync)
        this.button?.addEventListener("click", () => {
          if (this.video.paused) {
            this.userPaused = false
            this.play()
          } else {
            this.userPaused = true
            this.video.pause()
          }
        })
        // Play only while on screen, unless the shopper paused it.
        this.observer = new IntersectionObserver(([entry]) => {
          if (entry.isIntersecting && !this.userPaused) this.play()
          else if (!entry.isIntersecting && !this.video.paused) this.video.pause()
        })
        this.observer.observe(this)
        this.render()
      }
      disconnectedCallback() {
        this.observer?.disconnect()
      }
      play() {
        this.video.play()?.catch(() => this.render())
      }
      render() {
        if (!this.button) return
        const playing = !this.video.paused
        this.button.setAttribute("aria-label", playing ? this.button.dataset.pauseLabel : this.button.dataset.playLabel)
        this.button.querySelector("[data-icon-pause]").hidden = !playing
        this.button.querySelector("[data-icon-play]").hidden = playing
      }
    }
    customElements.define("loop-video", LoopVideo)
  }
})()
