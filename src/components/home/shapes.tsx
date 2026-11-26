import { ArrowRight } from "lucide-react"
import Image from "next/image"
import Link from "next/link"

import { NailShapeIcon } from "@/components/brand/nail-shapes"
import { Reveal } from "@/components/motion/reveal"
import { lengthLinks, shapeLinks } from "@/config/site"
import { shapes } from "@/content/home"

/** Shop by shape & length (sitemap 1.5) in the template's split "SERVICE" panel. */
export function Shapes() {
  return (
    <section className="grid grid-cols-1 bg-cloud-soft lg:grid-cols-2">
      <div className="px-gutter flex flex-col justify-center py-14 md:py-16 lg:py-[70px] lg:pr-10">
        <Reveal>
          <h2>
            <span className="text-serif-xl block">{shapes.italic}</span>
            <span className="text-h1 mt-1 block">{shapes.top}</span>
          </h2>
          <p className="mt-5 max-w-[25rem]">{shapes.text}</p>
        </Reveal>

        <ul className="mt-8 space-y-1 md:mt-10 lg:mt-[70px] lg:space-y-3">
          {shapeLinks.map((shape, i) => (
            <li key={shape.href}>
              <Reveal delay={i * 0.06} y={20}>
                <Link href={shape.href} className="group inline-flex touch:min-h-12 items-center gap-4 text-lg md:text-xl">
                  <NailShapeIcon shape={shape.title} className="h-9 w-6 shrink-0" />
                  {shape.title} press-on nails
                  <ArrowRight className="size-4 transition-transform group-hover:translate-x-1" aria-hidden />
                </Link>
              </Reveal>
            </li>
          ))}
        </ul>

        <Reveal delay={0.2} y={20} className="mt-8 lg:mt-10">
          <p className="text-sm font-semibold uppercase">By length</p>
          <ul className="mt-3 flex flex-wrap gap-2">
            {lengthLinks.map((length) => (
              <li key={length.href}>
                <Link
                  href={length.href}
                  className="inline-flex touch:min-h-12 items-center rounded-full border border-black px-5 py-2 transition-colors hover:bg-black hover:text-white"
                >
                  {length.title}
                </Link>
              </li>
            ))}
          </ul>
        </Reveal>
      </div>
      <div className="relative aspect-square sm:aspect-[4/3] md:aspect-[16/10] lg:aspect-auto lg:min-h-[46rem]">
        <Image src={shapes.image.src} alt={shapes.image.alt} fill sizes="(min-width: 1024px) 50vw, 100vw" className="object-cover" />
      </div>
    </section>
  )
}
