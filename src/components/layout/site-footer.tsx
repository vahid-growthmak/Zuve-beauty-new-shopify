import { ChevronDown } from "lucide-react"
import Link from "next/link"

import { CurrentYear } from "@/components/layout/current-year"
import { NewsletterForm } from "@/components/layout/newsletter-form"
import { GiantWord } from "@/components/motion/giant-word"
import { PaymentMarks } from "@/components/trust"
import { offers, policy } from "@/config/policies"
import { footerColumns, legalNav, siteConfig, whatsappLink } from "@/config/site"

const whatsappHref = whatsappLink("Hi Zuve! I'd like to join for new drops and offers.")

const linkClass = "transition-opacity hover:opacity-60 touch:flex touch:min-h-12 touch:items-center"

/**
 * Locked 4-column footer with the WhatsApp + email opt-in above it (sitemap
 * 1.17). Phones get the link columns as accordions; tablets two columns.
 */
export function SiteFooter() {
  return (
    <footer className="bg-black text-white">
      <div id="signup" className="px-gutter grid scroll-mt-24 gap-6 pt-14 md:grid-cols-12 md:gap-8 md:pt-[70px]">
        <div className="md:col-span-5">
          <p className="font-semibold uppercase">Stay in the know</p>
          <p className="mt-2 max-w-md text-white/90">
            Join for {offers.firstOrder}, plus new drops, restocks and festive order-by dates first.
          </p>
        </div>
        <div className="md:col-span-6 md:col-start-7">
          <NewsletterForm />
          {whatsappHref && (
            <a href={whatsappHref} target="_blank" rel="noopener" className="text-link">
              Or join on WhatsApp
            </a>
          )}
        </div>
      </div>

      {/* Phones: link columns as accordions. */}
      <div className="px-gutter mt-10 border-t border-white/15 sm:hidden">
        {footerColumns.map((column) => (
          <details key={column.title} className="group border-b border-white/15">
            <summary className="flex min-h-14 cursor-pointer list-none items-center justify-between font-semibold [&::-webkit-details-marker]:hidden">
              {column.title}
              <ChevronDown className="size-5 transition-transform group-open:rotate-180" aria-hidden />
            </summary>
            <ul className="pb-4 text-lg">
              {column.items.map((item) => (
                <li key={item.href}>
                  <Link href={item.href} className={linkClass}>
                    {item.title}
                  </Link>
                </li>
              ))}
            </ul>
          </details>
        ))}
      </div>

      <div className="px-gutter grid grid-cols-1 gap-10 pt-10 sm:mt-12 sm:grid-cols-2 sm:border-t sm:border-white/15 sm:pt-12 lg:grid-cols-4">
        {footerColumns.map((column) => (
          <nav key={column.title} aria-label={column.title} className="max-sm:hidden">
            <p className="font-semibold">{column.title}</p>
            <ul className="mt-4 space-y-3 text-lg max-lg:mt-2 max-lg:space-y-0">
              {column.items.map((item) => (
                <li key={item.href}>
                  <Link href={item.href} className={linkClass}>
                    {item.title}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
        ))}
        <div>
          <p className="font-semibold">Contact, social &amp; legal</p>
          <ul className="mt-4 space-y-3 text-lg max-lg:mt-2 max-lg:space-y-0">
            <li>
              <a href={`mailto:${siteConfig.email}`} className={linkClass}>
                {siteConfig.email}
              </a>
            </li>
            {whatsappHref && (
              <li>
                <a href={whatsappHref} target="_blank" rel="noopener" className={linkClass}>
                  WhatsApp
                </a>
              </li>
            )}
            <li>
              <a href={siteConfig.instagram.href} target="_blank" rel="noopener" className={linkClass}>
                Instagram {siteConfig.instagram.handle}
              </a>
            </li>
            {legalNav.map((item) => (
              <li key={item.href}>
                <Link href={item.href} className={linkClass}>
                  {item.title}
                </Link>
              </li>
            ))}
          </ul>
          <p className="mt-4 text-sm text-white/60">{siteConfig.hours}</p>
        </div>
      </div>

      {/* Trust facts repeated on every page. */}
      <div className="px-gutter mt-10 flex flex-col gap-5 border-t border-white/15 pt-8 lg:mt-12 lg:flex-row lg:items-center lg:justify-between">
        <PaymentMarks />
        <p className="text-sm text-white/80">
          Ships in {policy.processing} · Delivered across India in {policy.delivery} · Damaged? Free replacement within{" "}
          {policy.replacementWindow}
        </p>
      </div>

      <div className="px-gutter pt-12 pb-6 md:pt-20">
        <GiantWord text="ZUVE BEAUTY" estimate={7.1} />
      </div>

      <div className="px-gutter flex flex-col gap-2 pb-10 text-sm text-white/80 lg:flex-row lg:justify-between lg:pb-12">
        <span>
          © <CurrentYear /> {siteConfig.legalName}
        </span>
        <span>Registered office: {siteConfig.address.join(", ")}</span>
      </div>
    </footer>
  )
}
