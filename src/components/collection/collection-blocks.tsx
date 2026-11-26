import { PhotoBand } from "@/components/page/photo-band"
import {
  BundlePrompt,
  CutoffBanner,
  FindMySetPrompt,
  GroupPrompt,
  NoteBlock,
  SeoBlock,
  SignupPrompt,
  TipsBlock,
} from "@/components/page/prompts"
import { ProductRail } from "@/components/product/product-rail"
import { getProduct, type Product } from "@/config/products"
import type { CollectionBlock } from "@/content/types"

/** Renders a collection page's CSV-specific sections in order. */
export function CollectionBlocks({ blocks }: { blocks: CollectionBlock[] }) {
  return blocks.map((block, i) => {
    switch (block.type) {
      case "note":
        return <NoteBlock key={i} {...block} />
      case "band":
        return <PhotoBand key={i} {...block} />
      case "tips":
        return <TipsBlock key={i} {...block} />
      case "cutoff":
        return <CutoffBanner key={i} {...block} />
      case "group":
        return <GroupPrompt key={i} {...block} />
      case "signup":
        return <SignupPrompt key={i} {...block} />
      case "rail": {
        const items = block.slugs.map(getProduct).filter((p): p is Product => Boolean(p))
        return items.length ? <ProductRail key={i} top={block.top} bottom={block.bottom} products={items} /> : null
      }
      case "findMySet":
        return <FindMySetPrompt key={i} />
      case "bundle":
        return <BundlePrompt key={i} />
      case "seo":
        return <SeoBlock key={i} {...block} />
    }
  })
}
