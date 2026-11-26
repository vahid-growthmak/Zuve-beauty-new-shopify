import Image from "next/image"
import Link from "next/link"

import { Reveal } from "@/components/motion/reveal"
import type { Link as LinkItem } from "@/content/types"

/** The template's pinned full-bleed band: photo stays put while the copy scrolls over it. */
export function PhotoBand({
  lines,
  text,
  image,
  link,
}: {
  lines: [string, string]
  text: string
  image: string
  link?: LinkItem
}) {
  return (
    <section className="relative text-white">
      <div aria-hidden className="absolute inset-0">
        <div className="sticky top-0 h-svh overflow-hidden">
          <Image src={image} alt="" fill sizes="100vw" className="object-cover" />
          <div className="absolute inset-0 bg-black/45" />
        </div>
      </div>
      <div className="px-gutter relative flex min-h-[70svh] flex-col justify-end py-16 md:py-20 lg:min-h-svh lg:pb-[100px]">
        <Reveal>
          <h2 className="text-band">
            {lines.map((line) => (
              <span key={line} className="block">
                {line}
              </span>
            ))}
          </h2>
        </Reveal>
        <Reveal delay={0.1} className="mt-6 flex flex-col gap-4 md:mt-10 md:flex-row md:items-end md:justify-between md:gap-10">
          <p className="text-lead max-w-[34rem]">{text}</p>
          {link && (
            <Link href={link.href} className="text-link text-lead w-fit shrink-0">
              {link.label}
            </Link>
          )}
        </Reveal>
      </div>
    </section>
  )
}
