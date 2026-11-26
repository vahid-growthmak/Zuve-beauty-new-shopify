import { ArrowRight, Package } from "lucide-react"
import Link from "next/link"

import { CircleCheckIcon, HandSparklesIcon } from "@/components/brand/feature-icons"
import { Reveal } from "@/components/motion/reveal"
import { SectionTitle } from "@/components/section-title"
import { claims, formatPrice, policy } from "@/config/policies"
import { moods, type Product } from "@/config/products"

/**
 * Description & details (sitemap 14.9): soft gel, wear time, reuse and box
 * contents from one set of numbers (src/config/policies.ts), in the template's
 * feature-card style.
 */
export function ProductDetails({ product }: { product: Product }) {
  const cards = [
    {
      icon: HandSparklesIcon,
      title: "Soft gel",
      text: "Flexible soft gel in salon shapes and finishes, so it looks salon-done rather than plastic.",
    },
    {
      icon: CircleCheckIcon,
      title: "Wear time",
      text: `About ${claims.wearWithTabs} with the adhesive tabs in the box. Nail glue holds longer for big events.`,
    },
    {
      icon: HandSparklesIcon,
      title: "Reuse",
      text: `Remove them gently and wear the set again, ${claims.reuse}. That’s about ${formatPrice(Math.round(product.price / claims.reuseCount))} a wear.`,
    },
    {
      icon: Package,
      title: "In the box",
      text: `${product.nails} nails, ${policy.inTheBox.join(", ").toLowerCase()}. Nail glue isn’t included.`,
    },
  ]

  return (
    <section className="px-gutter py-16 md:py-20 lg:py-[100px]">
      <Reveal className="grid gap-8 lg:grid-cols-12">
        <SectionTitle top="The details" bottom="soft gel, explained" className="lg:col-span-5" />
        <div className="lg:col-span-6 lg:col-start-7">
          <p className="text-lead">
            {product.name} is a {product.length.toLowerCase()} {product.shape.toLowerCase()} set of {product.nails}{" "}
            reusable soft-gel press-on nails in a {product.finish.toLowerCase().replace("french", "French")} finish, from the{" "}
            {moods[product.mood].name} collection. On in {claims.applyTime}.
          </p>
          <Link href="/pages/press-on-nails-vs-nail-extensions" className="group mt-3 inline-flex items-center gap-2 text-lg touch:min-h-12 lg:mt-5">
            <span className="border-b border-black">Press-on nails vs extensions</span>
            <ArrowRight className="size-4 transition-transform group-hover:translate-x-1" aria-hidden />
          </Link>
        </div>
      </Reveal>
      <ul className="mt-8 grid gap-4 sm:grid-cols-2 md:mt-12 lg:mt-[70px] lg:grid-cols-4">
        {cards.map(({ icon: Icon, title, text }, i) => (
          <li key={title}>
            <Reveal delay={i * 0.06} y={40} className="h-full">
              <div className="flex h-full flex-col items-center rounded-lg bg-cloud px-6 pt-6 pb-7 text-center">
                <span className="grid size-[58px] place-items-center rounded-full bg-white">
                  <Icon className="size-7" strokeWidth={1.5} />
                </span>
                <h3 className="mt-5 font-semibold">{title}</h3>
                <p className="mt-4">{text}</p>
              </div>
            </Reveal>
          </li>
        ))}
      </ul>
    </section>
  )
}
