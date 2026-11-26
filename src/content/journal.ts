// Journal articles (05_Zuve_Sitemap_v2.csv pages 83–88). Every figure is
// interpolated from src/config/policies.ts so it matches the rest of the site.
// No invented reviews, ratings, statistics or expert quotes.

import { claims, formatPrice, offers, policy, priceFrom, salon } from "@/config/policies"
import { products } from "@/config/products"
import type { Article } from "@/content/types"

const photo = (name: string) => `/images/photos/${name}.jpg`

const costPerWear = formatPrice(Math.round(priceFrom / claims.reuseCount))
const freeShipping = formatPrice(policy.freeShippingFrom)
const codFee = formatPrice(policy.codFee)
const fastest = policy.processingDays[0] + policy.deliveryDays.metro[0]
const slowestMetro = policy.processingDays[1] + policy.deliveryDays.metro[1]
const slowest = policy.processingDays[1] + policy.deliveryDays.other[1]
const priceTo = formatPrice(Math.max(...products.map((p) => p.price)))

export const articles: Article[] = [
  {
    slug: "press-on-nails-falling-off-how-to-fix",
    title: "Press-On Nails Falling Off? 9 Reasons Why and How to Fix Each",
    description:
      "Press-on nails popping off early? Here are the 9 most common reasons, from oily nail beds to the wrong size, and the simple fix for each one.",
    date: "2026-11-18",
    readMinutes: 7,
    category: "Nail School",
    image: photo("white-french-gold-rings"),
    intro: `Press-on nails usually fall off early for one of three reasons: the natural nail wasn't clean and dry, the size was wrong, or the nail wasn't pressed on firmly for long enough. Fix those and most sets stay put for the full ${claims.wearWithTabs} you can expect with adhesive tabs. Below are all nine causes we see most often, with the fix for each.`,
    sections: [
      {
        heading: "Before you start: a 5-minute routine that prevents most problems",
        paragraphs: [
          "Most early lifting comes down to prep. Wash and dry your hands, file your natural nails short and even, push back your cuticles and buff lightly to take the shine off. Wipe every nail with the alcohol pad, size all ten fingers before you peel a single tab, then press each nail on from the cuticle to the tip and hold. Everything below is a variation on getting one of these steps right.",
        ],
      },
      {
        heading: "1. Oil or moisture on the natural nail",
        paragraphs: [
          "Hand cream, cuticle oil and even natural skin oils stop the adhesive gripping. This is the most common reason a nail lifts within the first day.",
          "Fix: apply your set before any hand cream or oil. Wipe every nail with the alcohol prep pad from the box and let it dry completely before you press.",
        ],
      },
      {
        heading: "2. The nail is too big or too small",
        paragraphs: [
          "A nail that overlaps your skin at the sides gets caught and levered off. One that's too narrow leaves the edges unsupported, so they lift.",
          "Fix: hold each press-on against your natural nail before applying. It should cover your nail from side to side without touching the skin. Between two sizes? Send us a photo and we'll help you choose.",
        ],
      },
      {
        heading: "3. Not enough pressure, or not for long enough",
        paragraphs: [
          "Adhesive needs firm, even pressure to bond. A quick tap leaves air pockets under the nail.",
          "Fix: press from the cuticle towards the tip and hold firmly for a few seconds on every finger, including your thumbs.",
        ],
      },
      {
        heading: "4. Skipping prep on a shiny nail",
        paragraphs: [
          "A very smooth, shiny natural nail gives the adhesive less to hold.",
          "Fix: push back your cuticles and buff the surface lightly with the file in the box before the alcohol wipe. Light is the key word: you only want to take the shine off.",
        ],
      },
      {
        heading: "5. Hot water too soon after applying",
        paragraphs: [
          "Long showers, washing up or a swim straight after application can soften the adhesive before it settles.",
          "Fix: apply your set when you have a quiet hour afterwards, and wear gloves for washing up.",
        ],
      },
      {
        heading: "6. Using your nails as tools",
        paragraphs: [
          "Opening cans, peeling labels and scraping things puts all the force on the tip, which pries the nail up from the base.",
          "Fix: use the pads of your fingers. It becomes habit within a day or two.",
        ],
      },
      {
        heading: "7. Tabs for a long event",
        paragraphs: [
          `Adhesive tabs are made for shorter wear and easy removal. For a wedding, a full day of functions or anything that needs to last longer than ${claims.wearWithTabs}, they may not be the right choice.`,
          "Fix: use nail glue instead of tabs for long events. Nail glue isn't included in the box.",
        ],
      },
      {
        heading: "8. Reusing old adhesive",
        paragraphs: [
          "When you reapply a set, any leftover adhesive on the back of the press-on stops a fresh tab sitting flat.",
          "Fix: clean the old adhesive off both your natural nails and the back of each press-on before you reuse them.",
        ],
      },
      {
        heading: "9. Natural nails that are too long or uneven",
        paragraphs: [
          "If your natural nail sticks out past the press-on, or the free edge is uneven, the press-on can't sit flush.",
          "Fix: file your natural nails short and even before you apply, so the whole press-on rests on the nail bed.",
        ],
      },
    ],
    table: {
      caption: "Quick fixes at a glance",
      columns: ["What you notice", "Likely cause", "Fix"],
      rows: [
        ["Lifts within hours", "Oil or moisture on the nail", "Alcohol wipe, apply before hand cream"],
        ["Edges catch on things", "Nail too big", "Size down, check side to side"],
        ["Pops off from the base", "Not pressed long enough", "Hold firmly for a few seconds"],
        ["Comes off in the shower", "Hot water too soon", "Wait an hour, wear gloves to wash up"],
        ["Fine for a day, then lifts", "Tabs used for a long event", "Use nail glue for big days"],
        ["Reused set won't stick", "Old adhesive left on", "Clean both surfaces first"],
      ],
      note: `With adhesive tabs, expect about ${claims.wearWithTabs} of wear. Nail glue holds longer.`,
    },
    products: ["toffee-french", "cloud-french", "kiss-me-red"],
    faqs: [
      {
        q: "How long should press-on nails stay on?",
        a: `With the adhesive tabs in the box, about ${claims.wearWithTabs}. Nail glue holds longer, so use it for weddings and long events.`,
      },
      {
        q: "Why does only one nail keep falling off?",
        a: "Usually that nail is the wrong size or wasn't pressed long enough. Try the next size down and hold it firmly for a few seconds.",
      },
      {
        q: "Can I reapply a nail that fell off?",
        a: "Yes. Clean the old adhesive off the press-on and your natural nail, wipe with alcohol, then apply a fresh tab or a little nail glue.",
      },
      {
        q: "Do press-on nails damage your natural nails?",
        a: "Not when you remove them gently. Soak in warm, soapy water and ease them off with the cuticle stick. Never pull or pry.",
      },
      {
        q: "What if my set arrives damaged?",
        a: `Tell us within ${policy.replacementWindow} of delivery with ${policy.replacementProof} and we'll replace it.`,
      },
    ],
    related: ["nail-shape-guide-almond-coffin-square", "press-on-nails-indian-summer-monsoon", "press-on-nails-vs-salon-extensions-cost-india"],
  },
  {
    slug: "nail-shape-guide-almond-coffin-square",
    title: "Almond vs Square vs Coffin: Which Nail Shape Suits You?",
    description:
      "Almond, square, coffin, oval or squoval? A practical guide to choosing a press-on nail shape for your hands, your day and your mood.",
    date: "2026-11-10",
    readMinutes: 6,
    category: "Nail School",
    image: photo("almond-french-drive"),
    intro:
      "Almond is the safest first choice for most hands: it tapers to a soft point that makes fingers look longer and suits almost any outfit. Square is bolder and easier for everyday tasks, coffin is the most dramatic, and oval and squoval are the most low-key. Here's how to choose between all five.",
    sections: [
      {
        heading: "Almond: the all-rounder",
        paragraphs: [
          "Almond nails are slim at the sides and taper to a rounded point. They lengthen the look of your fingers, which is why they flatter both wide and narrow nail beds.",
          "Most of the Zuve range is almond, from milky French tips to deep crimson. If you're trying press-ons for the first time and can't decide, start here.",
        ],
        list: ["Best for: everyday wear, weddings, first-timers", "Try: Cloud French, Crimson French, Mauve Me"],
      },
      {
        heading: "Square: bold and practical",
        paragraphs: [
          "Square nails have straight sides and a flat tip. They look graphic and modern, and the flat edge makes typing and everyday tasks easier than a pointed tip.",
          "On short lengths square reads clean and polished; on medium it becomes a statement.",
        ],
        list: ["Best for: busy days, statement prints and reds", "Try: Red Flag Energy, Leopard Chic, Espresso Yourself"],
      },
      {
        heading: "Coffin: the drama",
        paragraphs: [
          "Coffin (sometimes called ballerina) tapers like an almond but ends in a flat tip. It's the most fashion-forward shape and shows off detailed designs.",
          "On a short length it's surprisingly wearable, which is how we make it.",
        ],
        list: ["Best for: parties, nights out, nail art lovers", "Try: Tiny Blossom"],
      },
      {
        heading: "Oval: soft and classic",
        paragraphs: [
          "Oval nails are rounded all the way around. They're the most natural-looking shape and make embellished or rich colours feel elegant rather than loud.",
        ],
        list: ["Best for: traditional outfits, festive and bridal looks", "Try: Royal Obsession"],
      },
      {
        heading: "Squoval: the easy one",
        paragraphs: [
          "Squoval is a square with softened corners. It has the practicality of square without sharp edges catching on knitwear or hair, and it's the shape most people grow naturally.",
        ],
        list: ["Best for: work, short nails, low-maintenance weeks", "Try: Wine Me Up"],
      },
      {
        heading: "Length matters as much as shape",
        paragraphs: [
          "The same shape changes character with length. A short almond looks neat and polished enough for the office; a long almond becomes a statement for a party or a wedding. Square on a short length is the most practical nail there is, while a medium square reads bold and graphic.",
          "If you're new to press-ons, start with short or medium. You'll get used to typing, cooking and handling your phone with them, and shorter lengths have less leverage, so they're less likely to lift.",
        ],
        list: [
          "Short: work, busy weeks, first-timers",
          "Medium: everyday polish with a little drama",
          "Long: occasions and evenings out",
        ],
      },
      {
        heading: "Matching shape to the occasion",
        paragraphs: [
          "For weddings and festive days, almond and oval look elegant with traditional outfits and gold jewellery. For nights out, square and coffin carry bold colours and prints well. For work, a short squoval or square in a nude or soft French tip looks finished without drawing attention.",
          "Because press-ons come off at home and can be worn again, you don't have to commit: keep one everyday set and one statement set, and switch whenever your plans or your mood change.",
        ],
      },
      {
        heading: "Getting the fit right for any shape",
        paragraphs: [
          "Shape only looks right when the size is right. Hold each nail against your natural nail before applying: it should cover your nail from side to side without touching the skin. A nail that's too wide makes any shape look bulky and is more likely to lift at the edges. If you're between sizes, send us a photo and we'll help you choose.",
        ],
      },
      {
        heading: "How to choose in 30 seconds",
        paragraphs: [
          "Short, wide nail beds look longer in almond or oval. Long, narrow nail beds can carry square and coffin well. If you use your hands a lot at work, choose a short square or squoval. And if you simply want to change your look with your mood, pick one soft shape and one bold shape and switch between them.",
        ],
      },
    ],
    table: {
      caption: "Nail shapes compared",
      columns: ["Shape", "Tip", "Looks", "Easiest for daily tasks", "Zuve sets to try"],
      rows: [
        ["Almond", "Rounded point", "Lengthening, elegant", "Medium", "Cloud French, Crimson French"],
        ["Square", "Flat, sharp corners", "Bold, modern", "High", "Red Flag Energy, Leopard Chic"],
        ["Coffin", "Tapered, flat", "Dramatic", "Medium (on short)", "Tiny Blossom"],
        ["Oval", "Fully rounded", "Natural, classic", "High", "Royal Obsession"],
        ["Squoval", "Square, soft corners", "Clean, practical", "Highest", "Wine Me Up"],
      ],
      note: "Shop every shape at /collections/shape-almond, /collections/shape-square, /collections/shape-coffin, /collections/shape-oval and /collections/shape-squoval.",
    },
    products: ["cloud-french", "red-flag-energy", "tiny-blossom", "royal-obsession"],
    faqs: [
      {
        q: "Which nail shape is best for short fingers?",
        a: "Almond and oval. Both taper or curve at the tip, which makes fingers look longer.",
      },
      {
        q: "Which nail shape is most practical?",
        a: "Squoval and short square. The flatter tip makes typing and everyday tasks easier.",
      },
      {
        q: "What's the difference between coffin and square?",
        a: "Square has straight sides; coffin tapers in towards a flat tip, so it looks more dramatic.",
      },
      {
        q: "Which shape suits a wedding?",
        a: "Almond or oval, especially in French tips, nudes, pearls or rich reds.",
      },
    ],
    related: ["press-on-nails-for-diwali-karwa-chauth", "press-on-nails-falling-off-how-to-fix", "best-press-on-nails-india-2026"],
  },
  {
    slug: "press-on-nails-vs-salon-extensions-cost-india",
    title: "Press-On Nails vs Salon Extensions: The Real Cost in India",
    description: `Salon extensions cost ${salon.price} a visit. Soft-gel press-ons start at ${formatPrice(priceFrom)} and can be reused. Here's the full cost, time and nail-health comparison.`,
    date: "2026-11-02",
    readMinutes: 6,
    category: "Guides",
    image: photo("floating-nail"),
    intro: `Salon nail extensions typically cost ${salon.price} per visit and take ${salon.time} in the chair. A set of Zuve soft-gel press-ons starts at ${formatPrice(priceFrom)}, goes on in ${claims.applyTime} at home and can be worn again ${claims.reuse}, which works out at about ${costPerWear} a wear. Here's how the two compare on cost, time and your natural nails.`,
    sections: [
      {
        heading: "What a salon set really costs",
        paragraphs: [
          `The ${salon.price} range is the price of one set. Add travel, the time you take off and the fact that a salon set can't be taken off and worn again: when you want a new look, you pay for a new set.`,
          `Time matters too. ${salon.time} per appointment, plus booking and getting there, adds up quickly if you like changing your nails often.`,
        ],
      },
      {
        heading: "What press-ons cost",
        paragraphs: [
          `Zuve sets start at ${formatPrice(priceFrom)}. Each set includes the nails, 24 adhesive tabs, a nail file, a cuticle stick and an alcohol prep wipe, so there's nothing else you need to buy for a first wear.`,
          `Because the set can be worn again ${claims.reuse} with gentle removal, the cost per wear drops to about ${costPerWear} for our lowest-priced sets.`,
        ],
      },
      {
        heading: "Time and convenience",
        paragraphs: [
          `Press-ons go on at home in ${claims.applyTime}: prep, size, stick and press. There's no appointment, and you can switch from a soft nude for the week to a deep red for the weekend.`,
        ],
      },
      {
        heading: "Your natural nails",
        paragraphs: [
          "Salon extensions involve drilling, filing and chemical removal. Press-ons use adhesive tabs on lightly prepped nails and come off with a soak in warm, soapy water. Removed gently, they leave your natural nails as they were.",
        ],
      },
      {
        heading: "Working out your own cost per wear",
        paragraphs: [
          `Cost per wear is simple: divide what you paid for a set by the number of times you wear it. A ${formatPrice(priceFrom)} set worn ${claims.reuseCount} times comes to about ${costPerWear} a wear. Higher-priced sets cost a little more per wear, but the maths works the same way, and every extra wear brings the number down.`,
          "A salon set can't be reused, so its cost per wear is simply its price. If you change your nails often, for work, weekends and occasions, that difference adds up over a year.",
        ],
      },
      {
        heading: "Making a set last for more wears",
        paragraphs: [
          "Reuse depends on how gently you remove your nails and how you store them. Soak your fingertips in warm, soapy water for a few minutes, then ease the edges up with the cuticle stick. Never pull or pry. Clean the old adhesive off the back of each nail and store the set in its box, so the nails keep their shape and you can find every size next time.",
        ],
        list: [
          "Remove by soaking, never by pulling",
          "Clean old adhesive off before reapplying",
          "Store the set flat in its box",
          "Use fresh tabs or a little nail glue each time",
        ],
      },
      {
        heading: "When a salon still makes sense",
        paragraphs: [
          "If you want a fully custom design or very long sculpted extensions that stay on for weeks, a salon is still the way to go. Press-ons win when you want salon-looking nails quickly, often and without the bill.",
        ],
      },
      {
        heading: "The hidden costs nobody mentions",
        paragraphs: [
          "A salon visit often means paying for travel or parking, taking time out of a working day, and booking ahead around the salon's schedule. Refills and removals can add to the bill. Press-ons move all of that home: the only extra you might want is nail glue for long events, which isn't included in the box.",
          `If you change your nails for occasions, two sets is the easiest way to clear free shipping from ${freeShipping}, and you'll have one soft look and one bold look ready to switch between.`,
        ],
      },
      {
        heading: "Shipping and payment",
        paragraphs: [
          `Orders ship in ${policy.processing} and are delivered in ${policy.delivery}. Shipping is free from ${freeShipping}, which is about two sets, and cash on delivery is available for a ${codFee} handling fee.`,
        ],
      },
    ],
    table: {
      caption: "Salon extensions vs Zuve soft-gel press-ons",
      columns: ["", "Salon extensions", "Zuve press-ons"],
      rows: [
        ["Price", `${salon.price} per visit`, `From ${formatPrice(priceFrom)} per set`],
        ["Time", `${salon.time}, plus travel`, `${claims.applyTime} at home`],
        ["Reusable", "No", `Yes, ${claims.reuse}`],
        ["Cost per wear", `${salon.price}`, `About ${costPerWear}`],
        ["Nail prep", "Drilling and filing", "Light buff and alcohol wipe"],
        ["Removal", "Chemical removal", "Warm, soapy water soak"],
      ],
      note: "Salon figures are the ranges stated on zuvebeauty.com. Cost per wear uses our lowest set price and minimum reuse figure.",
    },
    products: ["cloud-french", "crimson-french", "nude-chrome", "tiny-blossom"],
    faqs: [
      {
        q: "Are press-on nails cheaper than salon extensions?",
        a: `Yes. Salon extensions cost ${salon.price} per visit; Zuve press-ons start at ${formatPrice(priceFrom)} and can be reused ${claims.reuse}.`,
      },
      {
        q: "Do press-on nails look like salon nails?",
        a: "Soft gel comes in salon shapes and finishes, so a well-sized, well-applied set looks salon-done rather than plastic.",
      },
      {
        q: "How long do press-on nails last?",
        a: `About ${claims.wearWithTabs} with adhesive tabs; nail glue holds longer.`,
      },
      {
        q: "Are press-ons better for my nails than acrylics?",
        a: "They avoid drilling and chemical removal. Remove them gently by soaking and easing them off, never pulling.",
      },
      {
        q: "Is cash on delivery available?",
        a: `Yes, for a ${codFee} handling fee. Orders from ${freeShipping} ship free.`,
      },
    ],
    related: ["best-press-on-nails-india-2026", "press-on-nails-falling-off-how-to-fix", "nail-shape-guide-almond-coffin-square"],
  },
  {
    slug: "press-on-nails-indian-summer-monsoon",
    title: "Do Press-On Nails Survive Indian Summer and Monsoon?",
    description:
      "Heat, sweat and humidity are hard on any manicure. Here's how to prep, apply and wear press-on nails through Indian summers and monsoon season.",
    date: "2026-10-26",
    readMinutes: 6,
    category: "Nail School",
    image: photo("blue-white-bag"),
    intro: `Yes, press-on nails can be worn through Indian summers and the monsoon, but heat, sweat and constant hand-washing make prep matter more. Start with a completely dry, oil-free nail, choose a shorter length, and use nail glue rather than tabs if you need them to last beyond ${claims.wearWithTabs}. Here's what helps.`,
    sections: [
      {
        heading: "Why humidity is tricky",
        paragraphs: [
          "Adhesive grips best on a clean, dry surface. In humid weather your hands carry more moisture, and in summer more sweat and oil, so the bond has a harder job.",
          "None of this means press-ons won't work. It means the five minutes of prep before you apply count for more than usual.",
        ],
      },
      {
        heading: "Prep in a cool, dry room",
        paragraphs: [
          "Apply your set somewhere cool, ideally with a fan or AC running, and with completely dry hands. Wipe each nail with the alcohol pad and wait for it to dry before pressing.",
        ],
        list: [
          "Wash and dry hands, then skip hand cream until after",
          "Push back cuticles and buff lightly",
          "Alcohol wipe every nail, let it dry",
          "Press firmly from cuticle to tip and hold",
        ],
      },
      {
        heading: "Sweat, sunscreen and hand sanitiser",
        paragraphs: [
          "In summer your hands meet more than water. Sunscreen and body lotion leave an oily film, and if it gets on your nails before you apply, the adhesive struggles from the start. Hand sanitiser is mostly alcohol, so it won't harm a set that's already on, but avoid rubbing it under the edges of the nails.",
          "If your hands sweat a lot, apply your set first thing in the morning or late in the evening when it's cooler, and keep your hands out of hot water for the first hour.",
        ],
      },
      {
        heading: "Go shorter",
        paragraphs: [
          "Short and medium lengths have less leverage, so they're less likely to lift when you're busy. Short square, squoval and coffin shapes are especially practical in the rains.",
        ],
      },
      {
        heading: "Tabs or glue?",
        paragraphs: [
          `Adhesive tabs are quick and gentle, and give about ${claims.wearWithTabs} of wear. If you're travelling, at a wedding or simply want longer wear, use nail glue instead. Nail glue isn't included in the box.`,
        ],
      },
      {
        heading: "Daily habits that help",
        paragraphs: [
          "Dry your hands properly after washing, wear gloves for chores, and avoid soaking your hands for long periods for the first hour after applying. If one nail lifts, reapply it with a fresh tab rather than pressing it back down.",
        ],
      },
      {
        heading: "If a nail lifts during the day",
        paragraphs: [
          "Don't press a lifted nail back down: trapped moisture under it will only make it lift again. Take it off, dry both surfaces, clean off the old adhesive and reapply with a fresh tab or a little nail glue. Carrying a few spare tabs in your bag makes this a one-minute fix.",
        ],
      },
      {
        heading: "Removing them after a humid week",
        paragraphs: [
          "Removal is the same in any season: soak your fingertips in warm, soapy water for a few minutes, then ease the edges up with the cuticle stick. Never pull or pry. Let your natural nails dry fully, clean the adhesive off the press-ons and store them in their box so they're ready for your next wear.",
          "Give your natural nails a few hours to breathe between sets if you can, and apply a little cuticle oil once your press-ons are off, not before you put them on.",
        ],
      },
      {
        heading: "Colours for the season",
        paragraphs: [
          "Summer suits soft nudes, florals and pastels; the monsoon is a good time for deeper shades that hide everyday wear. Changing with the weather is the point of press-ons.",
        ],
      },
    ],
    table: {
      caption: "Summer and monsoon wear tips",
      columns: ["Situation", "What to do"],
      rows: [
        ["Hot, sweaty hands", "Apply in a cool room, hands fully dry"],
        ["High humidity", "Alcohol wipe and wait until the nail is dry"],
        ["Lots of hand-washing", "Pat dry, wear gloves for chores"],
        ["Travel or long events", "Use nail glue instead of tabs"],
        ["Busy days", "Choose a short or medium length"],
      ],
      note: `Expect about ${claims.wearWithTabs} with adhesive tabs. Wear time varies with your routine and the weather.`,
    },
    products: ["tiny-blossom", "wine-me-up", "toffee-french"],
    faqs: [
      {
        q: "Can I wear press-on nails in the monsoon?",
        a: "Yes. Prep on dry nails in a cool room, choose a shorter length and dry your hands well after washing.",
      },
      {
        q: "Do press-on nails come off in water?",
        a: "Soaking in warm, soapy water is how you remove them, so avoid long soaks while wearing them, especially in the first hour.",
      },
      {
        q: "Should I use glue or tabs in summer?",
        a: `Tabs give about ${claims.wearWithTabs}. For longer wear, travel or events, use nail glue.`,
      },
      {
        q: "Which length is best for humid weather?",
        a: "Short or medium. Shorter nails have less leverage and are less likely to lift.",
      },
    ],
    related: ["press-on-nails-falling-off-how-to-fix", "nail-shape-guide-almond-coffin-square", "press-on-nails-for-diwali-karwa-chauth"],
  },
  {
    slug: "press-on-nails-for-diwali-karwa-chauth",
    title: "Press-On Nails for Diwali & Karwa Chauth: 2026 Guide",
    description:
      "Festive nails without the salon queue: how to pick press-on nails for Diwali and Karwa Chauth, when to order, and how to make them last all day.",
    date: "2026-10-12",
    readMinutes: 5,
    category: "Occasions",
    image: photo("red-satin"),
    intro: `For Diwali and Karwa Chauth, choose rich reds, burgundies, chrome or embellished sets, order at least ${slowest} business days before the day, and use nail glue if you'll wear them through long celebrations. Here's how to choose, when to order and how to make your festive set last.`,
    sections: [
      {
        heading: "Choose your festive look",
        paragraphs: [
          "Festive nails should match your outfit and your jewellery. Classic reds and crimson French tips suit traditional wear; burgundy and chrome feel modern; embellished sets add a little sparkle for the main day.",
        ],
        list: [
          "Red lehenga or saree: Kiss Me Red, Unapologetic Red, Crimson French",
          "Gold jewellery: Royal Obsession, Nude Chrome",
          "Deeper tones: Burgundy With Benefits, Wine Me Up",
        ],
      },
      {
        heading: "When to order",
        paragraphs: [
          `Orders are processed in ${policy.processing} and delivered in ${policy.delivery}. That means ${fastest} to ${slowestMetro} business days to most metros and up to ${slowest} business days elsewhere.`,
          "Festive weeks are busy for couriers, so order early and keep a day or two spare. Check your pincode on any product page for an estimated delivery date.",
        ],
      },
      {
        heading: "Make them last through the celebrations",
        paragraphs: [
          `Puja, cooking, guests and late nights are hard on nails. Adhesive tabs give about ${claims.wearWithTabs}; for a long festive day, use nail glue instead. Apply your set the evening before, on clean, dry nails, so the adhesive has time to settle.`,
        ],
      },
      {
        heading: "Fit before festivities",
        paragraphs: [
          "A festive day is the wrong time to discover a nail is the wrong size. When your set arrives, lay it out and match a nail to each finger before the day itself. Each press-on should cover your natural nail from side to side without touching the skin. If you're between sizes, send us a photo and we'll help you choose.",
          `Open your parcel with your phone recording: if anything arrives damaged, tell us within ${policy.replacementWindow} of delivery with ${policy.replacementProof} and we'll replace it.`,
        ],
      },
      {
        heading: "Mehendi first, nails second",
        paragraphs: [
          "If you're applying mehendi, do it before your nails, or keep your nails off until the mehendi is dry and the oil has been wiped away. Oil on the nail is the biggest reason press-ons lift.",
        ],
      },
      {
        heading: "Pick the right length for the day",
        paragraphs: [
          "Festive days involve a lot of hands-on work: lighting diyas, serving food, tying rakhis or helping in the kitchen. Medium lengths look dressed up without getting in the way. If you'll be cooking or hosting, a short square or squoval is easier; if the day is about photos and dressing up, a long almond makes a statement.",
        ],
      },
      {
        heading: "A simple festive routine",
        paragraphs: [
          "The evening before: file your natural nails short and even, push back cuticles, buff lightly and wipe each nail with the alcohol pad. Size every finger, then apply with nail glue for long wear. On the day, skip heavy hand cream on your nails, wear gloves if you're washing up, and keep a couple of spare tabs in your clutch for a quick fix.",
        ],
        list: [
          "Evening before: prep, size and apply",
          "On the day: no oil on the nails, gloves for chores",
          "After: soak off gently and store in the box for your next celebration",
        ],
      },
      {
        heading: "After the festival",
        paragraphs: [
          `When the celebrations are over, don't pull your nails off. Soak your fingertips in warm, soapy water, ease the edges up with the cuticle stick, clean off the adhesive and store the set in its box. Worn gently, a set can be reused ${claims.reuse}, so the same nails can come out again for the next wedding or family function.`,
        ],
      },
      {
        heading: "Ordering for family or friends",
        paragraphs: [
          `Buying for sisters, cousins or a group? Two sets usually clear free shipping, which starts at ${freeShipping}. For larger group orders, email us and we'll help with sizes and delivery.`,
        ],
      },
    ],
    table: {
      caption: "Festive ordering at a glance",
      columns: ["", "Metros", "Rest of India"],
      rows: [
        ["Processing", policy.processing, policy.processing],
        ["Delivery", `${policy.deliveryDays.metro[0]}–${policy.deliveryDays.metro[1]} business days`, `${policy.deliveryDays.other[0]}–${policy.deliveryDays.other[1]} business days`],
        ["Order at least", `${slowestMetro} business days ahead`, `${slowest} business days ahead`],
        ["Payment", `UPI, cards, COD (${codFee} fee)`, `UPI, cards, COD (${codFee} fee)`],
      ],
      note: `Shipping is free on orders from ${freeShipping}. Estimates are based on our standard shipping times.`,
    },
    products: ["kiss-me-red", "royal-obsession", "crimson-french", "nude-chrome"],
    faqs: [
      {
        q: "When should I order press-on nails for Diwali?",
        a: `At least ${slowest} business days before, or ${slowestMetro} if you're in a metro. Festive weeks are busy, so leave a day or two spare.`,
      },
      {
        q: "Which press-on colours suit Karwa Chauth?",
        a: "Reds and crimson French tips are classic; embellished and chrome sets go well with gold jewellery.",
      },
      {
        q: "Will press-ons last through a long festive day?",
        a: `Tabs give about ${claims.wearWithTabs}. For a long day of celebrations, use nail glue instead.`,
      },
      {
        q: "Should I apply mehendi before or after press-ons?",
        a: "Before. Make sure the mehendi is dry and wipe away any oil before you apply your nails.",
      },
      {
        q: "Is there an offer for first orders?",
        a: `Join our list for ${offers.firstOrder}.`,
      },
    ],
    related: ["nail-shape-guide-almond-coffin-square", "press-on-nails-falling-off-how-to-fix", "best-press-on-nails-india-2026"],
  },
  {
    slug: "best-press-on-nails-india-2026",
    title: "Best Press-On Nails in India 2026: An Honest Comparison",
    description:
      "Comparing Indian press-on nail brands on material, nails per set, price, shipping and COD, with verified figures. Written by Zuve, so we say so upfront.",
    date: "2026-10-05",
    readMinutes: 8,
    category: "Guides",
    image: photo("box-set-red-tips"),
    intro: `The best press-on nails for you depend on what you value: the lowest price, the most nails per set, or a premium soft-gel finish that can be reused. Value brands sell sets from around ₹399; premium handmade gel sits around ₹1,599; Zuve sits between at ${formatPrice(priceFrom)}–${priceTo} for reusable soft gel. We make Zuve, so read this as our honest view and check each brand yourself.`,
    sections: [
      {
        heading: "A note before you read",
        paragraphs: [
          "This guide is published by Zuve Beauty. We've compared brands on things you can check yourself: price, nails per set, material, shipping and returns. We haven't included star ratings or customer counts, because we can't verify them.",
        ],
      },
      {
        heading: "What actually matters when you compare",
        paragraphs: [
          "Price per set tells only part of the story. Look at how many nails you get, whether the set is reusable, what the material is, and what shipping and COD will add at checkout.",
        ],
        list: [
          "Material: plastic (ABS), gel or soft gel",
          "Nails per set and the number of sizes",
          "Reuse: how many times you can wear the set",
          "Free-shipping threshold and COD fee",
          "Returns and damage policy",
        ],
      },
      {
        heading: "Value brands",
        paragraphs: [
          "Brands such as Renée, nailinit and Pep Nails' core range sit around ₹369–₹749 a set with 24–30 nails. They're a good choice if you want lots of variety at a low price. Most aren't positioned as soft gel, and finishes vary.",
        ],
      },
      {
        heading: "Mid-price soft gel and handmade",
        paragraphs: [
          "Pep Nails' Soft Gel line, NailKnack and Gush Beauty sit roughly between ₹599 and ₹999. This is the closest group to Zuve, with soft-gel or handmade gel sets and a range of shapes and lengths.",
        ],
      },
      {
        heading: "Premium",
        paragraphs: [
          "Milo Nails makes handmade, made-to-order gel sets with a median price around ₹1,599 and a size-exchange option. It's the choice if you want a fully premium, made-for-you set and don't mind the price.",
        ],
      },
      {
        heading: "Where Zuve fits",
        paragraphs: [
          `Zuve sets are soft gel, priced from ${formatPrice(priceFrom)}, reusable ${claims.reuse}, and organised by mood (Soft Muse and Dark Siren) as well as shape and length. Most of our sets have 15 nails, fewer than many value brands, which is why we focus on finish and reuse rather than count.`,
          `Shipping is free from ${freeShipping}, COD carries a ${codFee} fee, and damaged sets are replaced when you tell us within ${policy.replacementWindow} with ${policy.replacementProof}.`,
        ],
      },
      {
        heading: "Price per nail versus price per wear",
        paragraphs: [
          "Brands with 24–30 nails per set look cheaper per nail, and for many people that's the right measure. But if you reuse your sets, the number that matters more is the cost each time you wear them. A set you can wear several times can work out cheaper over a few months than a lower-priced set you wear once.",
          `For Zuve, a ${formatPrice(priceFrom)} set worn ${claims.reuse} works out at about ${costPerWear} a wear. Other brands state their own reuse figures, so do the same sum with theirs.`,
        ],
      },
      {
        heading: "Shapes, lengths and finishes",
        paragraphs: [
          "Range matters as much as price. Most brands in this list sell almond, square and coffin shapes in short, medium and long lengths, and several organise their shop by occasion, colour or finish as well. Zuve organises sets by shape, length and finish, plus two moods: Soft Muse for nudes, pastels and florals, and Dark Siren for deep reds, burgundies, blacks and bold prints.",
          "If you already know your shape and length, filter by those first. If you're shopping for an occasion, browse a brand's occasion or festive edit and check delivery times before you order.",
        ],
      },
      {
        heading: "Check the small print",
        paragraphs: [
          "Most Indian press-on brands don't accept returns on opened sets for hygiene reasons, and replace only damaged or incorrect items within a short window, usually with an unboxing video. Milo Nails is the one brand in this comparison offering a size exchange. Read each brand's policy before you order, especially if you're unsure of your size.",
        ],
      },
      {
        heading: "How to choose",
        paragraphs: [
          "If budget comes first, a value brand will serve you well. If you want soft gel at under ₹1,000 with a reusable set, compare the mid-price group, Zuve included. If you want made-to-order premium, look at Milo. Whatever you pick, check the size guide before you buy.",
        ],
      },
    ],
    // [CONFIRM] client to approve naming competitors
    table: {
      caption: "Indian press-on nail brands compared",
      columns: ["Brand", "Typical price per set", "Nails per set", "Free shipping from", "COD", "Returns"],
      rows: [
        ["Zuve Beauty", `${formatPrice(priceFrom)}–${priceTo}`, "10–30", freeShipping, `${codFee} fee`, `Damage only, ${policy.replacementWindow}`],
        ["Milo Nails", "₹1,199–2,099", "10 (S/M/L)", "Prepaid orders", "May be available", "2-day size exchange (₹150)"],
        ["Pep Nails", "₹399–749 (Soft Gel ₹699–899)", "24/30", "₹799", "₹100 fee below ₹799", "Damage only, 24 h"],
        ["NailKnack", "₹600–700", "10 or 20", "₹500–599", "₹50 fee", "Damage only, 7 days"],
        ["Gush Beauty", "₹599–999", "24", "₹799–999", "₹79 fee", "Not verified"],
        ["nailinit", "₹399–449", "24", "Standard shipping free", "Not verified", "Damage/wrong item, 48 h"],
        ["Renée Cosmetics", "₹369–469", "24/30", "₹399", "Not verified", "No returns on opened"],
      ],
      note: "Prices and terms were checked on each brand's own website on 9 Oct 2026 and change often. Check before you buy. Published by Zuve Beauty.",
    },
    products: ["crimson-french", "cloud-french", "burgundy-with-benefits", "mauve-me"],
    faqs: [
      {
        q: "Which press-on nails are best in India?",
        a: "It depends on your priority: value brands for price and variety, mid-price soft gel for finish and reuse, or made-to-order premium for a custom set.",
      },
      {
        q: "Are soft-gel press-ons better than plastic ones?",
        a: "Soft gel is more flexible and gives a salon-like finish. Plastic (ABS) sets are usually cheaper.",
      },
      {
        q: "How many times can you reuse press-on nails?",
        a: `Zuve sets can be worn ${claims.reuse} with gentle removal. Other brands state their own figures.`,
      },
      {
        q: "Who wrote this comparison?",
        a: "Zuve Beauty. We've used figures from each brand's own website and avoided ratings we can't verify.",
      },
      {
        q: "Do Zuve press-ons come with glue?",
        a: "Each set comes with 24 adhesive tabs, a nail file, a cuticle stick and an alcohol wipe. Nail glue isn't included.",
      },
    ],
    related: ["press-on-nails-vs-salon-extensions-cost-india", "nail-shape-guide-almond-coffin-square", "press-on-nails-falling-off-how-to-fix"],
  },
]

export function getArticle(slug: string) {
  return articles.find((article) => article.slug === slug)
}
