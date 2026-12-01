/*
 * Homepage behaviour, loaded by the home-* sections that need it (each guards
 * its custom element, so loading the file more than once is harmless).
 *   <home-tabs>    Accessible tabs: §5 Bestsellers / New In and §10 occasions.
 *                  Roving focus with the arrow keys, Home and End. Elements with
 *                  [data-tab-link="<panel id>"] (the "Shop all" link) show only with
 *                  their panel; [data-tabs-prev] / [data-tabs-next] scroll the visible rail.
 *   <mood-toggle>  §8 Soft or Dark: aria-pressed buttons swap the panels and set
 *                  data-mood, which recolours the band (blush / deep wine).
 *   <loop-video>   §12 muted, looping application video with a pause / play
 *                  button. Plays only while in view, never by itself with reduced motion.
 */
(() => {
  const reduceMotion = () => window.matchMedia("(prefers-reduced-motion: reduce)").matches

  if (!customElements.get("home-tabs")) {
    class HomeTabs extends HTMLElement {
      connectedCallback() {
        this.tabs = [...this.querySelectorAll('[role="tab"]')]
        this.tabs.forEach((tab) => {
          tab.addEventListener("click", () => this.select(tab))
          tab.addEventListener("keydown", (event) => this.onKey(event, tab))
        })
        this.querySelector("[data-tabs-prev]")?.addEventListener("click", () => this.move(-1))
        this.querySelector("[data-tabs-next]")?.addEventListener("click", () => this.move(1))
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
      move(direction) {
        const track = [...this.querySelectorAll("[data-carousel-track]")].find((el) => !el.closest("[hidden]"))
        if (!track) return
        const card = track.firstElementChild
        const gap = parseFloat(getComputedStyle(track).columnGap) || 0
        track.scrollBy({
          left: direction * ((card ? card.offsetWidth : track.clientWidth * 0.8) + gap),
          behavior: reduceMotion() ? "auto" : "smooth",
        })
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
