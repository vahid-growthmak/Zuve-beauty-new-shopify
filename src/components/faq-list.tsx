import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion"
import { cn } from "@/lib/utils"

/** FAQ accordion in the template's large-type list style. */
export function FaqList({ items, className }: { items: { q: string; a: string }[]; className?: string }) {
  return (
    <Accordion type="single" collapsible className={cn("border-t border-black/15", className)}>
      {items.map((item) => (
        <AccordionItem key={item.q} value={item.q} className="border-b border-black/15">
          <AccordionTrigger className="py-5 text-left text-lg font-normal hover:no-underline md:text-xl">
            {item.q}
          </AccordionTrigger>
          <AccordionContent className="max-w-[46rem] pb-6 text-base leading-relaxed">{item.a}</AccordionContent>
        </AccordionItem>
      ))}
    </Accordion>
  )
}
