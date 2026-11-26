import { ArrowRight } from "lucide-react"
import Image from "next/image"
import Link from "next/link"

import { Reveal } from "@/components/motion/reveal"
import { PageHero } from "@/components/page/page-hero"
import { ProductRail } from "@/components/product/product-rail"
import { bestsellers, products, type Colour } from "@/config/products"

const colours: { colour: Colour; label: string; swatch: string }[] = [
  { colour: "red", label: "Red", swatch: "#9b1c22" },
  { colour: "nude", label: "Nude", swatch: "#d9b9a3" },
  { colour: "brown", label: "Brown & Mocha", swatch: "#6b4a3a" },
  { colour: "burgundy", label: "Burgundy & Wine", swatch: "#5a1a2b" },
  { colour: "white", label: "White & Pearl", swatch: "#f1ede8" },
  { colour: "black", label: "Black", swatch: "#111111" },
  { colour: "pink", label: "Pink & Mauve", swatch: "#d79aa8" },
  { colour: "blue", label: "Blue & Lilac", swatch: "#a9b4d6" },
]

/** Shop by Colour hub (sitemap page 46): intro, colour tiles, bestsellers rail. */
export function ColourHub() {
  return (
    <>
      <PageHero
        crumbs={[{ label: "Shop by colour", href: "/collections/shop-by-colour" }]}
        top="Shop by"
        bottom="colour"
        intro="Press-on nails by colour: from everyday nudes and pearly whites to crimson reds and wine-dark burgundies. Pick a shade family to see every set in it."
        image="/images/photos/flatlay.jpg"
        compactOnMobile
      />
      <section className="px-gutter py-12 md:py-16 lg:py-[100px]">
        <ul className="grid grid-cols-2 gap-3 md:grid-cols-4 lg:gap-4">
          {colours.map(({ colour, label, swatch }, i) => {
            const inColour = products.filter((p) => p.colour === colour)
            const image = inColour[0]?.image
            return (
              <li key={colour}>
                <Reveal delay={(i % 4) * 0.05} y={30}>
                  <Link href={`/collections/colour-${colour}`} className="group block overflow-hidden rounded-lg bg-cloud">
                    <div className="relative aspect-square" style={{ backgroundColor: swatch }}>
                      {image && (
                        <Image
                          src={image}
                          alt=""
                          fill
                          sizes="(min-width: 768px) 25vw, 50vw"
                          className="object-cover transition-transform duration-700 group-hover:scale-105"
                        />
                      )}
                    </div>
                    <div className="flex items-center justify-between gap-2 p-3 md:p-4">
                      <span className="flex min-w-0 items-center gap-2">
                        <span aria-hidden className="size-3 shrink-0 rounded-full border border-black/10" style={{ backgroundColor: swatch }} />
                        <span className="truncate">{label}</span>
                      </span>
                      <span className="flex shrink-0 items-center gap-1 text-sm text-mist">
                        {inColour.length ? `${inColour.length}` : "Soon"}
                        <ArrowRight className="size-3.5" aria-hidden />
                      </span>
                    </div>
                  </Link>
                </Reveal>
              </li>
            )
          })}
        </ul>
      </section>
      <ProductRail top="Bestsellers" bottom="start here" products={bestsellers()} link={{ label: "Shop all bestsellers", href: "/collections/bestsellers" }} className="pt-0 md:pt-0 lg:pt-0" />
    </>
  )
}
