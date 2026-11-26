export const siteConfig = {
  name: "Zuve Beauty",
  legalName: "Zuve Beauty Private Limited",
  tagline: "Soft today. Bold tomorrow.",
  description:
    "Reusable soft-gel press-on nails, designed in India for every mood. Salon-quality nails in under 10 minutes, from ₹599.",
  url: process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000",
  email: "support@zuvebeauty.com",
  phone: { display: "+91 99953 62285", href: "tel:+919995362285" },
  // [CONFIRM] The current site has no WhatsApp channel (Report 1, Z-25). WhatsApp
  // buttons stay hidden, falling back to email, until a number is set.
  whatsappNumber: process.env.NEXT_PUBLIC_WHATSAPP_NUMBER ?? "",
  hours: "Mon–Sat, 10:00–18:00 IST",
  instagram: { handle: "@zuve.beauty", href: "https://www.instagram.com/zuve.beauty/" },
  address: ["TARA 128, Santhosh Bhavan, Bosco Nagar", "Vellanikkara KAU P.O, Thrissur", "Kerala 680656"],
}

/** wa.me link with an optional prefilled message, or undefined when WhatsApp isn't set up. */
export function whatsappLink(text?: string) {
  const number = siteConfig.whatsappNumber.replace(/\D/g, "")
  if (!number) return undefined
  return `https://wa.me/${number}${text ? `?text=${encodeURIComponent(text)}` : ""}`
}

export type NavItem = { title: string; href: string }
export type MenuGroup = { title: string; items: NavItem[] }
export type MainNavItem = NavItem & { groups?: MenuGroup[] }

export const shapeLinks: NavItem[] = [
  { title: "Almond", href: "/collections/shape-almond" },
  { title: "Square", href: "/collections/shape-square" },
  { title: "Coffin", href: "/collections/shape-coffin" },
  { title: "Oval", href: "/collections/shape-oval" },
  { title: "Squoval", href: "/collections/shape-squoval" },
]

export const lengthLinks: NavItem[] = [
  { title: "Short", href: "/collections/length-short" },
  { title: "Medium", href: "/collections/length-medium" },
  { title: "Long", href: "/collections/length-long" },
]

export const finishLinks: NavItem[] = [
  { title: "French", href: "/collections/finish-french" },
  { title: "Cat-eye", href: "/collections/finish-cat-eye" },
  { title: "Chrome", href: "/collections/finish-chrome" },
  { title: "Floral", href: "/collections/finish-floral" },
  { title: "Solid", href: "/collections/finish-solid" },
  { title: "Shimmer", href: "/collections/finish-shimmer" },
  { title: "Animal print", href: "/collections/finish-animal-print" },
]

export const occasionLinks: NavItem[] = [
  { title: "Festive Edit", href: "/collections/festive-edit" },
  { title: "Bridal", href: "/collections/occasion-bridal" },
  { title: "Party", href: "/collections/occasion-party" },
  { title: "Everyday", href: "/collections/occasion-everyday" },
  { title: "Work", href: "/collections/occasion-work" },
  { title: "Gifting", href: "/pages/gifting" },
]

export const nailSchoolLinks: NavItem[] = [
  { title: "How to Apply", href: "/pages/how-to-apply-press-on-nails" },
  { title: "Remove & Reuse", href: "/pages/how-to-reuse-press-on-nails" },
  { title: "Size & Fit", href: "/pages/nail-size-guide" },
  { title: "Press-On vs Extensions", href: "/pages/press-on-nails-vs-nail-extensions" },
  { title: "Journal", href: "/blogs/news" },
  { title: "FAQ", href: "/pages/faq" },
]

// Six top-level slots and their mega-menus (sitemap strategy, Decision 3).
// Every label is a live link (Report 1, Z-07).
export const mainNav: MainNavItem[] = [
  {
    title: "Shop",
    href: "/collections/all",
    groups: [
      {
        title: "Shop",
        items: [
          { title: "Shop All", href: "/collections/all" },
          { title: "Bestsellers", href: "/collections/bestsellers" },
          { title: "New In", href: "/collections/new-in" },
          { title: "Accessories", href: "/collections/accessories" },
          { title: "Build a Bundle", href: "/pages/build-your-bundle" },
        ],
      },
      { title: "Shape", items: shapeLinks },
      { title: "Length", items: lengthLinks },
      { title: "Finish", items: finishLinks },
      {
        title: "Mood",
        items: [
          { title: "Soft Muse", href: "/collections/soft-muse" },
          { title: "Dark Siren", href: "/collections/dark-siren" },
        ],
      },
    ],
  },
  { title: "Bestsellers", href: "/collections/bestsellers" },
  { title: "New In", href: "/collections/new-in" },
  { title: "Occasions", href: "/pages/occasions", groups: [{ title: "Occasions", items: occasionLinks }] },
  { title: "Nail School", href: "/pages/nail-school", groups: [{ title: "Nail School", items: nailSchoolLinks }] },
  { title: "Reviews", href: "/pages/reviews" },
]

/** Mobile sticky bottom bar (sitemap 1.1). */
export const bottomBar: NavItem[] = [
  { title: "Home", href: "/" },
  { title: "Shop", href: "/collections/all" },
  { title: "Find My Set", href: "/pages/find-my-set" },
  { title: "Cart", href: "/cart" },
]

// Locked 4-column footer (sitemap 1.17). Column 4 is rendered from siteConfig.
export const footerColumns: { title: string; items: NavItem[] }[] = [
  {
    title: "Shop",
    items: [
      { title: "Shop All", href: "/collections/all" },
      { title: "Bestsellers", href: "/collections/bestsellers" },
      { title: "New In", href: "/collections/new-in" },
      { title: "Occasions", href: "/pages/occasions" },
      { title: "Build a Bundle", href: "/pages/build-your-bundle" },
    ],
  },
  {
    title: "Nail School",
    items: [
      { title: "Nail School", href: "/pages/nail-school" },
      { title: "How to Apply", href: "/pages/how-to-apply-press-on-nails" },
      { title: "Size & Fit Guide", href: "/pages/nail-size-guide" },
      { title: "Journal", href: "/blogs/news" },
    ],
  },
  {
    title: "Help",
    items: [
      { title: "FAQ", href: "/pages/faq" },
      { title: "Track Order", href: "/pages/track-order" },
      { title: "Shipping & Delivery", href: "/policies/shipping-policy" },
      { title: "Replacement & Refunds", href: "/policies/refund-policy" },
      { title: "Contact", href: "/pages/contact" },
    ],
  },
]

export const legalNav: NavItem[] = [
  { title: "Privacy Policy", href: "/policies/privacy-policy" },
  { title: "Terms of Service", href: "/policies/terms-of-service" },
]
