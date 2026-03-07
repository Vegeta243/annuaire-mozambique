import type { Metadata } from 'next'
import Link from 'next/link'
import { entreprises, getVilles, getSecteurs, getStats } from '@/lib/data'
import VilleCard from '@/components/VilleCard'
import EntrepriseCard from '@/components/EntrepriseCard'
import RegionCard from '@/components/RegionCard'
import HeroSearch from './HeroSearch'

export const metadata: Metadata = {
  title: 'Annuaire des Entreprises du Mozambique',
  description:
    '339+ entreprises répertoriées dans 10 provinces du Mozambique — Maputo, Beira, Nampula, Nacala, Pemba et bien plus.',
}

export default function HomePage() {
  const villes = getVilles()
  const secteurs = getSecteurs()
  const stats = getStats()
  const recentEntreprises = entreprises.slice(-6)

  return (
    <div>
      {/* Hero Section */}
      <section className="bg-gradient-to-br from-green-900 to-green-700 text-white py-20 px-4">
        <div className="max-w-4xl mx-auto text-center">
          <h1 className="text-3xl sm:text-4xl md:text-5xl font-bold mb-4 leading-tight">
            Trouvez les entreprises du Mozambique
          </h1>
          <p className="text-green-100 text-lg mb-8">
            {stats.total}+ entreprises répertoriées dans {stats.provinces} provinces et {stats.villes} villes
          </p>
          <HeroSearch />
          <div className="grid grid-cols-4 gap-6 mt-10 max-w-lg mx-auto">
            <div className="text-center">
              <div className="text-3xl font-bold">{stats.total}</div>
              <div className="text-green-200 text-sm mt-1">Entreprises</div>
            </div>
            <div className="text-center">
              <div className="text-3xl font-bold">{stats.provinces}</div>
              <div className="text-green-200 text-sm mt-1">Provinces</div>
            </div>
            <div className="text-center">
              <div className="text-3xl font-bold">{stats.villes}</div>
              <div className="text-green-200 text-sm mt-1">Villes</div>
            </div>
            <div className="text-center">
              <div className="text-3xl font-bold">{stats.secteurs}</div>
              <div className="text-green-200 text-sm mt-1">Secteurs</div>
            </div>
          </div>
        </div>
      </section>

      {/* Régions */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-2xl font-bold text-gray-900">Parcourir par région</h2>
          <Link href="/regions" className="text-green-600 hover:text-green-700 font-medium text-sm">
            Toutes les régions →
          </Link>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-5">
          {(['Sul', 'Centro', 'Norte'] as const).map(r => (
            <RegionCard key={r} region={r} />
          ))}
        </div>
      </section>

      {/* Villes */}
      <section className="bg-white border-y border-gray-100 py-14 px-4">
        <div className="max-w-7xl mx-auto">
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-2xl font-bold text-gray-900">Parcourir par ville</h2>
            <Link href="/carte" className="text-green-600 hover:text-green-700 font-medium text-sm">
              Voir la carte →
            </Link>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5">
            {villes.slice(0, 12).map(ville => (
              <VilleCard key={ville} ville={ville} />
            ))}
          </div>
          {villes.length > 12 && (
            <div className="text-center mt-6">
              <Link
                href="/carte"
                className="text-green-600 hover:text-green-700 font-medium text-sm"
              >
                + {villes.length - 12} villes supplémentaires →
              </Link>
            </div>
          )}
        </div>
      </section>

      {/* Secteurs */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
        <h2 className="text-2xl font-bold text-gray-900 mb-6">Parcourir par secteur</h2>
        <div className="flex flex-wrap gap-3">
          {secteurs.map(secteur => (
            <Link
              key={secteur}
              href={`/recherche?secteur=${encodeURIComponent(secteur)}`}
              className="px-4 py-2 rounded-full bg-gray-100 text-gray-700 text-sm font-medium hover:bg-green-100 hover:text-green-800 transition-colors"
            >
              {secteur}
            </Link>
          ))}
        </div>
      </section>

      {/* Récentes */}
      <section className="bg-white border-t border-gray-100 py-14 px-4">
        <div className="max-w-7xl mx-auto">
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-2xl font-bold text-gray-900">Dernières entreprises ajoutées</h2>
            <Link href="/recherche" className="text-green-600 hover:text-green-700 font-medium text-sm">
              Voir toutes →
            </Link>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {recentEntreprises.map(entreprise => (
              <EntrepriseCard key={entreprise.id} entreprise={entreprise} />
            ))}
          </div>
        </div>
      </section>
    </div>
  )
}
