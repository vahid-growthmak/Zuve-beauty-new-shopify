// Single source of truth for every policy figure, claim and offer on the site
// (sitemap strategy Decision 4; CRO audit Z-12). Change a number here and it
// changes everywhere. Items marked [CONFIRM] are waiting on the client.

/** Shipping, payment and replacement terms as stated on zuvebeauty.com (Report 2, Section 3). */
export const policy = {
  processing: "1–2 business days",
  processingDays: [1, 2] as const,
  delivery: "4–7 business days (metros 4–5)",
  deliveryDays: { metro: [4, 5] as const, other: [4, 7] as const },
  freeShippingFrom: 1500,
  flatShipping: 100,
  // [CONFIRM] FAQ says COD carries a ₹100 fee; the Terms say orders must be paid in full (Report 1, Section 9).
  codFee: 100,
  replacementWindow: "24 hours",
  replacementProof: "an unboxing video",
  payments: ["UPI", "RuPay", "Visa", "Mastercard", "COD"],
  paymentGateway: "Razorpay",
  inTheBox: ["24 adhesive tabs", "Nail file", "Cuticle stick", "Alcohol prep wipe"],
}

/**
 * Product claims. [CONFIRM] The old site states 5+, 5–10+ and 10+ wears and
 * 5–7 or 5–10 days of wear; until the client confirms one tested figure we use
 * the most conservative number the brand itself states.
 */
export const claims = {
  applyTime: "under 10 minutes",
  wearWithTabs: "5–7 days",
  reuseCount: 5,
  reuse: "5+ times",
}

/** Offers. [CONFIRM] offer values with the client before launch. */
export const offers = {
  firstOrder: "10% off your first order",
  bundle: "any 2 sets",
}

/** Lowest in-stock set price in the catalogue (Tiny Blossom, Midnight Moo). */
export const priceFrom = 599

export function formatPrice(amount: number) {
  return `₹${amount.toLocaleString("en-IN")}`
}

/** Salon comparison figures stated on the brand's own homepage (Report 2, Section 4). */
export const salon = {
  price: "₹800–3,000",
  time: "90–120 minutes",
}
