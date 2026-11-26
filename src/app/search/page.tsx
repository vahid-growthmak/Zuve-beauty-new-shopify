import { Suspense } from "react"

import { SiteHeader } from "@/components/layout/site-header"
import { SearchResults } from "@/components/search/search-results"
import { pageMetadata } from "@/config/pages"

export const metadata = pageMetadata("/search")

/** Search (sitemap page 35), noindex. */
export default function SearchPage() {
  return (
    <>
      <SiteHeader />
      <section className="px-gutter pt-8 pb-16 md:pt-12 md:pb-20 lg:pt-16 lg:pb-[100px]">
        <h1 className="mb-8">
          <span className="text-h1 block max-md:text-[2.125rem] md:max-lg:text-5xl">Search</span>
          <span className="text-serif-lg block">find your set</span>
        </h1>
        <Suspense>
          <SearchResults />
        </Suspense>
      </section>
    </>
  )
}
