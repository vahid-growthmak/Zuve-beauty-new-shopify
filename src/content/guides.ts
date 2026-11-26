// Nail School guides (sitemap pages 22–25). Existing URLs are preserved for SEO.
// Figures come from src/config/policies.ts so they match the PDP, FAQ and policies.

import { claims, formatPrice, policy, priceFrom, salon } from "@/config/policies"
import type { Guide } from "@/content/types"

const photo = (name: string) => `/images/photos/${name}.jpg`

export const guides: Guide[] = [
  {
    handle: "how-to-apply-press-on-nails",
    title: "How to Apply Press-On Nails",
    description: `How to apply soft-gel press-on nails at home in ${claims.applyTime}: prep, sizing, adhesive tabs or glue, and how to make your set last.`,
    top: "How to apply",
    bottom: "press-on nails",
    intro: `A salon-looking set takes ${claims.applyTime} once you know the routine. Most nails that pop off early come down to prep, so it's worth doing the first two steps properly.`,
    image: photo("leopard-tips-black-jacket"),
    steps: [
      { title: "Prep", text: "Wash and dry your hands, push back your cuticles with the cuticle stick and buff the shine off each natural nail with the file." },
      { title: "Cleanse", text: "Wipe every nail with the alcohol prep wipe. It removes oil, which is what stops tabs and glue from gripping." },
      { title: "Size", text: "Lay the set out and match a nail to each finger before you stick anything down. Each one should cover your nail from side to side without touching the skin." },
      { title: "Stick", text: "Press an adhesive tab onto your natural nail and peel off the backing, or use a thin layer of nail glue for longer wear." },
      { title: "Press", text: "Place the press-on at a slight angle near the cuticle, press down towards the tip and hold firmly for a few seconds." },
    ],
    sections: [
      {
        heading: "What's in the box",
        paragraphs: [
          `Every Zuve set comes with the nails plus ${policy.inTheBox.join(", ").toLowerCase()}. Nail glue isn't included, so if you want to use glue, keep your own to hand.`,
        ],
      },
      {
        heading: "Tabs or glue?",
        paragraphs: [
          `Adhesive tabs are the gentle option. They're quick, easy to remove and ideal if you like to change your nails with your mood. With tabs, expect about ${claims.wearWithTabs} of wear.`,
          "Nail glue holds for longer, which makes it the better choice for weddings, festivals and long events. Use a thin layer: too much glue floods the edges and makes removal harder.",
        ],
      },
      {
        heading: "Getting the fit right",
        paragraphs: [
          "Sizing is the step that makes press-ons look natural. A nail that's too wide lifts at the sides and catches; one that's too narrow shows a gap of natural nail. Hold each nail against your own before you apply it and swap until it sits edge to edge.",
          "If you're between two sizes or unsure, send us a photo of your nails next to the set and we'll help you choose.",
        ],
      },
      {
        heading: "Make your set last",
        paragraphs: ["A few habits make a real difference in the first hour and the days after."],
        list: [
          "Avoid soaking your hands in hot water for the first hour after applying.",
          "Wear gloves for washing up and cleaning.",
          "Use your fingertips, not your nails, to open cans, peel labels or press buttons.",
          "If a nail lifts, press it back down straight away with a fresh tab or a dot of glue.",
        ],
      },
    ],
    products: ["cloud-french", "toffee-french", "crimson-french", "mauve-me"],
    related: ["how-to-reuse-press-on-nails", "nail-size-guide", "press-on-nails-vs-nail-extensions"],
    faqs: [
      { q: "How long does it take to apply a set?", a: `About ${claims.applyTime} once you're used to it. Your first set may take a little longer while you size each nail.` },
      { q: "Do I need nail glue?", a: "No. Every set comes with adhesive tabs. Glue is optional and holds longer, but it isn't included in the box." },
      { q: "Can I apply press-ons over gel polish?", a: "They grip best on clean, bare natural nails. Remove any polish and buff lightly before you apply." },
    ],
  },
  {
    handle: "how-to-reuse-press-on-nails",
    title: "How to Remove and Reuse Press-On Nails",
    description: `How to take soft-gel press-on nails off without damage, clean them up and store them to wear again, ${claims.reuse}.`,
    top: "Remove & reuse",
    bottom: "without the damage",
    intro: `Taking your set off gently is what keeps your natural nails healthy and lets you wear the same nails again, ${claims.reuse}. The rule is simple: never pull or prise.`,
    image: photo("branded-set-velvet"),
    steps: [
      { title: "Soak", text: "Soak your fingertips in warm, soapy water for a few minutes to soften the adhesive. A few drops of cuticle oil in the water helps." },
      { title: "Ease off", text: "Slide the cuticle stick under the side of each nail and gently rock it loose. If it resists, soak for a little longer." },
      { title: "Clean", text: "Peel or rub the old adhesive off the back of each press-on and off your natural nails." },
      { title: "Store", text: "Dry the nails and put them back in their box, in order, so the set is ready for next time." },
    ],
    sections: [
      {
        heading: "Why removal matters",
        paragraphs: [
          "Salon extensions are usually drilled, filed and soaked off with chemicals. Press-ons skip all of that, but only if you remove them gently. Pulling a nail off takes a layer of your natural nail with it.",
        ],
      },
      {
        heading: "Removing nails applied with glue",
        paragraphs: [
          "Glue holds harder than tabs, so give it longer in warm, soapy water and be patient with the cuticle stick. Work from the sides inwards rather than lifting from the tip.",
        ],
      },
      {
        heading: "Getting a set ready to wear again",
        paragraphs: [
          `With gentle removal and storage, a Zuve set can be worn again ${claims.reuse}. That's what brings the cost per wear down well below a salon visit.`,
        ],
        list: [
          "Clean every bit of old adhesive off the back of each nail.",
          "Buff the edges lightly with the file if they've picked up any roughness.",
          "Keep the nails in their box, away from heat and direct sunlight.",
          "Use fresh adhesive tabs or glue each time you re-apply.",
        ],
      },
      {
        heading: "Look after your natural nails between sets",
        paragraphs: [
          "Give your nails a day off between sets when you can, keep cuticles moisturised and file away any rough edges before your next application.",
        ],
      },
    ],
    products: ["nude-chrome", "soft-girl-pearl", "burgundy-with-benefits", "leopard-chic"],
    related: ["how-to-apply-press-on-nails", "nail-size-guide", "press-on-nails-vs-nail-extensions"],
    faqs: [
      { q: "How many times can I reuse a set?", a: `With gentle removal and careful storage, ${claims.reuse}.` },
      { q: "Will removing press-ons damage my nails?", a: "Not if you soak them and ease them off. Damage comes from pulling or prising nails off dry." },
      { q: "Do I need new tabs each time?", a: "Yes. Use fresh adhesive tabs or glue every time you re-apply a set." },
    ],
  },
  {
    handle: "nail-size-guide",
    title: "Nail Size & Fit Guide",
    description: "How to find your press-on nail size: the hold-and-check method, what to do between sizes, and how to get photo help from Zuve.",
    top: "Size & fit",
    bottom: "made simple",
    intro: "Every Zuve set comes in a range of sizes, designed for Indian nail sizes. Finding yours takes a couple of minutes with the hold-and-check method.",
    image: photo("white-french-gold-rings"),
    // [CONFIRM] finger-by-finger size table from the existing size guide (size numbers and mm widths).
    steps: [
      { title: "Lay out the set", text: "Arrange the nails from widest to narrowest so you can compare sizes quickly." },
      { title: "Hold and check", text: "Hold a nail against each of your natural nails, starting with your thumb." },
      { title: "Edge to edge", text: "The right size covers your nail from side to side without touching the skin around it." },
      { title: "Note your sizes", text: "Make a note of the size you chose for each finger. Next time, sizing takes seconds." },
    ],
    sections: [
      {
        heading: "Why fit matters",
        paragraphs: [
          "A good fit is what makes press-ons look natural and stay put. Too wide and the sides lift or press on your skin; too narrow and you'll see a strip of natural nail at the edge.",
        ],
      },
      // The old site gave two opposite "choose larger" / "choose smaller" rules. Until the
      // client confirms one, we point shoppers to photo help instead of stating either.
      {
        heading: "Between two sizes?",
        paragraphs: [
          "Hands aren't symmetrical, so it's normal for each hand to use slightly different sizes. If a nail sits between two sizes, send us a photo of your nails next to the set and we'll help you choose.",
        ],
      },
      {
        heading: "Shape your fit",
        paragraphs: ["Small adjustments help the nail sit flush."],
        list: [
          "File the sides of a press-on gently if it's only slightly too wide.",
          "Match the curve: press the nail against your own and check there's no gap underneath.",
          "Short natural nails are fine. Press-ons sit on top, so length doesn't matter.",
        ],
      },
      {
        heading: "Buying as a gift",
        paragraphs: [
          "Not sure of the wearer's size? Because every set includes a range of sizes, most people find a fit. If in doubt, share this guide with them along with the set.",
        ],
      },
    ],
    products: ["cloud-french", "mauve-me", "glazed-blush", "red-flag-energy"],
    related: ["how-to-apply-press-on-nails", "how-to-reuse-press-on-nails", "press-on-nails-vs-nail-extensions"],
    faqs: [
      { q: "How many sizes come in a set?", a: "Every set comes in a range of sizes designed for Indian nail sizes. The exact nail count is shown on each product page." },
      { q: "What if none of the sizes fit perfectly?", a: "File the sides of the closest size gently, or send us a photo and we'll help you pick the right nails." },
      { q: "Do I need long natural nails?", a: "No. Press-ons sit on top of your natural nail, so they work on short nails too." },
    ],
  },
  {
    handle: "press-on-nails-vs-nail-extensions",
    title: "Press-On Nails vs Nail Extensions",
    description: `Press-on nails vs salon nail extensions: cost (${salon.price} per salon visit vs from ${formatPrice(priceFrom)}), time, nail health and reuse compared.`,
    top: "Press-ons vs",
    bottom: "salon extensions",
    intro: `A salon set of extensions costs ${salon.price} a visit and takes ${salon.time} in the chair. Soft-gel press-ons give you the same shapes and finishes at home in ${claims.applyTime}, from ${formatPrice(priceFrom)}.`,
    image: photo("red-clutch"),
    steps: [
      { title: "Book vs open the box", text: "Extensions need an appointment and travel. Press-ons are ready whenever you are." },
      { title: `${salon.time} vs ${claims.applyTime}`, text: "Skip the time in the chair and do your nails at home." },
      { title: "Drill vs tabs", text: "No drilling or chemical soak-off: press-ons go on with adhesive tabs and come off with warm water." },
      { title: "One wear vs many", text: `Extensions are removed and binned. A Zuve set can be worn again, ${claims.reuse}.` },
    ],
    sections: [
      {
        heading: "Cost",
        paragraphs: [
          `Salon extensions cost ${salon.price} per visit, every time you want new nails. Zuve sets start at ${formatPrice(priceFrom)} and can be worn again, ${claims.reuse}, so the cost per wear keeps falling.`,
        ],
      },
      {
        heading: "Time",
        paragraphs: [
          `A salon set takes ${salon.time}, plus travel and booking. Press-ons take ${claims.applyTime} at home, and you can change them the same evening if your plans change.`,
        ],
      },
      {
        heading: "Nail health",
        paragraphs: [
          "Extensions usually involve drilling, filing and chemical removal. Press-ons go on with adhesive tabs and come off by soaking in warm, soapy water, so your natural nails stay as they are.",
        ],
      },
      {
        heading: "Look and variety",
        paragraphs: [
          "Cheap plastic press-ons often look obviously fake. Soft gel gives the shine, shape and finish of a salon set, and you're not limited to what one salon offers: change from a Soft Muse nude to a Dark Siren red whenever your mood does.",
        ],
      },
      {
        heading: "When a salon still makes sense",
        paragraphs: [
          "If you want fully custom nail art or need nails that stay on for several weeks without a break, a salon may suit you better. For everyday polish, workweeks, functions and switching looks often, press-ons win on cost and time.",
        ],
      },
    ],
    table: {
      caption: "Salon extensions vs cheap press-ons vs Zuve soft gel",
      columns: ["", "Salon extensions", "Cheap press-ons", "Zuve soft gel"],
      rows: [
        ["Cost", `${salon.price} per visit`, "Low upfront", `From ${formatPrice(priceFrom)}, reusable`],
        ["Time", `${salon.time} plus travel and booking`, "Quick", `${claims.applyTime} at home`],
        ["Nail health", "Drilling, filing, chemical removal", "Varies", "Adhesive tabs, soak-off removal"],
        ["Look", "Salon finish", "Often looks plastic", "Soft gel, salon shapes and finishes"],
        ["Variety", "Limited to salon stock", "High", "Mood-led drops: Soft Muse and Dark Siren"],
        ["Reuse", "No", "Sometimes", `Yes, ${claims.reuse}`],
      ],
      note: "Salon figures are the typical cost and time of a salon extension visit, as stated on zuvebeauty.com.",
    },
    products: ["crimson-french", "cloud-french", "kiss-me-red", "nude-chrome"],
    related: ["how-to-apply-press-on-nails", "how-to-reuse-press-on-nails", "nail-size-guide"],
    faqs: [
      { q: "Are press-ons cheaper than extensions?", a: `Yes. A salon set costs ${salon.price} per visit; Zuve sets start at ${formatPrice(priceFrom)} and can be worn again, ${claims.reuse}.` },
      { q: "Do press-ons damage your nails?", a: "Not when applied with tabs and removed by soaking. There's no drilling or chemical removal." },
      { q: "Do press-ons look as good as extensions?", a: "Soft gel gives a salon-style shine and shape, so they look far more natural than cheap plastic sets." },
    ],
  },
]

export function getGuide(handle: string) {
  return guides.find((guide) => guide.handle === handle)
}
