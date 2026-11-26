import { FaqList } from "@/components/faq-list"
import { Reveal } from "@/components/motion/reveal"
import { JsonLd } from "@/components/page/json-ld"
import { PageHero } from "@/components/page/page-hero"
import { HelpOptions } from "@/components/static/help-options"
import { allFaqs, faqCategories } from "@/content/faq"

const slug = (title: string) => title.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/(^-|-$)/g, "")

/** FAQ (sitemap page 28): categories with jump links, FAQPage schema, still need help. */
export function FaqPage() {
  return (
    <>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "FAQPage",
          mainEntity: allFaqs.map((faq) => ({ "@type": "Question", name: faq.q, acceptedAnswer: { "@type": "Answer", text: faq.a } })),
        }}
      />
      <PageHero
        crumbs={[{ label: "FAQ", href: "/pages/faq" }]}
        top="FAQ"
        bottom="questions, answered"
        intro="Fit, wear, application, delivery, cash on delivery and replacements, all in one place."
      >
        <nav aria-label="FAQ categories" className="mt-8 flex flex-wrap gap-2">
          {faqCategories.map((category) => (
            <a
              key={category.title}
              href={`#${slug(category.title)}`}
              className="inline-flex min-h-11 items-center rounded-full border border-black bg-white px-5 text-sm transition-colors hover:bg-black hover:text-white touch:min-h-12"
            >
              {category.title}
            </a>
          ))}
        </nav>
      </PageHero>

      <div className="px-gutter py-16 md:py-20 lg:py-[100px]">
        <div className="space-y-14 md:space-y-20">
          {faqCategories.map((category) => (
            <section key={category.title} id={slug(category.title)} className="grid scroll-mt-28 gap-6 lg:grid-cols-12 lg:gap-10">
              <Reveal className="lg:col-span-4">
                <h2 className="text-h2 font-semibold">{category.title}</h2>
              </Reveal>
              <Reveal delay={0.05} className="lg:col-span-8">
                <FaqList items={category.items} />
              </Reveal>
            </section>
          ))}
        </div>
      </div>

      <HelpOptions className="bg-cloud-soft" intro="Can’t find your answer? Message us and a real person will get back to you." />
    </>
  )
}
