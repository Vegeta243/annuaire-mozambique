import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import Link from 'next/link'
import { getEntreprisesByRegion, getProvinces, getRegionLabel } from '@/lib/data'
import { Region } from '@/types'
import EntrepriseCard from '@/components/EntrepriseCard'
import ProvinceCard from '@/components/ProvinceCard'

const REGIONS: Region[] = ['Sul', 'Centro', 'Norte']

const gradients: Record<Region, string> = {
  Sul: 'from-green-600 to-emerald-800',
  Centro: 'from-blue-600 to-indigo-800',
  Norte: 'from-red-600 to-orange-700',
}

export async function generateStaticParams() {
  return REGIONS.map(region => ({ region }))
}

export async function generateMetadata({ params }: { params: { region: string } }): Promise<Metadata> {
  const region = params.region as Region
  if (!REGIONS.includes(region)) return { title: 'Région introuvable' }
  const count = getEntreprisesByRegion(region).length
  return {
    title: `Région ${getRegionLabel(region)} du Mozambique`,
    description: `Découvrez les ${count} entreprises de la région ${getRegionLabel(region)} du Mozambique, couvrant plusieurs provinces et secteurs.`,
  }
}

export default function RegionPage({ params }: { params: { region: string } }) {
  const region = params.region as Region
  if (!REGIONS.includes(region)) notFound()

  const entreprisesListe = getEntreprisesByRegion(region)
  const provinces = getProvinces().filter(p => p.region === region)

  return (
    <div>
      {/* Hero */}
      <div className={`bg-gradient-to-br ${gradients[region]} text-white py-16 px-4`}>
        <div className="max-w-7xl mx-auto">
          <nav className="text-sm text-white/70 mb-4 flex items-center gap-2">
            <Link href="/" className="hover:text-white transition-colors">Accueil</Link>
            <span>/</span>
            <Link href="/regions" className="hover:text-white transition-colors">Régions</Link>
            <span>/</span>
            <span>{getRegionLabel(region)}</span>
          </nav>
          <h1 className="text-3xl sm:text-4xl font-bold">Région {getRegionLabel(region)}</h1>
          <p className="mt-2 text-white/80 text-lg">
            {entreprisesListe.length} entreprises · {provinces.length} provinces
          </p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {/* Provinces */}
        <h2 className="text-2xl font-bold text-gray-900 mb-6">Provinces</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 mb-16">
          {provinces.map(p => (
            <ProvinceCard key={p.nom} province={p} />
          ))}
        </div>

        {/* Entreprises */}
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-2xl font-bold text-gray-900">
            Entreprises ({entreprisesListe.length})
          </h2>
          <Link
            href={`/recherche?region=${region}`}
            className="text-green-600 hover:text-green-700 font-medium text-sm"
          >
            Voir toutes →
          </Link>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {entreprisesListe.slice(0, 9).map(e => (
            <EntrepriseCard key={e.id} entreprise={e} />
          ))}
        </div>
        {entreprisesListe.length > 9 && (
          <div className="text-center mt-8">
            <Link
              href={`/recherche?region=${region}`}
              className="inline-block bg-green-600 hover:bg-green-700 text-white font-semibold px-8 py-3 rounded-lg transition-colors"
            >
              Voir les {entreprisesListe.length} entreprises
            </Link>
          </div>
        )}
      </div>
    </div>
  )
}
