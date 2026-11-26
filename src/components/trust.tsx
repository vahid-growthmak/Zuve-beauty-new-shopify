import { Banknote, Package, RefreshCw, ShieldCheck } from "lucide-react"
import Link from "next/link"

import { formatPrice, policy } from "@/config/policies"
import { cn } from "@/lib/utils"

// One shared set of trust facts, worded from the policies (sitemap 1.3 / 14.5:
// "copy must match policy exactly"). Used by the home trust bar and the PDP strip.
export const trustItems = [
  {
    icon: Package,
    title: `Ships in ${policy.processing}`,
    detail: `Delivered across India in ${policy.delivery}`,
    href: "/policies/shipping-policy",
  },
  {
    icon: Banknote,
    title: "Cash on delivery",
    detail: `Available for a ${formatPrice(policy.codFee)} handling fee`,
    href: "/policies/shipping-policy",
  },
  {
    icon: RefreshCw,
    title: "Damaged? Free replacement",
    detail: `Tell us within ${policy.replacementWindow} of delivery with ${policy.replacementProof}`,
    href: "/policies/refund-policy",
  },
  {
    icon: ShieldCheck,
    title: "Secure payments",
    detail: `UPI, cards, net banking and wallets via ${policy.paymentGateway}`,
  },
]

/** Four facts in a row under the home hero. */
export function TrustBar() {
  return (
    <section aria-label="Shopping with Zuve" className="px-gutter border-b border-cloud">
      {/* One column on small phones, two up to desktop, four on desktop. */}
      <ul className="grid grid-cols-1 divide-y divide-cloud min-[480px]:grid-cols-2 min-[480px]:gap-x-6 min-[480px]:divide-y-0 lg:grid-cols-4 lg:gap-x-0 lg:divide-x">
        {trustItems.map(({ icon: Icon, title, detail, href }) => {
          const body = (
            <>
              <Icon className="size-6 shrink-0" strokeWidth={1.5} aria-hidden />
              <span>
                <span className="block font-semibold">{title}</span>
                <span className="mt-0.5 block text-sm text-mist">{detail}</span>
              </span>
            </>
          )
          return (
            <li key={title} className="py-4 lg:px-6 lg:py-5 lg:first:pl-0 lg:last:pr-0">
              {href ? (
                <Link href={href} className="flex min-h-12 items-start gap-3 pr-2 transition-opacity hover:opacity-70">
                  {body}
                </Link>
              ) : (
                <div className="flex items-start gap-3 pr-2">{body}</div>
              )}
            </li>
          )
        })}
      </ul>
    </section>
  )
}

/** The same facts as a stacked list beside Add to Cart. */
export function TrustStrip({ className }: { className?: string }) {
  return (
    <ul className={cn("divide-y divide-cloud border-y border-cloud", className)}>
      {trustItems.map(({ icon: Icon, title, detail, href }) => {
        const body = (
          <>
            <Icon className="mt-0.5 size-5 shrink-0" strokeWidth={1.5} aria-hidden />
            <span>
              <span className="block font-semibold">{title}</span>
              <span className="block text-sm text-mist">{detail}</span>
            </span>
          </>
        )
        // The whole row is the tap target, not just the title.
        return (
          <li key={title}>
            {href ? (
              <Link href={href} className="flex min-h-12 items-start gap-3 py-3.5 hover:[&_.font-semibold]:underline">
                {body}
              </Link>
            ) : (
              <div className="flex items-start gap-3 py-3.5">{body}</div>
            )}
          </li>
        )
      })}
    </ul>
  )
}

/** Payment methods accepted (Report 1, Z-06): UPI, RuPay, Visa, Mastercard and COD only. */
export function PaymentMarks({ className }: { className?: string }) {
  return (
    <ul aria-label="Payment methods" className={cn("flex flex-wrap gap-2", className)}>
      {policy.payments.map((method) => (
        <li key={method} className="rounded-md border border-current/30 px-3 py-1 text-sm font-semibold tracking-wide uppercase">
          {method}
        </li>
      ))}
    </ul>
  )
}
