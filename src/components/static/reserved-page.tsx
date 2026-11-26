import { ArrowRight, Mail } from "lucide-react"
import Link from "next/link"

import { Reveal } from "@/components/motion/reveal"
import { PageHero } from "@/components/page/page-hero"
import { SignupPrompt } from "@/components/page/prompts"
import { ProductRail } from "@/components/product/product-rail"
import { bestsellers } from "@/config/products"
import { siteConfig } from "@/config/site"

export type ReservedSpec = {
  handle: string
  title: string
  description: string
  top: string
  bottom: string
  intro: string
  image?: string
  /** What's planned, shown as a short list. */
  points: string[]
  /** Email subject for enquiries; omitted for pages that only take sign-ups. */
  enquiry?: string
  signup?: { title: string; text: string }
  noindex?: boolean
  /** Defaults to /pages/{handle}. */
  href?: string
  parent?: { label: string; href: string }
}

// Reserved and early pages (sitemap 40–45, 77). Each states plainly what
// exists today and routes to email or a sign-up instead of a dead end.
// [CONFIRM] Scope, pricing and launch dates for each with the client.
export const reservedPages: ReservedSpec[] = [
  {
    handle: "custom-sets",
    title: "Custom Press-On Nail Sets",
    description: "Custom press-on nails from Zuve: ask about custom sizes, colours or a design for your wedding or event.",
    top: "Custom sets",
    bottom: "made for your hands",
    intro: "Want a set in your exact sizes, a colour matched to your outfit, or a design for your wedding? Tell us what you have in mind.",
    image: "/images/photos/box-set-red-tips.jpg",
    points: [
      "Send a photo of your nails next to a ruler, or your sizes from a set you own",
      "Share inspiration: an outfit, a colour swatch or a photo of a design you love",
      "Tell us your date so we can tell you honestly whether we can make it in time",
    ],
    enquiry: "Custom set enquiry",
  },
  {
    handle: "wholesale",
    title: "Wholesale & Salon Partners",
    description: "Stock Zuve press-on nails in your salon or store, or order in bulk for events. Contact our team by email.",
    top: "Wholesale",
    bottom: "& salon partners",
    intro: "Salons, boutiques and event planners: we’re setting up wholesale and bulk orders. Email us and we’ll share what’s possible.",
    image: "/images/photos/flatlay.jpg",
    points: ["Salon and boutique stockists", "Bulk orders for weddings, corporate gifting and events", "Retail and quick-commerce listings"],
    enquiry: "Wholesale enquiry",
  },
  {
    handle: "nail-club",
    title: "Nail Club",
    description: "Nail Club is a planned membership for regular Zuve customers. Join the list to hear when it opens.",
    top: "Nail Club",
    bottom: "coming soon",
    intro: "A membership for regulars: a new set on your schedule and early access to drops. We’re still building it.",
    image: "/images/photos/lover-girl-edit.jpg",
    points: ["A new set delivered on your schedule", "First look at every drop", "Members-only shades"],
    signup: { title: "Be first to join", text: "Leave your email and we’ll tell you when Nail Club opens." },
    noindex: true,
  },
  {
    handle: "stockists",
    title: "Stockists",
    description: "Where to buy Zuve press-on nails. Right now Zuve is sold only on zuvebeauty.com.",
    top: "Stockists",
    bottom: "where to find us",
    intro: "Right now Zuve is sold only here, on our own site, with delivery across India. Stores and marketplaces will be listed here as they launch.",
    points: ["Online: zuvebeauty.com, delivering across India", "Want to stock Zuve? See wholesale"],
    enquiry: "Stockist enquiry",
    noindex: true,
  },
  {
    handle: "collabs",
    title: "Collabs",
    description: "Creator and brand collaborations with Zuve Beauty. Get in touch to work with us.",
    top: "Collabs",
    bottom: "create with us",
    intro: "Creators, stylists and brands: if you’d like to work with Zuve on content or a collaboration set, we’d love to hear from you.",
    image: "/images/photos/mirror-standards.jpg",
    points: ["Creator content and gifting", "Collaboration sets and capsule drops", "Wedding and styling partnerships"],
    enquiry: "Collaboration enquiry",
    noindex: true,
  },
  {
    handle: "gift-wrap",
    parent: { label: "Gifting", href: "/pages/gifting" },
    title: "Gift Wrap",
    description: "Gift wrap for Zuve press-on nails: a wrapped box with a handwritten message card. Coming soon.",
    top: "Gift wrap",
    bottom: "with a note from you",
    intro: "A wrapped box and a message card, so your set arrives ready to give. Gift wrap isn’t available to add to orders yet.",
    image: "/images/photos/branded-set-velvet.jpg",
    points: ["Your set in its Zuve box, wrapped", "A message card with your note", "No prices on anything inside"],
    enquiry: "Gift wrap request",
    noindex: true,
  },
]

/** /products/gift-card (sitemap 43), reserved for digital gift cards. */
export const giftCard: ReservedSpec = {
  handle: "gift-card",
  href: "/products/gift-card",
  parent: { label: "Gifting", href: "/pages/gifting" },
  title: "Gift Card",
  description: "Zuve digital gift cards are coming soon. Until then, any Zuve set makes an easy gift.",
  top: "Gift card",
  bottom: "coming soon",
  intro: "Digital gift cards aren’t available yet. Until they are, any set makes an easy gift: each comes in a range of sizes, so you don’t need hers.",
  image: "/images/photos/floating-nails-logo.jpg",
  points: ["Digital gift cards delivered by email", "Any amount, spent on any set", "A note from you with every card"],
  signup: { title: "Tell me when gift cards launch", text: "Leave your email and we’ll let you know." },
  noindex: true,
}

export function getReserved(handle: string) {
  return reservedPages.find((page) => page.handle === handle)
}

export function ReservedPage({ spec }: { spec: ReservedSpec }) {
  const mail = spec.enquiry && `mailto:${siteConfig.email}?subject=${encodeURIComponent(spec.enquiry)}`

  return (
    <>
      <PageHero
        crumbs={[...(spec.parent ? [spec.parent] : []), { label: spec.title, href: spec.href ?? `/pages/${spec.handle}` }]}
        top={spec.top} bottom={spec.bottom} intro={spec.intro} image={spec.image}>
        {mail && (
          <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center sm:gap-6">
            <a
              href={mail}
              className="inline-flex h-[52px] items-center justify-center gap-2 rounded-xl bg-black px-7 font-medium text-white transition-opacity hover:opacity-85 max-[479px]:w-full"
            >
              <Mail className="size-4" aria-hidden /> Email us
            </a>
            <a href={mail} className="text-link">
              {siteConfig.email}
            </a>
          </div>
        )}
      </PageHero>
      <section className="px-gutter py-16 md:py-20 lg:py-[100px]">
        <div className="grid gap-6 lg:grid-cols-12 lg:gap-10">
          <Reveal className="lg:col-span-5">
            <h2>
              <span className="text-h1 block">What’s</span>
              <span className="text-serif-xl block">{spec.enquiry ? "possible" : "planned"}</span>
            </h2>
          </Reveal>
          <Reveal delay={0.1} className="lg:col-span-6 lg:col-start-7">
            <ul className="divide-y divide-cloud border-y border-cloud">
              {spec.points.map((point) => (
                <li key={point} className="text-lead py-4">
                  {point}
                </li>
              ))}
            </ul>
            {spec.handle === "stockists" && (
              <Link href="/pages/wholesale" className="group text-link mt-4 gap-2 text-lg">
                Wholesale & salon partners <ArrowRight className="size-4" aria-hidden />
              </Link>
            )}
          </Reveal>
        </div>
      </section>
      {spec.signup && <SignupPrompt title={spec.signup.title} text={spec.signup.text} />}
      <ProductRail top="Bestsellers" bottom="shop today" products={bestsellers()} link={{ label: "Shop all sets", href: "/collections/all" }} className="bg-cloud-soft" />
    </>
  )
}
