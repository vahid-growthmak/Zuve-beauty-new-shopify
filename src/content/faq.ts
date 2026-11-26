// FAQ page (sitemap page 28). One consistent set of figures, from src/config/policies.ts.

import { claims, formatPrice, offers, policy, priceFrom } from "@/config/policies"
import type { FaqCategory } from "@/content/types"

const metro = `${policy.deliveryDays.metro[0]}–${policy.deliveryDays.metro[1]} business days`

export const faqCategories: FaqCategory[] = [
  {
    title: "Fit & sizing",
    items: [
      { q: "Will press-ons fit my nails?", a: "Every set comes in a range of sizes designed for Indian nail sizes. Match one to each finger with our Size & Fit Guide before you apply." },
      { q: "How do I find my size?", a: "Hold each nail against your natural nail. The right size covers it from side to side without touching the skin around it." },
      { q: "What if I'm between two sizes?", a: "Send us a photo of your nails next to the set and we'll help you choose." },
      { q: "Do press-ons work on short nails?", a: "Yes. Press-ons sit on top of your natural nail, so short or bitten nails are fine." },
    ],
  },
  {
    title: "Wear & reuse",
    items: [
      { q: "How long do press-ons last?", a: `With the adhesive tabs in the box, about ${claims.wearWithTabs}. Nail glue holds longer, which suits weddings and long events.` },
      { q: "Can I reuse a set?", a: `Yes, ${claims.reuse}, if you remove the nails gently and store them in their box.` },
      { q: "Can I shower and wash my hands with them on?", a: "Yes. Avoid hot water for the first hour after applying, and wear gloves for washing up to help them last." },
      { q: "Will they look fake?", a: "Soft gel gives the shine, shape and finish of a salon set, so it looks far more natural than plastic press-ons." },
    ],
  },
  {
    title: "Applying & removing",
    items: [
      { q: "How long does it take to apply a set?", a: `About ${claims.applyTime}. Your first set may take a little longer while you size each nail.` },
      { q: "What's in the box?", a: `The nails plus ${policy.inTheBox.join(", ").toLowerCase()}. Nail glue isn't included.` },
      { q: "Should I use tabs or glue?", a: "Tabs are quick and gentle, ideal for changing looks often. Glue holds longer for big events." },
      { q: "How do I take them off without damage?", a: "Soak your fingertips in warm, soapy water, then ease each nail off from the sides with the cuticle stick. Never pull or prise them off." },
    ],
  },
  {
    title: "Orders, shipping & COD",
    items: [
      { q: "How long does delivery take?", a: `Orders are processed in ${policy.processing} and delivered in ${policy.delivery}.` },
      { q: "How much is shipping?", a: `Shipping is free on orders from ${formatPrice(policy.freeShippingFrom)}. Below that, it's a flat ${formatPrice(policy.flatShipping)}.` },
      // [CONFIRM] COD fee: the FAQ says ₹100, the Terms say orders must be paid in full.
      { q: "Is cash on delivery available?", a: `Yes, cash on delivery is available for a ${formatPrice(policy.codFee)} handling fee.` },
      { q: "Do you ship outside India?", a: "Not at the moment. We deliver across India only." },
      { q: "Can I cancel my order?", a: "Orders can't be cancelled once they enter processing. Email us as soon as possible if something's wrong." },
    ],
  },
  {
    title: "Replacements & returns",
    items: [
      { q: "Can I return a set?", a: "For hygiene reasons we can't accept returns on press-on nails." },
      { q: "What if my set arrives damaged?", a: `Tell us within ${policy.replacementWindow} of delivery with ${policy.replacementProof} and we'll replace it free of charge.` },
      { q: "What if I receive the wrong set?", a: `Contact us within ${policy.replacementWindow} of delivery with ${policy.replacementProof} and we'll send the right one.` },
    ],
  },
  {
    title: "Payments & account",
    items: [
      { q: "How can I pay?", a: `We accept UPI, cards, net banking and wallets through ${policy.paymentGateway}, plus cash on delivery.` },
      { q: "Is paying online secure?", a: `Yes. Payments are processed securely by ${policy.paymentGateway}; we never see your card details.` },
      { q: "Do you have a first-order offer?", a: `Join our list for ${offers.firstOrder}.` },
      { q: "How much do sets cost?", a: `Sets start at ${formatPrice(priceFrom)}. Prices are shown on each product page.` },
    ],
  },
]

/** Every FAQ in one list, for FAQPage structured data. */
export const allFaqs = faqCategories.flatMap((category) => category.items)

// Metro delivery range, for pages that need it alone.
export const metroDelivery = metro
