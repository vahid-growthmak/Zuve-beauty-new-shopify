import Image from "next/image"

import { SiteHeader } from "@/components/layout/site-header"
import { Reveal } from "@/components/motion/reveal"
import { Breadcrumbs } from "@/components/page/breadcrumbs"
import type { Link } from "@/content/types"
import { cn } from "@/lib/utils"

/**
 * Inner-page header in the template's split "service" style: two-part H1 and
 * intro on a soft panel, photo beside it. Renders the site header too.
 * `compactOnMobile` hides the photo on phones so a product grid follows sooner.
 */
export function PageHero({
  crumbs,
  top,
  bottom,
  intro,
  image,
  compactOnMobile = false,
  children,
}: {
  crumbs: Link[]
  top: string
  bottom: string
  intro?: string
  image?: string
  compactOnMobile?: boolean
  children?: React.ReactNode
}) {
  return (
    <>
      <SiteHeader />
      <section className={cn("grid grid-cols-1 bg-cloud-soft", image && "lg:grid-cols-12")}>
        <div className={cn("px-gutter flex flex-col justify-center py-10 md:py-14 lg:py-[70px]", image && "lg:col-span-7")}>
          <Breadcrumbs items={crumbs} />
          <Reveal y={30} className="mt-4 lg:mt-8">
            <h1>
              <span className="text-h1 block max-md:text-[2.125rem] md:max-lg:text-5xl">{top}</span>
              <span className="text-serif-xl block max-md:text-[2.5rem] md:max-lg:text-[3.5rem]">{bottom}</span>
            </h1>
            {intro && <p className="text-lead mt-5 max-w-[38rem]">{intro}</p>}
            {children}
          </Reveal>
        </div>
        {image && (
          <div
            className={cn(
              "relative aspect-[16/9] md:aspect-[16/8] lg:col-span-5 lg:aspect-auto lg:min-h-[30rem]",
              compactOnMobile && "max-md:hidden",
            )}
          >
            <Image src={image} alt="" fill priority sizes="(min-width: 1024px) 42vw, 100vw" className="object-cover" />
          </div>
        )}
      </section>
    </>
  )
}
