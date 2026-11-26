// City landing pages (sitemap pages 78–82). Delivery figures come from the shipping
// policy; each page's FAQs are written separately so the set isn't thin, duplicate content.
// No store, no same-day claims: these pages describe delivery to the city, nothing more.

import { claims, formatPrice, policy, priceFrom } from "@/config/policies"
import type { CityPage } from "@/content/types"
import { siteConfig } from "@/config/site"

const photo = (name: string) => `/images/photos/${name}.jpg`
const metroDays = `${policy.deliveryDays.metro[0]}–${policy.deliveryDays.metro[1]} business days`
const otherDays = `${policy.deliveryDays.other[0]}–${policy.deliveryDays.other[1]} business days`
const freeShip = formatPrice(policy.freeShippingFrom)
const cod = formatPrice(policy.codFee)

export const cityPages: CityPage[] = [
  {
    handle: "press-on-nails-bangalore",
    city: "Bangalore",
    title: "Press-On Nails in Bangalore",
    description: `Reusable soft-gel press-on nails delivered across Bangalore in ${metroDays} after dispatch. COD available. Free shipping from ${freeShip}.`,
    intro: `Zuve is a Bangalore-based team making soft-gel press-ons for every mood. Orders to Bangalore are processed in ${policy.processing} and delivered in ${metroDays}, so salon-quality nails are never far away.`,
    metro: true,
    image: photo("almond-french-drive"),
    faqs: [
      { q: "How long does delivery to Bangalore take?", a: `Orders are processed in ${policy.processing}, then delivered to Bangalore in ${metroDays}.` },
      { q: "Is cash on delivery available in Bangalore?", a: `Yes. Cash on delivery is available across Bangalore for a ${cod} handling fee.` },
      { q: "Can I order for a function this weekend?", a: `Allow ${policy.processing} for processing plus ${metroDays} for delivery. Check your pincode on this page for an estimate before you order.` },
      { q: "Can I pick up my order in person?", a: "We don't have a store or pickup point. Every order is delivered by courier." },
      { q: "What if my set arrives damaged?", a: `Tell us within ${policy.replacementWindow} of delivery with ${policy.replacementProof} and we'll replace it.` },
    ],
  },
  {
    handle: "press-on-nails-mumbai",
    city: "Mumbai",
    title: "Press-On Nails in Mumbai",
    description: `Soft-gel press-on nails delivered to Mumbai in ${metroDays} after dispatch, from ${formatPrice(priceFrom)}. Cash on delivery available.`,
    intro: `Skip the salon queue between meetings and commutes. Zuve sets go on in ${claims.applyTime}, and orders to Mumbai arrive in ${metroDays} after they're processed.`,
    metro: true,
    image: photo("burgundy-car"),
    faqs: [
      { q: "How fast is delivery to Mumbai?", a: `Mumbai is in our metro band: ${metroDays} after your order is processed in ${policy.processing}.` },
      { q: "Do press-ons hold up in Mumbai's humidity?", a: "Prep is what matters most: buff and wipe each nail with the alcohol pad before applying. For long, humid days, nail glue holds longer than tabs." },
      { q: "Is shipping free to Mumbai?", a: `Shipping is free on orders from ${freeShip}. Below that, it's a flat ${formatPrice(policy.flatShipping)}.` },
      { q: "Can I pay cash on delivery in Mumbai?", a: `Yes, with a ${cod} handling fee.` },
    ],
  },
  {
    handle: "press-on-nails-delhi",
    city: "Delhi NCR",
    title: "Press-On Nails in Delhi NCR",
    description: `Reusable soft-gel press-on nails delivered across Delhi NCR in ${metroDays} after dispatch. Free shipping from ${freeShip}.`,
    intro: `From weddings to workdays, Delhi NCR has no shortage of reasons to change your nails. Orders are processed in ${policy.processing} and delivered across the region in ${metroDays}.`,
    metro: true,
    image: photo("red-clutch"),
    faqs: [
      { q: "Do you deliver to Gurugram and Noida?", a: `Yes. We deliver across Delhi NCR. Enter your pincode on this page to check an estimated delivery date.` },
      { q: "How early should I order for a wedding?", a: `Allow ${policy.processing} for processing and ${metroDays} for delivery, and add a few days' buffer so you can try the set before the function.` },
      { q: "Will my nails last through a long function?", a: `Tabs give about ${claims.wearWithTabs} of wear. For a long wedding day, apply with nail glue for a stronger hold.` },
      { q: "Is cash on delivery available in Delhi NCR?", a: `Yes, for a ${cod} handling fee.` },
    ],
  },
  {
    handle: "press-on-nails-hyderabad",
    city: "Hyderabad",
    title: "Press-On Nails in Hyderabad",
    description: `Soft-gel press-on nails delivered to Hyderabad in ${metroDays} after dispatch. Reusable sets from ${formatPrice(priceFrom)}.`,
    intro: `Salon-style nails without the appointment. Orders to Hyderabad are processed in ${policy.processing} and arrive in ${metroDays}, ready to apply in ${claims.applyTime}.`,
    metro: true,
    image: photo("champagne-wine"),
    faqs: [
      { q: "How long does shipping to Hyderabad take?", a: `${metroDays} after processing, which takes ${policy.processing}.` },
      { q: "Can I reuse the set after Eid or a wedding?", a: `Yes. Remove the nails gently, clean off the adhesive and store them in their box. Sets can be worn again, ${claims.reuse}.` },
      { q: "Do I pay for shipping?", a: `Orders from ${freeShip} ship free; below that there's a flat ${formatPrice(policy.flatShipping)} charge.` },
      { q: "Can I return a set if I change my mind?", a: "For hygiene reasons we can't accept returns, but damaged, defective or incorrect items are replaced free." },
    ],
  },
  {
    handle: "press-on-nails-kochi",
    city: "Kochi",
    title: "Press-On Nails in Kochi",
    description: `Soft-gel press-on nails from Zuve, a Kerala-registered brand, delivered to Kochi in ${otherDays} after dispatch.`,
    intro: `${siteConfig.legalName} is registered in Thrissur, Kerala, so Kochi is close to home. Orders are processed in ${policy.processing} and delivered to Kochi within ${otherDays}.`,
    metro: false,
    image: photo("pink-french-sweater"),
    faqs: [
      { q: "How long does delivery to Kochi take?", a: `Orders are processed in ${policy.processing}, then delivered within ${otherDays}. Check your pincode on this page for an estimate.` },
      { q: "Is Zuve a Kerala brand?", a: `Yes. ${siteConfig.legalName} is registered in Thrissur, Kerala.` },
      { q: "Are there sets for Onam and weddings?", a: "Our Soft Muse nudes, French tips and florals suit festive and bridal looks; Dark Siren reds work for evening functions." },
      { q: "Is cash on delivery available in Kochi?", a: `Yes, for a ${cod} handling fee.` },
    ],
  },
]

export function getCityPage(handle: string) {
  return cityPages.find((page) => page.handle === handle)
}
