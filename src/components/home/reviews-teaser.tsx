import { ArrowUpRight } from "lucide-react"
import Image from "next/image"
import Link from "next/link"

import { Reveal } from "@/components/motion/reveal"
import { SectionTitle } from "@/components/section-title"
import { reviews } from "@/content/home"

// Judge.me photo reviews and permissioned creator UGC slot in here (sitemap
// 1.11). Until they exist, say so plainly: never fabricate counts or ratings.
const stack = ["/images/photos/nude-glass.jpg", "/images/photos/red-clutch.jpg", "/images/photos/mauve-gold-rings.jpg"]

export function ReviewsTeaser() {
  return (
    <section className="overflow-hidden bg-cloud-soft px-gutter py-16 md:py-20 lg:py-[100px]">
      <div className="grid items-center gap-10 lg:grid-cols-2 lg:gap-14">
        <Reveal>
          <SectionTitle top={reviews.top} bottom={reviews.bottom} />
          <p className="mt-6 max-w-[30rem]">{reviews.text}</p>
          <div className="mt-4 flex flex-wrap gap-x-6 lg:mt-8 lg:gap-y-3">
            {reviews.links.map((link) =>
              link.external ? (
                <a
                  key={link.href}
                  href={link.href}
                  target="_blank"
                  rel="noopener"
                  className="text-link gap-1 text-lg"
                >
                  {link.label} <ArrowUpRight className="size-4" aria-hidden />
                </a>
              ) : (
                <Link key={link.href} href={link.href} className="text-link text-lg">
                  {link.label}
                </Link>
              ),
            )}
          </div>
        </Reveal>

        {/* Tilted photo stack, echoing the template's review cards. */}
        <Reveal delay={0.1} className="relative mx-auto h-[18rem] w-full max-w-[26rem] min-[400px]:h-[22rem] md:h-[28rem] md:max-w-[30rem]">
          <div aria-hidden className="absolute inset-0">
            {stack.map((src, i) => (
              <div
                key={src}
                className="absolute top-1/2 left-1/2 aspect-[280/371] w-[48%] overflow-hidden rounded-lg shadow-sm"
                style={{ transform: `translate(${-50 + (i - 1) * 42}%, -50%) rotate(${(i - 1) * 6}deg)`, zIndex: i === 1 ? 2 : 1 }}
              >
                <Image src={src} alt="" fill sizes="240px" className="object-cover" />
              </div>
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  )
}
