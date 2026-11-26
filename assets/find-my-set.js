/*
 * Find My Set (sitemap page 15). Scores every in-stock set against the answers
 * (occasion and mood 3 points each, length and shape 2) and shows the top six;
 * bestsellers break ties, then catalogue order. Cards come from the shared
 * product-card snippet via Zuve.fetchCards().
 */
(() => {
  const readJson = (selector, fallback) => {
    try {
      return JSON.parse(document.querySelector(selector)?.textContent || "")
    } catch {
      return fallback
    }
  }

  class FindMySet extends HTMLElement {
    connectedCallback() {
      this.catalogue = readJson("[data-find-my-set-catalogue]", []).filter((p) => p.available)
      this.bestsellers = readJson("[data-find-my-set-bestsellers]", [])
      this.questions = [...this.querySelectorAll("[data-question]")]
      this.answers = {}
      this.step = 0

      this.quiz = this.querySelector("[data-quiz]")
      this.results = this.querySelector("[data-results]")
      this.capture = this.querySelector("[data-capture]")
      this.matches = this.querySelector("[data-matches]")
      this.back = this.querySelector("[data-back]")
      this.progress = this.querySelector("[data-progress]")
      this.stepNumber = this.querySelector("[data-step-number]")

      this.questions.forEach((fieldset) => {
        fieldset.querySelectorAll("[data-option]").forEach((button) => {
          button.addEventListener("click", () => this.answer(fieldset.dataset.question, button.dataset.option))
        })
      })
      this.back?.addEventListener("click", () => this.go(this.step - 1))
      this.querySelector("[data-restart]")?.addEventListener("click", () => {
        this.answers = {}
        this.go(0)
      })

      // Coming back from the email sign-up: keep the confirmation in view.
      if (new URLSearchParams(window.location.search).has("customer_posted") && this.capture) this.capture.hidden = false
      this.go(0)
    }

    answer(key, value) {
      this.answers[key] = value
      this.go(this.step + 1)
    }

    go(step) {
      this.step = Math.max(0, step)
      const done = this.step >= this.questions.length
      this.quiz.hidden = done
      this.results.hidden = !done
      if (done) {
        if (this.capture) this.capture.hidden = false
        this.showMatches()
        return
      }
      this.questions.forEach((fieldset, i) => {
        fieldset.hidden = i !== this.step
        const selected = this.answers[fieldset.dataset.question]
        fieldset.querySelectorAll("[data-option]").forEach((button) => {
          button.setAttribute("aria-pressed", String(button.dataset.option === selected))
        })
      })
      if (this.back) this.back.hidden = this.step === 0
      if (this.stepNumber) this.stepNumber.textContent = this.step + 1
      if (this.progress) this.progress.style.width = `${(this.step / this.questions.length) * 100}%`
    }

    match() {
      const a = this.answers
      const wants = (key) => a[key] && a[key] !== "any"
      const rank = new Map(this.bestsellers.map((handle, i) => [handle, i]))
      return this.catalogue
        .map((p, index) => {
          let score = 0
          const occasions = (p.occasions || []).map((o) => String(o).toLowerCase())
          if (wants("occasion") && occasions.includes(a.occasion.toLowerCase())) score += 3
          if (wants("mood") && p.mood === a.mood) score += 3
          if (wants("length") && p.length === a.length) score += 2
          if (wants("shape") && p.shape === a.shape) score += 2
          return { p, score, index }
        })
        .sort((x, y) => y.score - x.score || (rank.get(x.p.handle) ?? 99) - (rank.get(y.p.handle) ?? 99) || x.index - y.index)
        .slice(0, 6)
        .map(({ p }) => p.handle)
    }

    async showMatches() {
      const handles = this.match()
      this.matches.setAttribute("aria-busy", "true")
      this.matches.innerHTML = ""
      const cards = await window.Zuve.fetchCards(handles, "grid")
      this.matches.innerHTML = cards.map((card) => `<li class="min-w-0">${card}</li>`).join("")
      this.matches.removeAttribute("aria-busy")
      window.Zuve.reveal?.(this.matches)
      this.results.querySelector("h2")?.scrollIntoView({ block: "nearest", behavior: window.Zuve.reduceMotion?.() ? "auto" : "smooth" })
    }
  }

  if (!customElements.get("find-my-set")) customElements.define("find-my-set", FindMySet)
})()
