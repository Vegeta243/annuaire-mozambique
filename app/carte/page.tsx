import type { Metadata } from 'next'
import Link from 'next/link'
import { MapPin } from 'lucide-react'
import { getProvinces, getEntreprisesByProvince, getRegionLabel } from '@/lib/data'

export const metadata: Metadata = {
  title: 'Carte du Mozambique – Annuaire des Entreprises',
  description: 'Visualisez la distribution géographique des entreprises par province et région au Mozambique.',
}

export default function CartePage() {
  const provinces = getProvinces()

  return (
    <div>
      {/* Hero */}
      <div className="bg-gradient-to-br from-green-700 to-emerald-900 text-white py-14 px-4">
        <div className="max-w-7xl mx-auto">
          <nav className="text-sm text-white/70 mb-4 flex items-center gap-2">
            <Link href="/" className="hover:text-white transition-colors">Accueil</Link>
            <span>/</span>
            <span>Carte</span>
          </nav>
          <h1 className="text-3xl sm:text-4xl font-bold">Carte du Mozambique</h1>
          <p className="mt-2 text-white/80 text-lg">
            {provinces.length} provinces couvertes · Cliquez sur une province pour explorer ses entreprises
          </p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {/* Embedded OpenStreetMap */}
        <div className="rounded-2xl overflow-hidden border border-gray-200 shadow-sm mb-12 h-96 bg-gray-100 flex items-center justify-center">
          <iframe
            title="Carte du Mozambique"
            src="https://www.openstreetmap.org/export/embed.html?bbox=30.2,-26.9,40.9,-10.4&layer=mapnik"
            width="100%"
            height="100%"
            style={{ border: 0 }}
          />
        </div>

        {/* Provinces par région */}
        {(['Sul', 'Centro', 'Norte'] as const).map(region => {
          const provincesRegion = provinces.filter(p => p.region === region)
          const regionGradients: Record<string, string> = {
            Sul: 'bg-green-50 border-green-200',
            Centro: 'bg-blue-50 border-blue-200',
            Norte: 'bg-red-50 border-red-200',
          }
          const regionTitleColors: Record<string, string> = {
            Sul: 'text-green-800',
            Centro: 'text-blue-800',
            Norte: 'text-red-800',
          }

          return (
            <div key={region} className="mb-12">
              <div className="flex items-center gap-3 mb-5">
                <h2 className={`text-2xl font-bold ${regionTitleColors[region]}`}>
                  Région {getRegionLabel(region)}
                </h2>
                <Link
                  href={`/regions/${region}`}
                  className="text-sm text-gray-500 hover:text-green-600 transition-colors"
                >
                  Voir la région →
                </Link>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
                {provincesRegion.map(p => {
                  const count = getEntreprisesByProvince(p.nom).length
                  return (
                    <Link
                      key={p.nom}
                      href={`/provinces/${encodeURIComponent(p.nom)}`}
                      className={`card-hover rounded-xl border p-5 ${regionGradients[region]} transition-all hover:shadow-md`}
                    >
                      <div className="flex items-start gap-2 mb-2">
                        <MapPin size={16} className="mt-0.5 shrink-0 text-gray-500" />
                        <div>
                          <div className="font-bold text-gray-900">{p.nom}</div>
                          <div className="text-sm text-gray-500">{p.capitale}</div>
                        </div>
                      </div>
                      <div className="text-sm font-semibold text-green-700 mt-3">
                        {count} entreprises
                      </div>
                      <div className="text-xs text-gray-500 mt-1 line-clamp-2">{p.description}</div>
                    </Link>
                  )
                })}
              </div>
            </div>
          )
        })}
      </div>
    </div>
  )
}
