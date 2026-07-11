import Link from 'next/link'
import type { CosmicObject } from '@/types'
import { getImageUrl } from '@/lib/cosmic'

interface ObjectCardProps {
  object: CosmicObject
  typeSlug: string
}

function resolveImage(object: CosmicObject): string | null {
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

export default function ObjectCard({ object, typeSlug }: ObjectCardProps) {
  const imageUrl = resolveImage(object)

  return (
    <Link
      href={`/${typeSlug}/${object.slug}`}
      className="group block bg-white rounded-xl border border-gray-200 overflow-hidden hover:shadow-lg hover:-translate-y-1 transition-all duration-200"
    >
      {imageUrl ? (
        <div className="aspect-video w-full overflow-hidden bg-gray-100">
          <img
            src={`${imageUrl}?w=800&h=450&fit=crop&auto=format,compress`}
            alt={object.title}
            width={400}
            height={225}
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
          />
        </div>
      ) : (
        <div className="aspect-video w-full bg-gradient-to-br from-brand-100 to-brand-300 flex items-center justify-center">
          <span className="text-3xl font-bold text-brand-700 opacity-60">
            {object.title.charAt(0).toUpperCase()}
          </span>
        </div>
      )}
      <div className="p-5">
        <h3 className="text-lg font-semibold text-gray-900 group-hover:text-brand-600 transition-colors line-clamp-2">
          {object.title}
        </h3>
      </div>
    </Link>
  )
}