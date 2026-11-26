import { ArrowRight, Mail, Sparkles, Truck } from "lucide-react"
import Link from "next/link"

import { NewsletterForm } from "@/components/layout/newsletter-form"
import { Reveal } from "@/components/motion/reveal"
import { SectionTitle } from "@/components/section-title"
import { formatPrice, offers, policy } from "@/config/policies"
import { siteConfig } from "@/config/site"

const button =
  "inline-flex h-[52px] items-center justify-center gap-2 rounded-xl px-6 font-medium transition-opacity hover:opacity-85 max-[479px]:w-full"

/** "Mix any two" prompt (sitemap "Bundle Prompt"). */
export function BundlePrompt() {
  return (
    <section className="px-gutter py-10 md:py-14">
      <Reveal className="flex flex-col gap-6 rounded-lg bg-slate p-6 text-white md:flex-row md:items-center md:justify-between md:p-10">
        <div>
          <h2>
            <span className="text-h2 block font-semibold">Mix any two</span>
            <span className="text-serif-lg block">match any mood</span>
          </h2>
          <p className="mt-3 max-w-[32rem] text-white/85">
            Build a bundle of {offers.bundle}. Two sets are the easiest way to free shipping, which starts at{" "}
            {formatPrice(policy.freeShippingFrom)}.
          </p>
        </div>
        <Link href="/pages/build-your-bundle" className={`${button} shrink-0 bg-white text-black`}>
          Build a bundle <ArrowRight className="size-4" aria-hidden />
        </Link>
      </Reveal>
    </section>
  )
}

/** "Can't decide?" prompt into the finder (sitemap "Find My Set Prompt"). */
export function FindMySetPrompt() {
  return (
    <section className="px-gutter py-10 md:py-14">
      <Reveal className="flex flex-col gap-6 rounded-lg bg-cloud p-6 md:flex-row md:items-center md:justify-between md:p-10">
        <div className="flex gap-4">
          <span className="grid size-12 shrink-0 place-items-center rounded-full bg-white">
            <Sparkles className="size-5" aria-hidden />
          </span>
          <div>
            <h2 className="text-h2 font-semibold">Can’t decide?</h2>
            <p className="mt-2 max-w-[32rem]">Answer four quick questions about your mood, shape and plans, and we’ll match you to a set.</p>
          </div>
        </div>
        <Link href="/pages/find-my-set" className={`${button} shrink-0 bg-black text-white`}>
          Find My Set <ArrowRight className="size-4" aria-hidden />
        </Link>
      </Reveal>
    </section>
  )
}

/** Delivery cut-off banner. Order-by dates are added once the client confirms them. */
export function CutoffBanner({ event, text }: { event: string; text: string }) {
  return (
    <section className="px-gutter py-6">
      <div className="flex flex-col gap-3 rounded-lg bg-black p-5 text-white sm:flex-row sm:items-center sm:gap-5 md:p-6">
        <Truck className="size-6 shrink-0" strokeWidth={1.5} aria-hidden />
        <p className="flex-1">
          <span className="font-semibold">{event}: </span>
          {text}
        </p>
        <Link href="/policies/shipping-policy" className="text-link shrink-0 text-white">
          Shipping times
        </Link>
      </div>
    </section>
  )
}

/** Group, bridal-party and gifting orders: an email prompt. */
export function GroupPrompt({ title, text }: { title: string; text: string }) {
  const href = `mailto:${siteConfig.email}?subject=${encodeURIComponent(`Group order: ${title}`)}`
  return (
    <section className="px-gutter py-10 md:py-14">
      <Reveal className="grid gap-6 rounded-lg border border-cloud p-6 md:grid-cols-[minmax(0,1fr)_auto] md:items-center md:p-10">
        <div>
          <h2 className="text-h2 font-semibold">{title}</h2>
          <p className="mt-3 max-w-[38rem]">{text}</p>
        </div>
        <a href={href} className={`${button} bg-black text-white`}>
          <Mail className="size-4" aria-hidden /> Email us
        </a>
      </Reveal>
    </section>
  )
}

/** Drop or restock alert sign-up. */
export function SignupPrompt({ title, text }: { title: string; text: string }) {
  return (
    <section className="px-gutter py-10 md:py-14">
      <Reveal className="grid gap-6 rounded-lg bg-cloud-soft p-6 md:grid-cols-2 md:items-end md:gap-10 md:p-10">
        <div>
          <h2 className="text-h2 font-semibold">{title}</h2>
          <p className="mt-3 max-w-[32rem]">{text}</p>
        </div>
        <NewsletterForm tone="light" />
      </Reveal>
    </section>
  )
}

/** Two-column note: section title left, copy and points right. */
export function NoteBlock({ top, bottom, text, points }: { top: string; bottom: string; text: string; points?: string[] }) {
  return (
    <section className="px-gutter py-16 md:py-20 lg:py-[100px]">
      <div className="grid gap-6 lg:grid-cols-12 lg:gap-10">
        <Reveal className="lg:col-span-5">
          <SectionTitle top={top} bottom={bottom} />
        </Reveal>
        <Reveal delay={0.1} className="lg:col-span-6 lg:col-start-7">
          <p className="text-lead">{text}</p>
          {points && (
            <ul className="mt-6 divide-y divide-cloud border-y border-cloud">
              {points.map((point) => (
                <li key={point} className="py-3">
                  – {point}
                </li>
              ))}
            </ul>
          )}
        </Reveal>
      </div>
    </section>
  )
}

/** Numbered tip cards in the template's feature-card style. */
export function TipsBlock({ top, bottom, items }: { top: string; bottom: string; items: { title: string; text: string }[] }) {
  return (
    <section className="px-gutter py-16 md:py-20 lg:py-[100px]">
      <Reveal>
        <SectionTitle top={top} bottom={bottom} />
      </Reveal>
      <ol className="mt-8 grid gap-4 sm:grid-cols-2 md:mt-12 lg:grid-cols-4">
        {items.map((item, i) => (
          <li key={item.title}>
            <Reveal delay={i * 0.06} y={30} className="h-full">
              <div className="h-full rounded-lg bg-cloud p-6">
                <span className="text-serif-lg block">{String(i + 1).padStart(2, "0")}</span>
                <h3 className="mt-4 font-semibold">{item.title}</h3>
                <p className="mt-3">{item.text}</p>
              </div>
            </Reveal>
          </li>
        ))}
      </ol>
    </section>
  )
}

/** Longer SEO copy at the foot of a page. */
export function SeoBlock({ heading, paragraphs }: { heading: string; paragraphs: string[] }) {
  return (
    <section className="px-gutter py-12 md:py-16">
      <div className="max-w-[46rem]">
        <h2 className="text-lg font-semibold">{heading}</h2>
        <div className="mt-3 space-y-3 text-mist">
          {paragraphs.map((p) => (
            <p key={p}>{p}</p>
          ))}
        </div>
      </div>
    </section>
  )
}
