import { Reveal } from "@/components/motion/reveal"
import { SectionTitle } from "@/components/section-title"

/** Numbered visual steps in the template's feature-card style. */
export function Steps({
  steps,
  top = "Step",
  bottom = "by step",
}: {
  steps: { title: string; text: string }[]
  top?: string
  bottom?: string
}) {
  if (!steps.length) return null
  return (
    <section className="px-gutter py-16 md:py-20 lg:py-[100px]">
      <Reveal>
        <SectionTitle top={top} bottom={bottom} />
      </Reveal>
      <ol className="mt-8 grid gap-4 sm:grid-cols-2 md:mt-12 lg:grid-cols-4">
        {steps.map((step, i) => (
          <li key={step.title}>
            <Reveal delay={i * 0.05} y={30} className="h-full">
              <div className="flex h-full flex-col rounded-lg bg-cloud p-6">
                <span className="text-serif-xl">{String(i + 1).padStart(2, "0")}</span>
                <h3 className="mt-5 text-lg font-semibold uppercase">{step.title}</h3>
                <p className="mt-2">{step.text}</p>
              </div>
            </Reveal>
          </li>
        ))}
      </ol>
    </section>
  )
}
