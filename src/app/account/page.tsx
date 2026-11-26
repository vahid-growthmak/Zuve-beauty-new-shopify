import { History, Mail, PackageSearch } from "lucide-react"
import Link from "next/link"

import { PageHero } from "@/components/page/page-hero"
import { ProductRail } from "@/components/product/product-rail"
import { pageMetadata } from "@/config/pages"
import { bestsellers } from "@/config/products"
import { siteConfig } from "@/config/site"

export const metadata = pageMetadata("/account")

/**
 * Account (sitemap page 37: orders & reorder). Customer accounts arrive with
 * the Shopify store; until then this routes to tracking and support.
 * [CONFIRM] Swap for Shopify customer accounts at launch.
 */
export default function AccountPage() {
  const options = [
    { icon: PackageSearch, title: "Track an order", text: "Use the tracking number from your shipping email.", href: "/pages/track-order" },
    { icon: History, title: "Reorder a set", text: "Find a set you’ve worn before and add it to your bag again.", href: "/collections/all" },
    { icon: Mail, title: "Order help", text: `Email ${siteConfig.email} with your order number.`, href: `mailto:${siteConfig.email}` },
  ]

  return (
    <>
      <PageHero
        crumbs={[{ label: "Account", href: "/account" }]}
        top="Account"
        bottom="orders & reorders"
        intro="Customer accounts are coming with our new store. In the meantime, everything you need for an order is here."
      />
      <section className="px-gutter py-12 md:py-16">
        <ul className="grid grid-cols-1 gap-3 md:grid-cols-3 md:gap-4">
          {options.map(({ icon: Icon, title, text, href }) => (
            <li key={title}>
              <Link href={href} className="block h-full rounded-lg bg-cloud p-6 transition-colors hover:bg-cloud/70">
                <Icon className="size-6" strokeWidth={1.5} aria-hidden />
                <h2 className="mt-5 text-lg font-semibold">{title}</h2>
                <p className="mt-2">{text}</p>
              </Link>
            </li>
          ))}
        </ul>
      </section>
      <ProductRail top="Bestsellers" bottom="wear again" products={bestsellers()} link={{ label: "Shop all sets", href: "/collections/all" }} className="bg-cloud-soft" />
    </>
  )
}
