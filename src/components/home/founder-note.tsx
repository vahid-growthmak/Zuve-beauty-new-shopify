import Image from "next/image"
import Link from "next/link"

import { Reveal } from "@/components/motion/reveal"
import { founder } from "@/content/home"

/**
 * Founder note (sitemap 1.12) in the template's split panel. [CONFIRM] Swap the
 * photo for real founder photography and add names once the client confirms.
 */
export function FounderNote() {
  return (
    <section className="grid grid-cols-1 lg:grid-cols-2">
      <div className="relative aspect-square sm:aspect-[4/3] md:aspect-[16/10] lg:aspect-auto lg:min-h-[44rem]">
        <Image src={founder.image.src} alt={founder.image.alt} fill sizes="(min-width: 1024px) 50vw, 100vw" className="object-cover" />
      </div>
      <div className="px-gutter flex flex-col justify-center py-14 md:py-16 lg:py-[70px] lg:pl-[60px]">
        <Reveal>
          <h2>
            <span className="text-h1 block">{founder.top}</span>
            <span className="text-serif-xl block">{founder.bottom}</span>
          </h2>
        </Reveal>
        <Reveal delay={0.1} className="text-lead mt-6 max-w-[34rem] space-y-4 lg:mt-8 lg:space-y-5">
          {founder.paragraphs.map((p) => (
            <p key={p}>{p}</p>
          ))}
        </Reveal>
        <Reveal delay={0.2} className="mt-8 lg:mt-10">
          <p className="text-serif-lg">{founder.signoff}</p>
          <p className="mt-1 text-mist">{founder.place}</p>
          <Link href={founder.link.href} className="text-link mt-4 text-lg lg:mt-8">
            {founder.link.label}
          </Link>
        </Reveal>
      </div>
    </section>
  )
}
