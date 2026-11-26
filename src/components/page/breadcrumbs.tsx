import Link from "next/link"

import { JsonLd } from "@/components/page/json-ld"
import { siteConfig } from "@/config/site"
import type { Link as LinkItem } from "@/content/types"
import { cn } from "@/lib/utils"

/** Breadcrumb trail with BreadcrumbList structured data. The last item is the current page. */
export function Breadcrumbs({ items, className }: { items: LinkItem[]; className?: string }) {
  const trail = [{ label: "Home", href: "/" }, ...items]

  return (
    <nav aria-label="Breadcrumb" className={className}>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "BreadcrumbList",
          itemListElement: trail.map((item, i) => ({
            "@type": "ListItem",
            position: i + 1,
            name: item.label,
            item: new URL(item.href, siteConfig.url).toString(),
          })),
        }}
      />
      <ol className="flex flex-wrap items-center gap-x-2 text-sm text-mist">
        {trail.map((item, i) => {
          const last = i === trail.length - 1
          return (
            <li key={item.href} className="flex items-center gap-2">
              {i > 0 && <span aria-hidden>/</span>}
              {last ? (
                <span aria-current="page" className="text-current">
                  {item.label}
                </span>
              ) : (
                <Link href={item.href} className={cn("hover:text-black touch:inline-flex touch:min-h-12 touch:min-w-12 touch:items-center")}>
                  {item.label}
                </Link>
              )}
            </li>
          )
        })}
      </ol>
    </nav>
  )
}
