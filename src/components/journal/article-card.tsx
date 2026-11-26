import Image from "next/image"
import Link from "next/link"

import type { Article } from "@/content/types"

export function formatDate(iso: string) {
  return new Date(`${iso}T00:00:00Z`).toLocaleDateString("en-IN", { day: "numeric", month: "long", year: "numeric", timeZone: "UTC" })
}

/** Journal card in the home page's blog style. */
export function ArticleCard({ article, sizes = "(min-width: 1024px) 30vw, (min-width: 768px) 45vw, 100vw" }: { article: Article; sizes?: string }) {
  return (
    <article className="group">
      <div className="relative aspect-[642/433] overflow-hidden rounded-lg">
        <Image src={article.image} alt="" fill sizes={sizes} className="object-cover transition-transform duration-700 ease-out group-hover:scale-105" />
      </div>
      <p className="mt-5 text-sm text-mist">
        {article.category} · {formatDate(article.date)} · {article.readMinutes} min read
      </p>
      <h3 className="text-h2 mt-2 font-semibold">
        <Link href={`/blogs/news/${article.slug}`} className="hover:underline">
          {article.title}
        </Link>
      </h3>
      <p className="mt-3 max-w-[34rem]">{article.description}</p>
      <Link href={`/blogs/news/${article.slug}`} className="text-link mt-2 lg:mt-5">
        Read More<span className="sr-only">: {article.title}</span>
      </Link>
    </article>
  )
}
