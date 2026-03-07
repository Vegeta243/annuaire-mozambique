import type { Metadata } from 'next'
import Link from 'next/link'
import { getProvinces } from '@/lib/data'
import RegionCard from '@/components/RegionCard'

export const metadata: Metadata = {
  title: 'Régions du Mozambique – Annuaire des Entreprises',
  description:
    'Explorez les 3 régions du Mozambique (Sud, Centre, Nord) et leurs entreprises par province.',
}

export default function RegionsPage() {
  const provinces = getProvinces()

  return (
    <div>
      {/* Hero */}
      <div className="bg-gradient-to-br from-green-800 to-emerald-900 text-white py-14 px-4">
        <div className="max-w-7xl mx-auto">
          <nav className="text-sm text-white/70 mb-4 flex items-center gap-2">
            <Link href="/" className="hover:text-white transition-colors">Accueil</Link>
            <span>/</span>
            <span>Régions</span>
          </nav>
          <h1 className="text-3xl sm:text-4xl font-bold">Régions du Mozambique</h1>
          <p className="mt-2 text-white/80 text-lg">
            3 régions · {provinces.length} provinces
          </p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
          {(['Sul', 'Centro', 'Norte'] as const).map(r => (
            <RegionCard key={r} region={r} />
          ))}
        </div>
      </div>
    </div>
  )
}
