import Link from "next/link"

import { Reveal } from "@/components/motion/reveal"
import { PageHero } from "@/components/page/page-hero"
import { GroupPrompt } from "@/components/page/prompts"
import { SectionTitle } from "@/components/section-title"
import { LinkTiles } from "@/components/static/link-tiles"
import { OrderByCalculator } from "@/components/static/order-by-calculator"
import { occasions } from "@/content/home"

const seasonal = [
  { label: "Karwa Chauth", href: "/collections/karwa-chauth-nails" },
  { label: "Diwali", href: "/collections/diwali-nails" },
  { label: "Navratri", href: "/collections/navratri-nails" },
  { label: "Brides & bridesmaids", href: "/collections/brides-and-bridesmaids" },
  { label: "Office & workwear", href: "/collections/office-nails" },
  { label: "Christmas & Secret Santa", href: "/collections/christmas-nails" },
  { label: "Valentine’s", href: "/collections/valentines-nails" },
  { label: "Summer & vacation", href: "/collections/summer-nails" },
  { label: "Monsoon", href: "/collections/monsoon-nails" },
  { label: "Winter", href: "/collections/winter-nails" },
  { label: "Gift sets", href: "/collections/gift-sets" },
]

/** Occasions hub (sitemap page 9): hero, occasion tiles, cut-off calendar, group & bridal. */
export function OccasionsHub() {
  return (
    <>
      <PageHero
        crumbs={[{ label: "Occasions", href: "/pages/occasions" }]}
        top="Occasions"
        bottom="dressed for every moment"
        intro="From Diwali and Karwa Chauth to weddings, office days and nights out: find the set for the date in your calendar, and order in time for it."
        image="/images/photos/flatlay.jpg"
      />

      {/* 9.3 Occasion tiles */}
      <section className="px-gutter py-16 md:py-20 lg:py-[100px]">
        <Reveal>
          <SectionTitle top="Shop by" bottom="occasion" />
        </Reveal>
        <LinkTiles
          className="mt-8 md:mt-12"
          tiles={occasions.items.map((item) => ({ title: item.name, text: item.text, href: item.href, image: item.image, cta: item.cta }))}
        />
        <Reveal className="mt-14 md:mt-16">
          <h3 className="text-lg font-semibold">More edits</h3>
          <ul className="mt-4 flex flex-wrap gap-2">
            {seasonal.map((link) => (
              <li key={link.href}>
                <Link
                  href={link.href}
                  className="inline-flex min-h-11 items-center rounded-full border border-black px-5 transition-colors hover:bg-black hover:text-white touch:min-h-12"
                >
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </Reveal>
      </section>

      {/* 9.4 Delivery cut-off calendar */}
      <section className="px-gutter bg-cloud-soft py-16 md:py-20 lg:py-[100px]">
        <Reveal className="mb-8 md:mb-12">
          <SectionTitle top="Order by" bottom="arrive in time" />
        </Reveal>
        <Reveal>
          <OrderByCalculator />
        </Reveal>
      </section>

      {/* 9.5 Group & bridal bundles */}
      <GroupPrompt
        title="Dressing the whole bridal party?"
        text="Ordering matching sets for bridesmaids, a sangeet group or the office party? Email us the date and how many sets you need, and we’ll help you plan sizes and delivery."
      />
    </>
  )
}
