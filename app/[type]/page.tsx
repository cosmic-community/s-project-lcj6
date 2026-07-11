// app/[type]/page.tsx
import { notFound } from 'next/navigation'
import Link from 'next/link'
import { getObjectType, getObjectsByType } from '@/lib/cosmic'
import ObjectCard from '@/components/ObjectCard'

export const revalidate = 60

export default async function TypePage({
  params,
}: {
  params: Promise<{ type: string }>
}) {
  const { type } = await params

  const objectType = await getObjectType(type)
  if (!objectType) {
    notFound()
  }

  const objects = await getObjectsByType(type)

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <div className="mb-8">
        <Link
          href="/"
          className="text-sm text-brand-600 hover:text-brand-700 transition-colors"
        >
          ← Back to home
        </Link>
        <h1 className="mt-3 text-3xl sm:text-4xl font-extrabold text-gray-900 tracking-tight">
          {objectType.title}
        </h1>
      </div>

      {objects.length > 0 ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {objects.map((object) => (
            <ObjectCard key={object.id} object={object} typeSlug={type} />
          ))}
        </div>
      ) : (
        <div className="text-center py-20">
          <p className="text-gray-500">
            No {objectType.title.toLowerCase()} available yet.
          </p>
        </div>
      )}
    </div>
  )
}