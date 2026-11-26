import { Reveal } from "@/components/motion/reveal"
import { SplitRail } from "@/components/product/split-rail"
import { SectionTitle } from "@/components/section-title"
import { moods, productsByMood } from "@/config/products"
import { moodsIntro } from "@/content/home"

/** Soft Muse vs Dark Siren (sitemap 1.6): the brand layer, one row per mood. */
export function Explore() {
  return (
    <section className="pt-14 md:pt-20 lg:pt-[110px]">
      <Reveal>
        <SectionTitle top={moodsIntro.top} bottom={moodsIntro.bottom} align="center" className="px-gutter" />
      </Reveal>
      <div className="mt-10 md:mt-12 lg:mt-[70px]">
        {(["soft-muse", "dark-siren"] as const).map((mood, i) => (
          <SplitRail
            key={mood}
            image={moods[mood].image}
            imageSide={i === 0 ? "left" : "right"}
            first={moods[mood].first}
            second={moods[mood].second}
            products={productsByMood(mood)}
            description={moods[mood].description}
            link={{ label: `Shop ${moods[mood].name}`, href: moods[mood].href }}
          />
        ))}
      </div>
    </section>
  )
}
