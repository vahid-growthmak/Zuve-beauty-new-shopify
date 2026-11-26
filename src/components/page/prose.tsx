import { Reveal } from "@/components/motion/reveal"
import type { Section } from "@/content/types"
import { cn } from "@/lib/utils"

/** Long-form copy: section headings in the template's uppercase sans, readable line length. */
export function Prose({ sections, className }: { sections: Section[]; className?: string }) {
  return (
    <div className={cn("max-w-[44rem] space-y-12 lg:space-y-14", className)}>
      {sections.map((section) => (
        <Reveal key={section.heading} y={30}>
          <h2 className="text-h2 font-semibold">{section.heading}</h2>
          <div className="mt-4 space-y-4 text-lg leading-relaxed">
            {section.paragraphs.map((p) => (
              <p key={p}>{p}</p>
            ))}
          </div>
          {section.list && (
            <ul className="mt-5 space-y-2 text-lg leading-relaxed">
              {section.list.map((item) => (
                <li key={item} className="flex gap-3">
                  <span aria-hidden className="mt-3 size-1.5 shrink-0 rounded-full bg-black" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          )}
        </Reveal>
      ))}
    </div>
  )
}
