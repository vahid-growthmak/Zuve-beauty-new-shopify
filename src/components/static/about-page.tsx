import Image from "next/image"
import Link from "next/link"

import { Comparison } from "@/components/home/comparison"
import { Reveal } from "@/components/motion/reveal"
import { BusinessDetails } from "@/components/page/business-details"
import { JsonLd } from "@/components/page/json-ld"
import { PageHero } from "@/components/page/page-hero"
import { TipsBlock } from "@/components/page/prompts"
import { siteConfig } from "@/config/site"
import { founder } from "@/content/home"

// Brand values from Report 2 (brand positioning).
const values = [
  { title: "Confidence First", text: "Nails are the finishing touch on how you feel. Every set is designed to make you look twice at your own hands." },
  { title: "Quality Over Hype", text: "Soft gel instead of thin plastic, a range of sizes in every box and honest figures on wear and reuse." },
  { title: "Effortless Glam", text: "A salon look in minutes at home, with no drilling, no booking and no waiting for a slot." },
  { title: "Modern Femininity", text: "Soft one day, bold the next. Two moods, Soft Muse and Dark Siren, for every version of you." },
]

/** About / Our Story (sitemap page 20). [CONFIRM] founder names and photography. */
export function AboutPage() {
  return (
    <>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "Organization",
          name: siteConfig.name,
          legalName: siteConfig.legalName,
          url: siteConfig.url,
          email: siteConfig.email,
          telephone: siteConfig.phone.display,
          sameAs: [siteConfig.instagram.href],
          address: {
            "@type": "PostalAddress",
            streetAddress: siteConfig.address.slice(0, 2).join(", "),
            addressRegion: "Kerala",
            postalCode: "680656",
            addressCountry: "IN",
          },
        }}
      />
      <PageHero
        crumbs={[{ label: "Our story", href: "/pages/about-us" }]}
        top="Our story"
        bottom="change your nails, not your standards"
        intro="Zuve is an Indian press-on nail brand from Kerala and Bangalore, making reusable soft-gel sets for women who want salon nails without the salon."
        image="/images/photos/lace-glove-portrait.jpg"
      />

      {/* 20.2 Founder story */}
      <section className="grid grid-cols-1 lg:grid-cols-2">
        <div className="relative aspect-square sm:aspect-[4/3] md:aspect-[16/10] lg:aspect-auto lg:min-h-[44rem]">
          <Image src={founder.image.src} alt={founder.image.alt} fill sizes="(min-width: 1024px) 50vw, 100vw" className="object-cover" />
        </div>
        <div className="px-gutter flex flex-col justify-center py-14 md:py-16 lg:py-[70px] lg:pl-[60px]">
          <Reveal>
            <h2>
              <span className="text-h1 block">How it</span>
              <span className="text-serif-xl block">started</span>
            </h2>
          </Reveal>
          <Reveal delay={0.1} className="text-lead mt-6 max-w-[34rem] space-y-4 lg:mt-8 lg:space-y-5">
            {founder.paragraphs.map((p) => (
              <p key={p}>{p}</p>
            ))}
            <p>
              Zuve launched in February 2026. Every set is designed in India, made in soft gel and shipped from Kerala to anywhere in
              the country.
            </p>
          </Reveal>
          <Reveal delay={0.2} className="mt-8 lg:mt-10">
            <p className="text-serif-lg">{founder.signoff}</p>
            <p className="mt-1 text-mist">{founder.place}</p>
          </Reveal>
        </div>
      </section>

      {/* 20.3 What we stand for */}
      <TipsBlock top="What we" bottom="stand for" items={values} />

      {/* 20.4 Why soft gel */}
      <Comparison />
      <section className="px-gutter py-12 md:py-16">
        <Reveal className="flex flex-col gap-4 sm:flex-row sm:flex-wrap sm:items-center sm:gap-8">
          <p className="text-lead max-w-[40rem]">
            Soft gel is flexible, so it bends with your nail instead of popping off, and holds a salon shine that cheap plastic can’t.
          </p>
          <Link href="/pages/press-on-nails-vs-nail-extensions" className="text-link shrink-0 text-lg">
            Press-ons vs extensions
          </Link>
        </Reveal>
      </section>

      {/* 20.5 Business details & contact */}
      <BusinessDetails />
    </>
  )
}
