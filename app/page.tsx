import Link from 'next/link'
import { getObjectTypes, getRecentObjects } from '@/lib/cosmic'
import ObjectCard from '@/components/ObjectCard'
import type { ObjectType, CosmicObject } from '@/types'

export const revalidate = 60

export default async function HomePage() {
  const types = await getObjectTypes()

  const sections: { type: ObjectType; objects: CosmicObject[] }[] = []
  for (const type of types) {
    const objects = await getRecentObjects(type.slug, 3)
    sections.push({ type, objects })
  }

  return (
    <div>
      {/* Hero */}
      <section className="bg-gradient-to-br from-brand-600 via-brand-500 to-brand-700 text-white">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-20 sm:py-28 text-center">
          <h1 className="text-4xl sm:text-5xl md:text-6xl font-extrabold tracking-tight">
            Кямран Абумуслимов&apos;s Project
          </h1>
          <p className="mt-6 text-lg sm:text-xl text-brand-50 max-w-2xl mx-auto">
            A beautiful, modern website powered by Cosmic. Explore the content
            below.
          </p>
        </div>
      </section>

      {/* Content sections */}
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-16 space-y-16">
        {types.length === 0 && (
          <div className="text-center py-20">
            <h2 className="text-2xl font-bold text-gray-900">
              No content types found
            </h2>
            <p className="mt-3 text-gray-600">
              Add object types to your Cosmic bucket to see them here.
            </p>
          </div>
        )}

        {sections.map(({ type, objects }) => (
          <section key={type.slug}>
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-2xl sm:text-3xl font-bold text-gray-900">
                {type.title}
              </h2>
              <Link
                href={`/${type.slug}`}
                className="text-sm font-medium text-brand-600 hover:text-brand-700 transition-colors"
              >
                View all →
              </Link>
            </div>

            {objects.length > 0 ? (
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                {objects.map((object) => (
                  <ObjectCard
                    key={object.id}
                    object={object}
                    typeSlug={type.slug}
                  />
                ))}
              </div>
            ) : (
              <p className="text-gray-500">No {type.title.toLowerCase()} yet.</p>
            )}
          </section>
        ))}
      </div>
    </div>
  )
}