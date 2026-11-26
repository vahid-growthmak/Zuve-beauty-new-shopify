import { ArrowRight } from "lucide-react"
import Image from "next/image"
import Link from "next/link"

import { Reveal } from "@/components/motion/reveal"

const apply = [
  { title: "Prep", text: "Push back your cuticles, buff lightly and wipe each nail with the alcohol pad." },
  { title: "Size", text: "Lay the set out and match a nail to each finger." },
  { title: "Stick", text: "Press an adhesive tab onto your natural nail and peel off the backing, or use nail glue." },
  { title: "Press", text: "Press the nail on from cuticle to tip and hold firmly for a few seconds." },
]

const remove = [
  { title: "Soak", text: "Soak your fingertips in warm, soapy water for a few minutes." },
  { title: "Ease off", text: "Lift the edges gently with the cuticle stick. Never pull or pry." },
  { title: "Store", text: "Clean off the adhesive and keep the nails in their box for next time." },
]

function Steps({ heading, steps }: { heading: string; steps: typeof apply }) {
  return (
    <div>
      <p className="text-sm font-semibold uppercase">{heading}</p>
      <ol className="mt-5 space-y-5">
        {steps.map((step, i) => (
          <li key={step.title}>
            <Reveal delay={i * 0.06} y={20} className="flex gap-5">
              <span className="text-serif-lg w-12 shrink-0">{String(i + 1).padStart(2, "0")}</span>
              <span>
                <span className="block text-lg font-semibold uppercase">{step.title}</span>
                <span className="mt-1 block max-w-[28rem]">{step.text}</span>
              </span>
            </Reveal>
          </li>
        ))}
      </ol>
    </div>
  )
}

/** How to apply / remove (sitemap 14.10) in the template's split "SERVICE" layout. */
export function HowToWear({ image }: { image: string }) {
  return (
    <section className="grid grid-cols-1 bg-cloud-soft lg:grid-cols-2">
      <div className="relative aspect-square sm:aspect-[4/3] md:aspect-[16/10] lg:aspect-auto lg:min-h-[52rem]">
        <Image src={image} alt="" fill sizes="(min-width: 1024px) 50vw, 100vw" className="object-cover" />
      </div>
      <div className="px-gutter flex flex-col justify-center py-14 md:py-16 lg:py-[70px] lg:pl-[60px]">
        <Reveal>
          <h2>
            <span className="text-serif-xl block">Wear it in</span>
            <span className="text-h1 mt-1 block">ten minutes</span>
          </h2>
        </Reveal>
        <div className="mt-8 space-y-10 md:mt-10 lg:mt-12">
          <Steps heading="Apply" steps={apply} />
          <Steps heading="Remove & reuse" steps={remove} />
        </div>
        <div className="mt-10 flex flex-col gap-3">
          {[
            { label: "Full application guide", href: "/pages/how-to-apply-press-on-nails" },
            { label: "How to remove and reuse", href: "/pages/how-to-reuse-press-on-nails" },
          ].map((link) => (
            <Link key={link.href} href={link.href} className="group inline-flex w-fit items-center gap-3 text-lg touch:min-h-12">
              {link.label}
              <ArrowRight className="size-4 transition-transform group-hover:translate-x-1" aria-hidden />
            </Link>
          ))}
        </div>
      </div>
    </section>
  )
}
