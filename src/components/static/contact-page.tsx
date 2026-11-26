import Link from "next/link"

import { Reveal } from "@/components/motion/reveal"
import { PageHero } from "@/components/page/page-hero"
import { SectionTitle } from "@/components/section-title"
import { ContactForm } from "@/components/static/contact-form"
import { HelpOptions } from "@/components/static/help-options"

const quickLinks = [
  { label: "Track your order", href: "/pages/track-order" },
  { label: "Shipping & delivery", href: "/policies/shipping-policy" },
  { label: "Replacements & refunds", href: "/policies/refund-policy" },
  { label: "Size & fit guide", href: "/pages/nail-size-guide" },
  { label: "All FAQs", href: "/pages/faq" },
]

/** Contact (sitemap page 29): options, form, quick links. */
export function ContactPage() {
  return (
    <>
      <PageHero
        crumbs={[{ label: "Contact", href: "/pages/contact" }]}
        top="Contact"
        bottom="we’re here to help"
        intro="Questions about sizing, an order or a group booking? Reach a real person by email or phone."
      />

      {/* 29.2 Contact options */}
      <HelpOptions as="h2" top="Talk to" bottom="a real person" />

      {/* 29.3 Form + 29.4 quick links */}
      <section className="px-gutter bg-cloud-soft py-16 md:py-20 lg:py-[100px]">
        <div className="grid gap-12 lg:grid-cols-12 lg:gap-10">
          <Reveal className="lg:col-span-7">
            <SectionTitle top="Send us" bottom="a message" />
            <div className="mt-8 md:mt-10">
              <ContactForm />
            </div>
          </Reveal>
          <Reveal delay={0.1} className="lg:col-span-4 lg:col-start-9">
            <h2 className="text-h2 font-semibold">Quick answers</h2>
            <ul className="mt-5 divide-y divide-black/10 border-y border-black/10">
              {quickLinks.map((link) => (
                <li key={link.href}>
                  <Link href={link.href} className="flex min-h-14 items-center justify-between gap-4 py-3 hover:underline">
                    {link.label} <span aria-hidden>→</span>
                  </Link>
                </li>
              ))}
            </ul>
          </Reveal>
        </div>
      </section>
    </>
  )
}
