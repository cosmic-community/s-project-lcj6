// app/[type]/[slug]/page.tsx
import { notFound } from 'next/navigation'
import Link from 'next/link'
import {
  getObject,
  getObjectType,
  getMetafieldValue,
  getImageUrl,
} from '@/lib/cosmic'
import type { CosmicObject } from '@/types'

export const revalidate = 60

function resolveHeroImage(object: CosmicObject): string | null {
  if (object.thumbnail) {
    return `https://imgix.cosmicjs.com/${object.thumbnail}`
  }
  const metadata = object.metadata
  if (metadata && typeof metadata === 'object') {
    for (const value of Object.values(metadata)) {
      const url = getImageUrl(value)
      if (url) return url
    }
  }
  return null
}

function renderMetadataEntries(metadata: Record<string, unknown>) {
  const entries: { key: string; label: string; value: string }[] = []

  for (const [key, value] of Object.entries(metadata)) {
    // Skip image objects and empty values
    if (getImageUrl(value)) continue
    const rendered = getMetafieldValue(value)
    if (!rendered) continue
    // Skip very long HTML-like content (rendered separately as content)
    const label = key
      .replace(/_/g, ' ')
      .replace(/\b\w/g, (c) => c.toUpperCase())
    entries.push({ key, label, value: rendered })
  }

  return entries
}

export default async function ObjectDetailPage({
  params,
}: {
  params: Promise<{ type: string; slug: string }>
}) {
  const { type, slug } = await params

  const objectType = await getObjectType(type)
  if (!objectType) {
    notFound()
  }

  const object = await getObject(type, slug)
  if (!object) {
    notFound()
  }

  const heroImage = resolveHeroImage(object)
  const metadata = (object.metadata as Record<string, unknown>) || {}
  const metaEntries = renderMetadataEntries(metadata)

  return (
    <article className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <div className="mb-6">
        <Link
          href={`/${type}`}
          className="text-sm text-brand-600 hover:text-brand-700 transition-colors"
        >
          ← Back to {objectType.title}
        </Link>
      </div>

      <h1 className="text-3xl sm:text-4xl font-extrabold text-gray-900 tracking-tight mb-6">
        {object.title}
      </h1>

      {heroImage && (
        <div className="rounded-xl overflow-hidden mb-8 bg-gray-100">
          <img
            src={`${heroImage}?w=1600&h=900&fit=crop&auto=format,compress`}
            alt={object.title}
            width={800}
            height={450}
            className="w-full h-auto object-cover"
          />
        </div>
      )}

      {metaEntries.length > 0 && (
        <div className="mb-8 grid grid-cols-1 sm:grid-cols-2 gap-4">
          {metaEntries.map((entry) => (
            <div
              key={entry.key}
              className="bg-white rounded-lg border border-gray-200 p-4"
            >
              <dt className="text-xs font-semibold uppercase tracking-wide text-gray-500">
                {entry.label}
              </dt>
              <dd className="mt-1 text-sm text-gray-900 break-words">
                {entry.value}
              </dd>
            </div>
          ))}
        </div>
      )}

      {object.content && (
        <div
          className="prose prose-lg max-w-none prose-headings:text-gray-900 prose-a:text-brand-600"
          dangerouslySetInnerHTML={{ __html: object.content }}
        />
      )}
    </article>
  )
}