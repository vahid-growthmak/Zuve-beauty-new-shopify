import { Reveal } from "@/components/motion/reveal"
import { SectionTitle } from "@/components/section-title"
import { siteConfig } from "@/config/site"

// Judge.me reviews plug in here. Until a set has real reviews, say so plainly:
// the sitemap strategy rules out placeholder ratings or quotes.
export function ProductReviews({ name }: { name: string }) {
  return (
    <section id="reviews" className="scroll-mt-6 bg-cloud-soft px-gutter py-16 text-center md:py-20 lg:py-[100px]">
      <Reveal>
        <SectionTitle top="Reviews" bottom="be the first" align="center" />
        <p className="mx-auto mt-6 max-w-[34rem]">
          {name} doesn’t have any reviews yet. We’ll ask for yours once your order has been delivered.
        </p>
        <a
          href={siteConfig.instagram.href}
          target="_blank"
          rel="noopener"
          className="text-link mt-2 text-lg lg:mt-6"
        >
          See sets on real hands at {siteConfig.instagram.handle}
        </a>
      </Reveal>
    </section>
  )
}
