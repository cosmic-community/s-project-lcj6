import Link from 'next/link'
import type { ObjectType } from '@/types'

interface HeaderProps {
  types: ObjectType[]
}

export default function Header({ types }: HeaderProps) {
  return (
    <header className="sticky top-0 z-40 bg-white/80 backdrop-blur border-b border-gray-200">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          <Link
            href="/"
            className="text-lg sm:text-xl font-bold text-gray-900 tracking-tight hover:text-brand-600 transition-colors"
          >
            Кямран Абумуслимов&apos;s Project
          </Link>
          <nav className="hidden md:flex items-center gap-6">
            {types.map((type) => (
              <Link
                key={type.slug}
                href={`/${type.slug}`}
                className="text-sm font-medium text-gray-600 hover:text-brand-600 transition-colors"
              >
                {type.title}
              </Link>
            ))}
          </nav>
        </div>
        {types.length > 0 && (
          <nav className="md:hidden flex items-center gap-4 overflow-x-auto pb-3 -mt-1">
            {types.map((type) => (
              <Link
                key={type.slug}
                href={`/${type.slug}`}
                className="whitespace-nowrap text-sm font-medium text-gray-600 hover:text-brand-600 transition-colors"
              >
                {type.title}
              </Link>
            ))}
          </nav>
        )}
      </div>
    </header>
  )
}