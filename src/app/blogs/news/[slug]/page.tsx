import type { Metadata } from "next"
import { notFound } from "next/navigation"
import { Suspense } from "react"

import { ArticlePage } from "@/components/journal/article-page"
import { articles, getArticle } from "@/content/journal"

export function generateStaticParams() {
  return articles.map(({ slug }) => ({ slug }))
}

export async function generateMetadata({ params }: PageProps<"/blogs/news/[slug]">): Promise<Metadata> {
  const article = getArticle((await params).slug)
  if (!article) return {}
  return {
    title: article.title,
    description: article.description,
    alternates: { canonical: `/blogs/news/${article.slug}` },
    openGraph: { type: "article", publishedTime: article.date, images: [article.image] },
  }
}

export default function ArticleRoute({ params }: PageProps<"/blogs/news/[slug]">) {
  return (
    <Suspense>
      {params.then(({ slug }) => (
        <ArticleView slug={slug} />
      ))}
    </Suspense>
  )
}

function ArticleView({ slug }: { slug: string }) {
  const article = getArticle(slug)
  if (!article) notFound()
  return <ArticlePage article={article} />
}
