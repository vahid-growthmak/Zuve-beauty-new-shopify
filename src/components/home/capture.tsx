import { MessageCircle } from "lucide-react"
import Image from "next/image"

import { NewsletterForm } from "@/components/layout/newsletter-form"
import { Reveal } from "@/components/motion/reveal"
import { whatsappLink } from "@/config/site"
import { capture } from "@/content/home"

const whatsappHref = whatsappLink("Hi Zuve! I'd like to join for new drops and my first-order offer.")

/**
 * WhatsApp + email capture (sitemap 1.16): a template-style card over a
 * full-bleed photo. WhatsApp shows once a number is configured.
 */
export function Capture() {
  return (
    <section id="join" className="relative overflow-hidden">
      <Image src={capture.image.src} alt={capture.image.alt} fill sizes="100vw" className="object-cover" />
      <div aria-hidden className="absolute inset-0 bg-black/25" />
      <div className="px-gutter relative flex justify-center py-16 md:py-24 lg:py-[160px]">
        <Reveal className="w-full max-w-[36rem] rounded-lg bg-white p-6 text-center min-[390px]:p-8 md:p-12 lg:p-[60px]">
          <p>{capture.label}</p>
          <h2 className="mt-5">
            <span className="text-serif-xl block">{capture.headline}</span>
          </h2>
          <p className="mx-auto mt-5 max-w-[24rem]">{capture.text}</p>
          {whatsappHref && (
            <a
              href={whatsappHref}
              target="_blank"
              rel="noopener"
              className="mt-6 inline-flex h-[52px] w-full items-center justify-center gap-2 rounded-xl bg-black px-6 font-medium text-white transition-opacity hover:opacity-85 sm:w-auto lg:mt-8"
            >
              <MessageCircle className="size-5" aria-hidden /> Join on WhatsApp
            </a>
          )}
          <NewsletterForm tone="light" className="mt-6 text-left lg:mt-8" />
        </Reveal>
      </div>
    </section>
  )
}
