import type { Metadata } from 'next'
import Link from 'next/link'
import { getProvinces, getEntreprisesByProvince } from '@/lib/data'
import ProvinceCard from '@/components/ProvinceCard'

export const metadata: Metadata = {
  title: 'Provinces du Mozambique – Annuaire des Entreprises',
  description:
    'Explorez les 11 provinces du Mozambique et trouvez les entreprises par province — du Sud au Nord du pays.',
}

export default function ProvincesPage() {
  const provinces = getProvinces()
  const total = provinces.reduce((sum, p) => sum + getEntreprisesByProvince(p.nom).length, 0)

  return (
    <div>
      {/* Hero */}
      <div className="bg-gradient-to-br from-green-800 to-emerald-900 text-white py-14 px-4">
        <div className="max-w-7xl mx-auto">
          <nav className="text-sm text-white/70 mb-4 flex items-center gap-2">
            <Link href="/" className="hover:text-white transition-colors">Accueil</Link>
            <span>/</span>
            <span>Provinces</span>
          </nav>
          <h1 className="text-3xl sm:text-4xl font-bold">Provinces du Mozambique</h1>
          <p className="mt-2 text-white/80 text-lg">
            {provinces.length} provinces · {total} entreprises
          </p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {(['Sul', 'Centro', 'Norte'] as const).map(region => {
          const regionProvinces = provinces.filter(p => p.region === region)
          const regionLabels: Record<string, string> = { Sul: 'Sud', Centro: 'Centre', Norte: 'Nord' }
          return (
            <div key={region} className="mb-14">
              <div className="flex items-center gap-3 mb-5">
                <h2 className="text-2xl font-bold text-gray-900">Région {regionLabels[region]}</h2>
                <Link
                  href={`/regions/${region}`}
                  className="text-sm text-green-600 hover:text-green-700 transition-colors"
                >
                  Voir la région →
                </Link>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
                {regionProvinces.map(p => (
                  <ProvinceCard key={p.nom} province={p} />
                ))}
              </div>
            </div>
          )
        })}
      </div>
    </div>
  )
}
