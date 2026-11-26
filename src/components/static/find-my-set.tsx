"use client"

import { ArrowLeft, RotateCcw } from "lucide-react"
import Link from "next/link"
import { useState } from "react"

import { NewsletterForm } from "@/components/layout/newsletter-form"
import { ProductCard } from "@/components/product/product-card"
import { offers } from "@/config/policies"
import { bestsellers, products, type Occasion, type Product } from "@/config/products"
import { cn } from "@/lib/utils"

type Answers = { occasion?: Occasion | "any"; mood?: Product["mood"] | "any"; length?: Product["length"] | "any"; shape?: Product["shape"] | "any" }

const questions = [
  {
    key: "occasion",
    title: "What are they for?",
    options: [
      { value: "everyday", label: "Everyday" },
      { value: "work", label: "Work" },
      { value: "party", label: "A night out" },
      { value: "festive", label: "Festive" },
      { value: "bridal", label: "A wedding" },
      { value: "any", label: "Not sure yet" },
    ],
  },
  {
    key: "mood",
    title: "Which mood feels like you?",
    options: [
      { value: "soft-muse", label: "Soft Muse", hint: "Nudes, pastels, florals" },
      { value: "dark-siren", label: "Dark Siren", hint: "Crimson, burgundy, black" },
      { value: "any", label: "A bit of both" },
    ],
  },
  {
    key: "length",
    title: "How long do you like them?",
    options: [
      { value: "Short", label: "Short", hint: "Easy for typing and cooking" },
      { value: "Medium", label: "Medium", hint: "The everyday sweet spot" },
      { value: "Long", label: "Long", hint: "Full drama" },
      { value: "any", label: "Any length" },
    ],
  },
  {
    key: "shape",
    title: "Pick a shape",
    options: [
      { value: "Almond", label: "Almond" },
      { value: "Square", label: "Square" },
      { value: "Coffin", label: "Coffin" },
      { value: "Oval", label: "Oval" },
      { value: "Squoval", label: "Squoval" },
      { value: "any", label: "Surprise me" },
    ],
  },
] as const

/** Scores every in-stock set against the answers; bestsellers break ties. */
function match(answers: Answers) {
  const rank = new Map(bestsellers(products.length).map((p, i) => [p.slug, i]))
  return products
    .map((p) => {
      let score = 0
      if (answers.occasion && answers.occasion !== "any" && p.occasions.includes(answers.occasion)) score += 3
      if (answers.mood && answers.mood !== "any" && p.mood === answers.mood) score += 3
      if (answers.length && answers.length !== "any" && p.length === answers.length) score += 2
      if (answers.shape && answers.shape !== "any" && p.shape === answers.shape) score += 2
      return { p, score }
    })
    .sort((a, b) => b.score - a.score || (rank.get(a.p.slug) ?? 99) - (rank.get(b.p.slug) ?? 99))
    .slice(0, 6)
    .map(({ p }) => p)
}

/** Find My Set (sitemap page 15): four questions, matched in-stock results, optional capture. */
export function FindMySet() {
  const [step, setStep] = useState(0)
  const [answers, setAnswers] = useState<Answers>({})
  const done = step >= questions.length
  const question = questions[Math.min(step, questions.length - 1)]

  return (
    <>
      <section className="px-gutter py-12 md:py-16 lg:py-[100px]">
        {!done ? (
          <div className="mx-auto max-w-[52rem]">
            <div className="flex items-center justify-between gap-4">
              <p className="text-sm text-mist">
                Question {step + 1} of {questions.length}
              </p>
              {step > 0 && (
                <button type="button" onClick={() => setStep((s) => s - 1)} className="inline-flex min-h-12 items-center gap-2 text-sm underline underline-offset-4">
                  <ArrowLeft className="size-4" aria-hidden /> Back
                </button>
              )}
            </div>
            <div className="mt-3 h-1 rounded-full bg-cloud" aria-hidden>
              <div className="h-1 rounded-full bg-black transition-[width] duration-500" style={{ width: `${(step / questions.length) * 100}%` }} />
            </div>
            <fieldset className="mt-10">
              <legend className="text-h1 max-md:text-[2rem]">{question.title}</legend>
              <div className="mt-8 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
                {question.options.map((option) => {
                  const selected = answers[question.key] === option.value
                  return (
                    <button
                      key={option.value}
                      type="button"
                      aria-pressed={selected}
                      onClick={() => {
                        setAnswers((a) => ({ ...a, [question.key]: option.value }))
                        setStep((s) => s + 1)
                      }}
                      className={cn(
                        "flex min-h-[4.5rem] flex-col items-start justify-center rounded-xl border px-5 py-4 text-left transition-colors",
                        selected ? "border-black bg-black text-white" : "border-black/20 bg-white hover:border-black",
                      )}
                    >
                      <span className="text-lg font-medium">{option.label}</span>
                      {"hint" in option && <span className={cn("text-sm", selected ? "text-white/75" : "text-mist")}>{option.hint}</span>}
                    </button>
                  )
                })}
              </div>
            </fieldset>
          </div>
        ) : (
          <div>
            <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
              <h2>
                <span className="text-h1 block">Your matches</span>
                <span className="text-serif-xl block">made for you</span>
              </h2>
              <button
                type="button"
                onClick={() => {
                  setAnswers({})
                  setStep(0)
                }}
                className="inline-flex min-h-12 items-center gap-2 underline underline-offset-4"
              >
                <RotateCcw className="size-4" aria-hidden /> Start again
              </button>
            </div>
            <ul className="mt-8 grid grid-cols-2 gap-2 sm:grid-cols-3 sm:gap-3 md:mt-12 lg:gap-4">
              {match(answers).map((product) => (
                <li key={product.slug} className="min-w-0">
                  <ProductCard product={product} layout="grid" />
                </li>
              ))}
            </ul>
            <Link href="/collections/all" className="text-link mt-6 text-lg">
              Browse every set
            </Link>
          </div>
        )}
      </section>

      {/* 15.5 Capture offer */}
      {done && (
        <section className="px-gutter pb-16 md:pb-20">
          <div className="grid gap-6 rounded-lg bg-slate p-6 text-white md:grid-cols-2 md:items-end md:gap-10 md:p-10">
            <div>
              <h2 className="text-h2 font-semibold">Save your matches</h2>
              <p className="mt-3 max-w-[32rem] text-white/85">
                Get your results by email, plus {offers.firstOrder}. You can unsubscribe at any time, and we’ll only email you about Zuve.
              </p>
            </div>
            <NewsletterForm tone="dark" />
          </div>
        </section>
      )}
    </>
  )
}
