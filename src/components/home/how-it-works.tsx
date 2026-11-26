import { ArrowRight } from "lucide-react"
import Image from "next/image"
import Link from "next/link"

import { CircleCheckIcon, HandPressIcon, HandSparklesIcon, RulerIcon } from "@/components/brand/feature-icons"
import { DrawnCurve } from "@/components/home/drawn-curve"
import { Parallax, Reveal } from "@/components/motion/reveal"
import { howItWorks } from "@/content/home"
import { cn } from "@/lib/utils"

const icons = { sparkles: HandSparklesIcon, press: HandPressIcon, check: CircleCheckIcon, ruler: RulerIcon }

// Desktop positions of the four step cards around the oval, measured from the
// template at 1440px (left %, top px) with their parallax travel.
const cardLayout = [
  { position: "xl:left-[21.8%] xl:top-[426px]", distance: 140 },
  { position: "xl:right-[4.4%] xl:top-[600px]", distance: 220 },
  { position: "xl:left-[4.4%] xl:top-[782px]", distance: 90 },
  { position: "xl:left-[56.7%] xl:top-[944px]", distance: 170 },
]

/**
 * How it works in 10 minutes (sitemap 1.9), in the template's tilted oval with
 * four floating cards. The oval plays the application video once it exists.
 */
export function HowItWorks() {
  const { media } = howItWorks

  return (
    <section className="px-gutter relative overflow-hidden pt-14 pb-16 md:pt-20 lg:pt-[100px] xl:h-[1250px] xl:pb-0">
      <Reveal>
        <h2 className="text-h1">
          {howItWorks.heading.map((line) => (
            <span key={line} className="block">
              {line}
            </span>
          ))}
        </h2>
      </Reveal>
      <Reveal delay={0.15} className="mt-5 flex flex-col gap-4 sm:flex-row sm:items-end sm:gap-10">
        <p className="max-w-[19rem]">{howItWorks.text}</p>
        <p className="text-serif-xl w-fit border-b border-black pb-1.5">{howItWorks.accent}</p>
      </Reveal>
      <Reveal delay={0.25} y={20} className="mt-4 flex flex-wrap gap-x-6 lg:mt-6 lg:gap-y-2">
        {howItWorks.links.map((link) => (
          <Link key={link.href} href={link.href} className="group inline-flex touch:min-h-12 items-center gap-2 text-lg">
            {link.label}
            <ArrowRight className="size-4 transition-transform group-hover:translate-x-1" aria-hidden />
          </Link>
        ))}
      </Reveal>

      <DrawnCurve className="absolute top-[110px] left-[54.5%] hidden w-[29%] xl:block" />

      <div className="relative mx-auto my-[16%] aspect-[1.55] w-[85%] xl:absolute xl:top-[355px] xl:left-[23%] xl:my-0 xl:w-[62%]">
        <div className="absolute inset-0 -rotate-[24deg] overflow-hidden rounded-[50%] bg-cloud">
          {media.video ? (
            <video
              src={media.video}
              poster={media.image}
              muted
              loop
              playsInline
              controls
              preload="none"
              className="size-full scale-[1.35] rotate-[24deg] object-cover"
            />
          ) : (
            <Image
              src={media.image}
              alt={media.alt}
              fill
              sizes="(min-width: 1280px) 62vw, 100vw"
              className="scale-[1.35] rotate-[24deg] object-cover"
            />
          )}
        </div>
      </div>

      <ol className="grid gap-4 sm:grid-cols-2 xl:contents">
        {howItWorks.steps.map((step, i) => {
          const Icon = icons[step.icon]
          return (
            <li key={step.title} className={cn("xl:absolute xl:w-[19%] xl:max-w-[274px]", cardLayout[i].position)}>
              <Parallax distance={cardLayout[i].distance}>
                <Reveal delay={i * 0.08} y={40}>
                  <div className="flex flex-col items-center rounded-lg bg-cloud px-6 pt-6 pb-7 text-center">
                    <span className="grid size-[58px] place-items-center rounded-full bg-white">
                      <Icon className="size-7" />
                    </span>
                    <h3 className="mt-5 font-semibold">{step.title}</h3>
                    <p className="mt-4">{step.text}</p>
                  </div>
                </Reveal>
              </Parallax>
            </li>
          )
        })}
      </ol>
    </section>
  )
}
