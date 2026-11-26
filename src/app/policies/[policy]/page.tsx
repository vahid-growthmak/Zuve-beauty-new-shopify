import type { Metadata } from "next"
import { notFound } from "next/navigation"
import { Suspense } from "react"

import { PolicyPage } from "@/components/page/policy-page"
import { getPolicy, policyDocs } from "@/content/policies-content"

export function generateStaticParams() {
  return policyDocs.map(({ handle }) => ({ policy: handle }))
}

export async function generateMetadata({ params }: PageProps<"/policies/[policy]">): Promise<Metadata> {
  const doc = getPolicy((await params).policy)
  if (!doc) return {}
  return { title: doc.title, description: doc.description, alternates: { canonical: `/policies/${doc.handle}` } }
}

export default function PolicyRoute({ params }: PageProps<"/policies/[policy]">) {
  return (
    <Suspense>
      {params.then(({ policy }) => (
        <PolicyView handle={policy} />
      ))}
    </Suspense>
  )
}

function PolicyView({ handle }: { handle: string }) {
  const doc = getPolicy(handle)
  if (!doc) notFound()
  return <PolicyPage doc={doc} />
}
