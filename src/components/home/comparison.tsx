import Image from "next/image"
import Link from "next/link"

import { ArrowCircle } from "@/components/arrow-button"
import { Parallax, Reveal } from "@/components/motion/reveal"
import { SectionTitle } from "@/components/section-title"
import { comparison } from "@/content/home"
import { cn } from "@/lib/utils"

const tones = {
  white: "bg-white text-black",
  cloud: "bg-cloud text-black",
  slate: "bg-slate text-white",
}

// Each card sits 130px lower than the last on desktop, as in the template.
const offsets = ["lg:mt-0", "lg:mt-[130px]", "lg:mt-[260px]"]

/**
 * Salon vs Zuve (sitemap 1.7), in the template's staggered pricing cards over
 * a full-bleed photo. Brand-verified figures only.
 */
export function Comparison() {
  return (
    <section className="relative overflow-hidden">
      <Image src={comparison.image.src} alt={comparison.image.alt} fill sizes="100vw" className="object-cover" />
      <div aria-hidden className="absolute inset-0 bg-black/30" />

      <div className="px-gutter relative py-16 md:py-24 lg:pt-[200px] lg:pb-[220px]">
        <Reveal>
          <SectionTitle top={comparison.top} bottom={comparison.bottom} align="center" className="text-white" />
        </Reveal>

        <ul className="mx-auto mt-10 grid max-w-xl gap-4 md:mt-14 md:gap-5 lg:mt-20 lg:max-w-none lg:grid-cols-3 lg:gap-[3.9vw] lg:px-[3.1vw]">
          {comparison.cards.map((card, i) => (
            <li key={card.label} className={offsets[i]}>
              <Parallax distance={(i + 1) * 60}>
                <Reveal delay={i * 0.1} y={50}>
                  <Link
                    href={card.href}
                    className={cn(
                      "group relative flex flex-col rounded-lg p-6 pb-20 md:p-10 md:pb-20 lg:min-h-[34rem] lg:p-[60px] lg:pb-[70px]",
                      tones[card.tone],
                    )}
                  >
                    <span>{card.label}</span>
                    <span className="mt-5 text-[2.25rem] leading-none md:text-[2.5rem] lg:mt-6 lg:text-5xl">{card.price}</span>
                    {card.unit && <span className={cn("mt-2 text-sm", card.tone === "slate" ? "text-white/70" : "text-mist")}>{card.unit}</span>}
                    <span className="text-lead mt-5 lg:mt-8">{card.text}</span>
                    <ul className="text-lead mt-auto space-y-1.5 pt-8 lg:pt-12">
                      {card.points.map((point) => (
                        <li key={point}>– {point}</li>
                      ))}
                    </ul>
                    <ArrowCircle className={cn("absolute right-4 bottom-4", card.tone === "slate" && "bg-white text-black")} />
                  </Link>
                </Reveal>
              </Parallax>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
