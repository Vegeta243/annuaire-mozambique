import Link from 'next/link'

export default function NotFound() {
  return (
    <div className="min-h-[60vh] flex flex-col items-center justify-center text-center px-4">
      <div className="text-8xl font-bold text-green-600 mb-4">404</div>
      <h1 className="text-2xl font-bold text-gray-900 mb-3">Page introuvable</h1>
      <p className="text-gray-500 mb-8 max-w-sm">
        La page que vous recherchez n&apos;existe pas ou a été déplacée.
      </p>
      <Link
        href="/"
        className="px-6 py-3 bg-green-600 text-white font-medium rounded-xl hover:bg-green-700 transition-colors"
      >
        Retour à l&apos;accueil
      </Link>
    </div>
  )
}
