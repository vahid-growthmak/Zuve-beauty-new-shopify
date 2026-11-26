import Link from "next/link"

import { SiteHeader } from "@/components/layout/site-header"

export default function NotFound() {
  return (
    <>
      <SiteHeader />
      <section className="px-gutter pt-14 pb-20 md:pt-20 md:pb-24 lg:pt-[120px] lg:pb-[160px]">
        <p className="text-sm text-mist">404</p>
        <h1 className="mt-3">
          <span className="text-h1 block max-md:text-[2.125rem] md:max-lg:text-5xl">Page not found</span>
          <span className="text-serif-xl block max-md:text-[2.5rem] md:max-lg:text-[3.5rem]">try another mood</span>
        </h1>
        <p className="mt-5 max-w-prose text-mist">It may have moved, or the link may be out of date.</p>
        <Link
          href="/collections/bestsellers"
          className="mt-8 inline-flex h-[52px] items-center justify-center rounded-xl bg-black px-7 font-medium text-white transition-opacity hover:opacity-80 max-[479px]:w-full"
        >
          Shop bestsellers
        </Link>
      </section>
    </>
  )
}
