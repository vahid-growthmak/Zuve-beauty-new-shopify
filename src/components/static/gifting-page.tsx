import { Gift, Package, Ruler } from "lucide-react"
import Link from "next/link"

import { Reveal } from "@/components/motion/reveal"
import { PageHero } from "@/components/page/page-hero"
import { GroupPrompt } from "@/components/page/prompts"
import { ProductRail } from "@/components/product/product-rail"
import { formatPrice, policy } from "@/config/policies"
import { bestsellers, products } from "@/config/products"

const reassurance = [
  { icon: Ruler, title: "No need to know her size", text: "Every set comes in a range of sizes, so it fits without asking for measurements and spoiling the surprise." },
  {
    icon: Package,
    title: "Everything in the box",
    text: `${policy.inTheBox.join(", ")}, boxed and ready to give. Nothing else to buy.`,
  },
  { icon: Gift, title: "Gift wrap", text: "A wrapped box with a message card is on its way. See what’s planned.", href: "/pages/gift-wrap" },
]

/** Gifting (sitemap page 18): hero, gift picks with size-safe reassurance, group & bulk orders. */
export function GiftingPage() {
  // Easy-to-love picks: bestsellers first, then soft everyday and bridal sets.
  const picks = [
    ...bestsellers(6),
    ...products.filter((p) => p.occasions.includes("bridal") || p.occasions.includes("festive")),
  ].filter((p, i, all) => all.findIndex((q) => q.slug === p.slug) === i)

  return (
    <>
      <PageHero
        crumbs={[{ label: "Gifting", href: "/pages/gifting" }]}
        top="Gifting"
        bottom="a set she’ll actually wear"
        intro={`Salon nails she can put on in minutes and wear again and again. Sets from ${formatPrice(Math.min(...products.map((p) => p.price)))}, with free shipping from ${formatPrice(policy.freeShippingFrom)}.`}
        image="/images/photos/branded-set-velvet.jpg"
      />

      <section className="px-gutter py-12 md:py-16">
        <ul className="grid grid-cols-1 gap-3 md:grid-cols-3 md:gap-4">
          {reassurance.map(({ icon: Icon, title, text, href }, i) => (
            <li key={title}>
              <Reveal delay={i * 0.06} className="h-full rounded-lg bg-cloud p-6">
                <Icon className="size-6" strokeWidth={1.5} aria-hidden />
                <h2 className="mt-5 text-lg font-semibold">{title}</h2>
                <p className="mt-2">{text}</p>
                {href && (
                  <Link href={href} className="text-link mt-2">
                    About gift wrap
                  </Link>
                )}
              </Reveal>
            </li>
          ))}
        </ul>
      </section>

      <ProductRail top="Gift picks" bottom="easy to love" products={picks} link={{ label: "Shop all gift sets", href: "/collections/gift-sets" }} />

      <GroupPrompt
        title="Gifting for a group?"
        text="Bridesmaid boxes, corporate gifts or a set for every friend at the party: email us how many you need and by when, and we’ll help you plan."
      />
    </>
  )
}
