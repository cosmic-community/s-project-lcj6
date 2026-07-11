export default function Footer() {
  const year = new Date().getFullYear()
  return (
    <footer className="border-t border-gray-200 bg-white">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <p className="text-center text-sm text-gray-500">
          &copy; {year} Кямран Абумуслимов&apos;s Project. All rights reserved.
        </p>
      </div>
    </footer>
  )
}