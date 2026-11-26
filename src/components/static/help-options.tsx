import { Clock, Mail, MessageCircle, Phone } from "lucide-react"

import { Reveal } from "@/components/motion/reveal"
import { SectionTitle } from "@/components/section-title"
import { siteConfig, whatsappLink } from "@/config/site"
import { cn } from "@/lib/utils"

/**
 * Contact routes: WhatsApp (only once a number is set), email, phone and hours.
 * Used by FAQ "Still need help" (28.3) and Contact options (29.2).
 */
export function HelpOptions({
  top = "Still need",
  bottom = "a hand?",
  intro,
  as = "h2",
  className,
}: {
  top?: string
  bottom?: string
  intro?: string
  as?: "h2" | "h3"
  className?: string
}) {
  const whatsapp = whatsappLink("Hi Zuve, I have a question about")
  const options = [
    ...(whatsapp
      ? [{ icon: MessageCircle, title: "WhatsApp", value: "Message us", detail: "Quickest for order questions", href: whatsapp }]
      : []),
    { icon: Mail, title: "Email", value: siteConfig.email, detail: "Include your order number if you have one", href: `mailto:${siteConfig.email}` },
    { icon: Phone, title: "Phone", value: siteConfig.phone.display, detail: siteConfig.hours, href: siteConfig.phone.href },
    { icon: Clock, title: "Hours", value: siteConfig.hours, detail: "We reply to every message", href: undefined },
  ]

  return (
    <section className={cn("px-gutter py-16 md:py-20 lg:py-[100px]", className)}>
      <div className="grid gap-8 lg:grid-cols-12 lg:gap-10">
        <Reveal className="lg:col-span-5">
          <SectionTitle as={as} top={top} bottom={bottom} />
          {intro && <p className="mt-5 max-w-[30rem]">{intro}</p>}
        </Reveal>
        <ul className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:col-span-7 lg:gap-4">
          {options.map(({ icon: Icon, title, value, detail, href }, i) => {
            const body = (
              <>
                <span className="grid size-12 place-items-center rounded-full bg-white">
                  <Icon className="size-5" strokeWidth={1.5} aria-hidden />
                </span>
                <span className="mt-6 block text-sm text-mist">{title}</span>
                <span className="mt-1 block text-lg font-medium break-words">{value}</span>
                <span className="mt-2 block text-sm">{detail}</span>
              </>
            )
            return (
              <li key={title}>
                <Reveal delay={i * 0.05} className="h-full">
                  {href ? (
                    <a href={href} className="block h-full rounded-lg bg-cloud p-6 transition-colors hover:bg-cloud/70">
                      {body}
                    </a>
                  ) : (
                    <div className="h-full rounded-lg bg-cloud p-6">{body}</div>
                  )}
                </Reveal>
              </li>
            )
          })}
        </ul>
      </div>
    </section>
  )
}
