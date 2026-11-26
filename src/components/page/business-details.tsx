import { Reveal } from "@/components/motion/reveal"
import { SectionTitle } from "@/components/section-title"
import { siteConfig, whatsappLink } from "@/config/site"

/** Registered business details and contact, a trust signal (About, city pages). */
export function BusinessDetails({ top = "Who you’re", bottom = "buying from" }: { top?: string; bottom?: string }) {
  const whatsapp = whatsappLink()
  return (
    <section className="px-gutter py-16 md:py-20 lg:py-[100px]">
      <div className="grid gap-6 lg:grid-cols-12 lg:gap-10">
        <Reveal className="lg:col-span-5">
          <SectionTitle top={top} bottom={bottom} />
        </Reveal>
        <Reveal delay={0.1} className="lg:col-span-6 lg:col-start-7">
          <dl className="divide-y divide-cloud border-y border-cloud">
            {[
              { label: "Company", value: siteConfig.legalName },
              { label: "Registered office", value: siteConfig.address.join(", ") },
              { label: "Email", value: siteConfig.email, href: `mailto:${siteConfig.email}` },
              { label: "Phone", value: siteConfig.phone.display, href: siteConfig.phone.href },
              ...(whatsapp ? [{ label: "WhatsApp", value: "Message us", href: whatsapp }] : []),
              { label: "Hours", value: siteConfig.hours },
            ].map((row) => (
              <div key={row.label} className="grid grid-cols-1 gap-1 py-4 sm:grid-cols-[10rem_minmax(0,1fr)] sm:gap-4">
                <dt className="text-mist">{row.label}</dt>
                <dd>
                  {"href" in row && row.href ? (
                    <a href={row.href} className="underline underline-offset-4 touch:inline-flex touch:min-h-12 touch:items-center">
                      {row.value}
                    </a>
                  ) : (
                    row.value
                  )}
                </dd>
              </div>
            ))}
          </dl>
        </Reveal>
      </div>
    </section>
  )
}
