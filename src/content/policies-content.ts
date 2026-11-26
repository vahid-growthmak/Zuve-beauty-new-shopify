// Policy pages (sitemap pages 31–34). Summaries must match the PDP trust strip and
// FAQ exactly, so every figure comes from src/config/policies.ts.

import { formatPrice, policy } from "@/config/policies"
import type { PolicyDoc } from "@/content/types"
import { siteConfig } from "@/config/site"

export const policyDocs: PolicyDoc[] = [
  {
    handle: "shipping-policy",
    title: "Shipping & Delivery",
    description: `Zuve Beauty ships across India. Orders are processed in ${policy.processing} and delivered in ${policy.delivery}. Free shipping from ${formatPrice(policy.freeShippingFrom)}.`,
    summary: [
      `Orders are processed in ${policy.processing}.`,
      `Delivery takes ${policy.delivery}.`,
      `Free shipping on orders from ${formatPrice(policy.freeShippingFrom)}; a flat ${formatPrice(policy.flatShipping)} below that.`,
      // [CONFIRM] COD fee vs "paid in full" in the Terms.
      `Cash on delivery is available for a ${formatPrice(policy.codFee)} handling fee.`,
      "We ship within India only.",
    ],
    sections: [
      {
        heading: "Where we deliver",
        paragraphs: ["We deliver to addresses across India through our courier partner Shiprocket. We don't ship outside India at the moment."],
      },
      {
        heading: "Processing time",
        paragraphs: [`Orders are packed and handed to the courier within ${policy.processing}.`],
      },
      {
        heading: "Delivery time",
        paragraphs: [
          `Once dispatched, orders are delivered in ${policy.delivery}. Delivery to remote areas can take a little longer.`,
          "You'll receive a tracking link when your order ships, and you can follow it on our Track Order page.",
        ],
      },
      {
        heading: "Shipping charges",
        paragraphs: [
          `Shipping is free on orders of ${formatPrice(policy.freeShippingFrom)} or more. Orders below ${formatPrice(policy.freeShippingFrom)} carry a flat shipping charge of ${formatPrice(policy.flatShipping)}.`,
        ],
      },
      {
        heading: "Cash on delivery",
        paragraphs: [`Cash on delivery is available with a handling fee of ${formatPrice(policy.codFee)}, added at checkout.`],
      },
      {
        heading: "Cancellations",
        paragraphs: [`Orders can't be cancelled once they enter processing. If something's wrong, email ${siteConfig.email} as soon as possible.`],
      },
      {
        heading: "Damaged or incorrect deliveries",
        paragraphs: [
          `If your parcel arrives damaged or contains the wrong item, tell us within ${policy.replacementWindow} of delivery with ${policy.replacementProof}. See our Replacement & Refund Policy for details.`,
        ],
      },
    ],
  },
  {
    handle: "refund-policy",
    title: "Replacement & Refund Policy",
    description: `For hygiene reasons Zuve Beauty can't accept returns. Damaged, defective or incorrect items reported within ${policy.replacementWindow} with ${policy.replacementProof} are replaced free.`,
    summary: [
      "For hygiene reasons, we can't accept returns or exchanges on press-on nails.",
      `Damaged, defective or incorrect items are replaced free of charge.`,
      `Report it within ${policy.replacementWindow} of delivery with ${policy.replacementProof}.`,
      `Email ${siteConfig.email} to start a replacement.`,
    ],
    sections: [
      {
        heading: "Why we can't accept returns",
        paragraphs: ["Press-on nails are a personal-care product. To keep every set hygienic for the next customer, we can't accept returns or exchanges once an order is delivered."],
      },
      {
        heading: "Damaged, defective or incorrect items",
        paragraphs: [
          `If your set arrives damaged, is defective or isn't what you ordered, we'll replace it free of charge. Please contact us within ${policy.replacementWindow} of delivery.`,
        ],
      },
      {
        heading: "How to request a replacement",
        paragraphs: ["Email us with:"],
        list: [
          "Your order number.",
          `${policy.replacementProof.replace(/^an /, "An ")} showing the parcel being opened.`,
          "A short description and photos of the issue.",
        ],
      },
      // [CONFIRM] Refund handling when a replacement is out of stock isn't stated on the current site.
      {
        heading: "Contact",
        paragraphs: [`Email ${siteConfig.email} (${siteConfig.hours}). We reply within 24–48 hours.`],
      },
    ],
  },
  {
    handle: "privacy-policy",
    title: "Privacy Policy",
    description: "How Zuve Beauty Private Limited handles your personal information when you shop at zuvebeauty.com.",
    summary: [
      `${siteConfig.legalName} runs this store and is responsible for your data.`,
      "We use your details to process and deliver orders and to answer your questions.",
      `Payments are handled by ${policy.paymentGateway}; we never see or store your card details.`,
      `Questions about your data? Email ${siteConfig.email}.`,
    ],
    sections: [
      {
        heading: "Who we are",
        paragraphs: [`${siteConfig.legalName}, registered at ${siteConfig.address.join(", ")}.`],
      },
      {
        heading: "Contact",
        paragraphs: [`For any privacy question or request, email ${siteConfig.email}.`],
      },
    ],
    pendingLegalText: true,
  },
  {
    handle: "terms-of-service",
    title: "Terms of Service",
    description: "The terms for shopping at zuvebeauty.com, run by Zuve Beauty Private Limited.",
    summary: [
      `This store is run by ${siteConfig.legalName}.`,
      "You must be 18 or over, or use the site under the supervision of a parent or guardian.",
      "We sell and deliver within India only.",
      `Payments are processed by ${policy.paymentGateway}.`,
      "Returns, replacements and shipping are covered by our Shipping and Replacement & Refund policies.",
    ],
    sections: [
      {
        heading: "About us",
        paragraphs: [`${siteConfig.legalName}, registered at ${siteConfig.address.join(", ")}. Contact: ${siteConfig.email}.`],
      },
    ],
    pendingLegalText: true,
  },
]

export function getPolicy(handle: string) {
  return policyDocs.find((doc) => doc.handle === handle)
}
