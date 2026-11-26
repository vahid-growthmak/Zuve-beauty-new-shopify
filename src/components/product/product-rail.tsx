import { ArrowRight } from "lucide-react"
import Link from "next/link"

import { Carousel } from "@/components/carousel"
import { Reveal } from "@/components/motion/reveal"
import { ProductCard } from "@/components/product/product-card"
import { SectionTitle } from "@/components/section-title"
import type { Product } from "@/config/products"
import { cn } from "@/lib/utils"

/** Full-width product carousel with the template's title-and-arrows row. */
export function ProductRail({
  top,
  bottom,
  products,
  link,
  className,
}: {
  top: string
  bottom: string
  products: Product[]
  link?: { label: string; href: string }
  className?: string
}) {
  return (
    <section className={cn("px-gutter overflow-hidden py-16 md:py-20 lg:py-[100px]", className)}>
      <Reveal>
        <Carousel
          label={`${top} ${bottom}`}
          title={<SectionTitle top={top} bottom={bottom} />}
          trackClassName="bleed-right mt-8 md:mt-10 lg:mt-14"
          footer={
            link && (
              <Link href={link.href} className="group text-link mt-6 gap-2 text-lg lg:mt-10">
                {link.label}
                <ArrowRight className="size-4 transition-transform group-hover:translate-x-1" aria-hidden />
              </Link>
            )
          }
        >
          {products.map((product) => (
            <ProductCard key={product.slug} product={product} />
          ))}
        </Carousel>
      </Reveal>
    </section>
  )
}
