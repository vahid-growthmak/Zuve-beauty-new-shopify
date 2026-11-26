import { moods, type Product } from "@/config/products"
import { siteConfig } from "@/config/site"

/** Product and BreadcrumbList structured data (sitemap strategy, Decision 4). */
export function ProductJsonLd({ product }: { product: Product }) {
  const url = new URL(`/products/${product.slug}`, siteConfig.url).toString()
  const mood = moods[product.mood]
  const data = [
    {
      "@context": "https://schema.org",
      "@type": "Product",
      name: product.name,
      description: product.blurb,
      image: product.gallery.map((src) => new URL(src, siteConfig.url).toString()),
      brand: { "@type": "Brand", name: siteConfig.name },
      offers: {
        "@type": "Offer",
        url,
        priceCurrency: "INR",
        price: product.price,
        availability: "https://schema.org/InStock",
      },
    },
    {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Home", item: siteConfig.url },
        { "@type": "ListItem", position: 2, name: mood.name, item: new URL(mood.href, siteConfig.url).toString() },
        { "@type": "ListItem", position: 3, name: product.name, item: url },
      ],
    },
  ]

  return (
    <script
      type="application/ld+json"
      // JSON.stringify output is safe here: all values come from our own config.
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data).replace(/</g, "\\u003c") }}
    />
  )
}
