import Image from "next/image"
import Link from "next/link"

import { Carousel } from "@/components/carousel"
import { Reveal } from "@/components/motion/reveal"
import { ProductCard } from "@/components/product/product-card"
import { SectionTitle } from "@/components/section-title"
import type { Product } from "@/config/products"
import { cn } from "@/lib/utils"

/**
 * Half-width photo beside a product carousel (the template's "PURE Brilliance"
 * and "VARNAYA Blends" rows). `imageSide` alternates the layout.
 */
export function SplitRail({
  image,
  imageSide,
  first,
  second,
  products,
  description,
  link,
}: {
  image: string
  imageSide: "left" | "right"
  first: string
  second: string
  products: Product[]
  description: string
  link: { label: string; href: string }
}) {
  return (
    <div className="grid grid-cols-1 lg:grid-cols-2">
      {/* Square on phones, landscape on tablets so a stacked photo never fills more than a screen. */}
      <div
        className={cn(
          "relative aspect-square sm:aspect-[4/3] md:aspect-[16/10] lg:aspect-auto lg:min-h-[57.5rem]",
          imageSide === "right" && "lg:order-2",
        )}
      >
        <Image src={image} alt="" fill sizes="(min-width: 1024px) 50vw, 100vw" className="object-cover" />
      </div>

      <div
        className={cn(
          "flex flex-col justify-center py-14 md:py-16 lg:py-[100px]",
          imageSide === "left" ? "px-gutter lg:pr-0 lg:pl-[60px]" : "px-gutter lg:pr-[60px] lg:pl-0",
        )}
      >
        <Reveal y={40}>
          <Carousel
            label={`${first} ${second} sets`}
            title={
              <SectionTitle
                as="h3"
                size="md"
                top={first}
                bottom={second}
                className={cn(imageSide === "right" && "lg:pl-[var(--gutter)]")}
              />
            }
            className={cn(imageSide === "left" && "lg:pr-[var(--gutter)]")}
            trackClassName={cn(
              "mt-8 lg:mt-11",
              imageSide === "left" ? "bleed-right" : "max-lg:bleed-right lg:scroll-pl-[var(--gutter)] lg:pl-[var(--gutter)]",
            )}
          >
            {products.map((product) => (
              <ProductCard key={product.slug} product={product} />
            ))}
          </Carousel>
        </Reveal>
        <Reveal delay={0.1} y={30} className={cn("mt-8 md:mt-10 lg:mt-[70px]", imageSide === "right" && "lg:pl-[var(--gutter)]")}>
          <p className="max-w-[18.5rem] md:max-w-md lg:max-w-[18.5rem]">{description}</p>
          <Link href={link.href} className="text-link mt-2 text-lg lg:mt-5">
            {link.label}
          </Link>
        </Reveal>
      </div>
    </div>
  )
}
