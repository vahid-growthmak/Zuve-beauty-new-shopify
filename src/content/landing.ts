// Keyword landing page /pages/press-on-nails-india (sitemap page 76).
// The first sentence of `whatAre` is written as a complete answer for AI search.

import { claims, formatPrice, policy, priceFrom, salon } from "@/config/policies"
import type { KeywordLanding } from "@/content/types"

export const pressOnNailsIndia: KeywordLanding = {
  handle: "press-on-nails-india",
  title: "Press-On Nails India: Salon-Quality Soft Gel Nails at Home",
  description: `Reusable soft-gel press-on nails, designed for Indian nail sizes. On in ${claims.applyTime}, from ${formatPrice(priceFrom)}, delivered across India.`,
  top: "Press-on nails India",
  bottom: "salon-quality soft gel at home",
  intro: `Zuve makes reusable soft-gel press-on nails for Indian women who want salon nails without the salon. Pick a shape, length and colour, press them on in ${claims.applyTime}, and wear them again ${claims.reuse}.`,
  image: "/images/photos/white-french-black-bag.jpg",
  whatAre: {
    heading: "What are press-on nails?",
    paragraphs: [
      "Press-on nails are pre-shaped, pre-finished nails that you stick onto your natural nails with adhesive tabs or nail glue, giving you a full manicure at home without a salon visit.",
      "They come in sets of different sizes so each nail can be matched to a finger, and they come off again by soaking in warm, soapy water. Good sets can be cleaned and worn more than once.",
    ],
  },
  whySoftGel: {
    heading: "Why soft gel is different",
    paragraphs: [
      "Most cheap press-ons are hard plastic: stiff, shiny in the wrong way and obviously fake. Soft gel is flexible, so it sits closer to the shape of your nail and has the glossy, salon-done finish of a gel manicure.",
      `That's also why Zuve sets last: with gentle removal they can be worn again ${claims.reuse}, which brings the cost per wear well below a ${salon.price} salon visit.`,
    ],
    list: [
      "Salon shapes: almond, square, coffin, oval and squoval.",
      "Salon finishes: French, cat-eye, chrome, florals, shimmer and solid colours.",
      `On in ${claims.applyTime} with the adhesive tabs in the box.`,
      "Soak-off removal: no drilling or chemical removal.",
    ],
  },
  table: {
    caption: "Salon extensions vs cheap press-ons vs Zuve soft gel",
    columns: ["", "Salon extensions", "Cheap press-ons", "Zuve soft gel"],
    rows: [
      ["Cost", `${salon.price} per visit`, "Low upfront", `From ${formatPrice(priceFrom)}, reusable`],
      ["Time", `${salon.time} plus travel and booking`, "Quick", `${claims.applyTime} at home`],
      ["Nail health", "Drilling, filing, chemical removal", "Varies", "Adhesive tabs, soak-off removal"],
      ["Look", "Salon finish", "Often looks plastic", "Soft gel, salon shapes and finishes"],
      ["Reuse", "No", "Sometimes", `Yes, ${claims.reuse}`],
    ],
    note: "Salon figures are the typical cost and time of a salon extension visit, as stated on zuvebeauty.com.",
  },
  faqs: [
    { q: "Are press-on nails good for Indian nails?", a: "Zuve sets are designed for Indian nail sizes and come in a range of sizes, so you can match a nail to each finger." },
    { q: "How long do press-on nails last?", a: `About ${claims.wearWithTabs} with the adhesive tabs in the box. Nail glue holds longer for weddings and long events.` },
    { q: "Can press-on nails be reused?", a: `Yes. With gentle removal and storage, a Zuve set can be worn again ${claims.reuse}.` },
    { q: "Do press-on nails damage natural nails?", a: "Not when applied with tabs and removed by soaking in warm, soapy water. Never pull or prise them off." },
    { q: "How much do press-on nails cost in India?", a: `Zuve sets start at ${formatPrice(priceFrom)}. A salon extension visit typically costs ${salon.price}.` },
    { q: "How long does delivery take?", a: `Orders are processed in ${policy.processing} and delivered in ${policy.delivery}.` },
    { q: "Is cash on delivery available?", a: `Yes, for a ${formatPrice(policy.codFee)} handling fee. Shipping is free on orders from ${formatPrice(policy.freeShippingFrom)}.` },
    { q: "Is nail glue included?", a: "Each set includes adhesive tabs, a nail file, a cuticle stick and an alcohol prep wipe. Nail glue isn't included." },
  ],
}
