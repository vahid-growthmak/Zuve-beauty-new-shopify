import Image from "next/image"
import Link from "next/link"

import { ArrowCircle } from "@/components/arrow-button"
import { Reveal } from "@/components/motion/reveal"
import { cn } from "@/lib/utils"

export type Tile = { title: string; text?: string; href: string; image: string; cta?: string }

/** Photo cards that route to another page, in the home page's blog-card style. */
export function LinkTiles({ tiles, columns = 3, className }: { tiles: Tile[]; columns?: 2 | 3 | 4; className?: string }) {
  return (
    <ul
      className={cn(
        "grid grid-cols-1 gap-10 sm:grid-cols-2 sm:gap-6 lg:gap-8",
        columns === 3 && "lg:grid-cols-3",
        columns === 4 && "lg:grid-cols-4",
        className,
      )}
    >
      {tiles.map((tile, i) => (
        <li key={tile.href}>
          <Reveal delay={(i % columns) * 0.06}>
            <Link href={tile.href} className="group block">
              <div className="relative aspect-[4/3] overflow-hidden rounded-lg lg:aspect-[642/500]">
                <Image
                  src={tile.image}
                  alt=""
                  fill
                  sizes={`(min-width: 1024px) ${Math.round(100 / columns)}vw, (min-width: 640px) 50vw, 100vw`}
                  className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                />
              </div>
              <div className="mt-5 flex items-start justify-between gap-4">
                <div>
                  <h3 className="text-h2 font-semibold">{tile.title}</h3>
                  {tile.text && <p className="mt-2 max-w-[34rem]">{tile.text}</p>}
                  {tile.cta && <span className="mt-2 inline-flex min-h-12 items-center underline underline-offset-4">{tile.cta}</span>}
                </div>
                <ArrowCircle className="mt-1 shrink-0 max-sm:hidden" />
              </div>
            </Link>
          </Reveal>
        </li>
      ))}
    </ul>
  )
}
