import { ArrowRight, Droplet, Droplets, FlaskConical } from "lucide-react"
import Link from "next/link"

import { Reveal } from "@/components/motion/reveal"
import { SectionTitle } from "@/components/section-title"

// Pairs well with (sitemap 14.11). [CONFIRM] Zuve doesn't sell accessories yet,
// so these show as "Coming soon" with no price until they're in the catalogue.
const accessories = [
  { icon: Droplet, title: "Nail glue", text: "For longer wear at weddings, functions and long events." },
  { icon: FlaskConical, title: "Glue remover", text: "Helps glued nails come off gently, without pulling." },
  { icon: Droplets, title: "Cuticle oil", text: "Keeps natural nails and cuticles conditioned between sets." },
]

export function PairsWellWith() {
  return (
    <section className="px-gutter pb-16 md:pb-20 lg:pb-[100px]">
      <Reveal className="flex flex-col items-start gap-1 sm:flex-row sm:items-end sm:justify-between sm:gap-6">
        <SectionTitle top="Pairs well" bottom="with" />
        <Link href="/collections/accessories" className="group inline-flex shrink-0 items-center gap-2 text-lg touch:min-h-12 sm:mb-2">
          <span className="border-b border-black">Shop accessories</span>
          <ArrowRight className="size-4 transition-transform group-hover:translate-x-1" aria-hidden />
        </Link>
      </Reveal>
      <ul className="mt-8 grid gap-4 sm:grid-cols-2 md:mt-10 md:grid-cols-3 lg:mt-14">
        {accessories.map(({ icon: Icon, title, text }, i) => (
          <li key={title}>
            <Reveal delay={i * 0.06} y={40} className="h-full">
              <Link
                href="/collections/accessories"
                className="relative flex h-full flex-col items-center rounded-lg bg-cloud px-6 pt-6 pb-7 text-center transition-colors hover:bg-cloud/70"
              >
                <span className="absolute top-3 right-3 rounded-full bg-white px-3 py-1 text-sm">Coming soon</span>
                <span className="grid size-[58px] place-items-center rounded-full bg-white">
                  <Icon className="size-7" strokeWidth={1.5} aria-hidden />
                </span>
                <h3 className="mt-5 font-semibold">{title}</h3>
                <p className="mt-4">{text}</p>
              </Link>
            </Reveal>
          </li>
        ))}
      </ul>
    </section>
  )
}
