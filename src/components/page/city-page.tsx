import { Banknote, ShieldCheck, Truck } from "lucide-react"

import { Reveal } from "@/components/motion/reveal"
import { BusinessDetails } from "@/components/page/business-details"
import { FaqSection } from "@/components/page/faq-section"
import { PageHero } from "@/components/page/page-hero"
import { PincodeCheck } from "@/components/product/pincode-check"
import { ProductRail } from "@/components/product/product-rail"
import { PaymentMarks } from "@/components/trust"
import { formatPrice, policy } from "@/config/policies"
import { bestsellers } from "@/config/products"
import type { CityPage } from "@/content/types"

/** City landing (sitemap 78–82): hero, delivery/COD/payment, pincode check, bestsellers, local FAQ, business details. */
export function CityLanding({ page }: { page: CityPage }) {
  const [min, max] = page.metro ? policy.deliveryDays.metro : policy.deliveryDays.other
  const facts = [
    { icon: Truck, title: `Delivered in ${min}–${max} business days`, text: `After ${policy.processing} of processing. Free shipping from ${formatPrice(policy.freeShippingFrom)}.` },
    { icon: Banknote, title: "Cash on delivery", text: `Available in ${page.city} for a ${formatPrice(policy.codFee)} handling fee.` },
    { icon: ShieldCheck, title: "Secure payments", text: `UPI, cards, net banking and wallets via ${policy.paymentGateway}.` },
  ]

  return (
    <>
      <PageHero
        crumbs={[{ label: page.title, href: `/pages/${page.handle}` }]}
        top="Press-on nails"
        bottom={`in ${page.city}`}
        intro={page.intro}
        image={page.image}
      />
      <section className="px-gutter py-16 md:py-20 lg:py-[100px]">
        <div className="grid gap-8 lg:grid-cols-12 lg:gap-10">
          <Reveal className="lg:col-span-7">
            <h2 className="text-h2 font-semibold">Delivery, COD &amp; payment in {page.city}</h2>
            <ul className="mt-6 grid gap-4 sm:grid-cols-3 lg:grid-cols-1 xl:grid-cols-3">
              {facts.map(({ icon: Icon, title, text }) => (
                <li key={title} className="rounded-lg bg-cloud p-5">
                  <Icon className="size-6" strokeWidth={1.5} aria-hidden />
                  <p className="mt-3 font-semibold">{title}</p>
                  <p className="mt-1 text-sm text-mist">{text}</p>
                </li>
              ))}
            </ul>
            <PaymentMarks className="mt-6" />
          </Reveal>
          <Reveal delay={0.1} className="lg:col-span-5">
            <PincodeCheck />
          </Reveal>
        </div>
      </section>
      <ProductRail top="Bestsellers" bottom="start here" products={bestsellers()} link={{ label: "Shop all bestsellers", href: "/collections/bestsellers" }} className="bg-cloud-soft" />
      <FaqSection faqs={page.faqs} top={page.city} bottom="questions" />
      <BusinessDetails />
    </>
  )
}
