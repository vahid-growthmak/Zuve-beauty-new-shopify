import { ArrowRight } from "lucide-react"
import Link from "next/link"

import { RulerIcon } from "@/components/brand/feature-icons"
import type { Product } from "@/config/products"
import { siteConfig, whatsappLink } from "@/config/site"
import { cn } from "@/lib/utils"

/**
 * Size & fit confidence (sitemap 14.8): what's in the set, how to check a
 * size, and photo help on WhatsApp (or email until WhatsApp is set up).
 * [CONFIRM] exact sizes per set from the Shopify metafield.
 */
export function SizeFit({ product, className }: { product: Product; className?: string }) {
  const message = `Hi Zuve! Can you help me pick a size for ${product.name}? I've attached a photo of my nails.`
  const whatsapp = whatsappLink(message)
  const help = whatsapp ?? `mailto:${siteConfig.email}?subject=${encodeURIComponent(`Sizing help: ${product.name}`)}`

  return (
    <div className={cn("rounded-lg bg-cloud p-5", className)}>
      <p className="flex items-center gap-2 font-semibold">
        <RulerIcon className="size-5" /> Size &amp; fit
      </p>
      <p className="mt-2">
        {product.nails} nails{product.sizes ? ` in ${product.sizes} sizes` : " in a range of sizes"}, designed for
        Indian nail sizes.
      </p>
      <ol className="mt-3 list-inside list-decimal space-y-1 text-sm">
        <li>Hold each nail against your natural nail before you apply it.</li>
        <li>Choose the one that covers your nail from side to side without touching the skin.</li>
        <li>Not sure? Send us a photo of your nails and we’ll help you choose.</li>
      </ol>
      <div className="mt-2 flex flex-wrap items-center gap-x-6 lg:mt-3 lg:gap-y-1">
        <a
          href={help}
          target={whatsapp ? "_blank" : undefined}
          rel={whatsapp ? "noopener" : undefined}
          className="text-link text-sm font-semibold"
        >
          {whatsapp ? "WhatsApp us a photo" : "Email us a photo"}
        </a>
        <Link href="/pages/nail-size-guide" className="group inline-flex items-center gap-2 text-sm touch:min-h-12">
          <span className="border-b border-black">Full size &amp; fit guide</span>
          <ArrowRight className="size-3.5 transition-transform group-hover:translate-x-0.5" aria-hidden />
        </Link>
      </div>
    </div>
  )
}
