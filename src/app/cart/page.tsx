import { CartView } from "@/components/cart/cart-view"
import { SiteHeader } from "@/components/layout/site-header"
import { pageMetadata } from "@/config/pages"

export const metadata = pageMetadata("/cart")

/** Cart (sitemap page 36). */
export default function CartPage() {
  return (
    <>
      <SiteHeader />
      <section className="px-gutter pt-8 pb-16 md:pt-12 md:pb-20 lg:pt-16 lg:pb-[100px]">
        <h1 className="mb-8 md:mb-10">
          <span className="text-h1 block max-md:text-[2.125rem] md:max-lg:text-5xl">Your bag</span>
          <span className="text-serif-lg block">almost yours</span>
        </h1>
        <CartView />
      </section>
    </>
  )
}
