import type { Metadata } from 'next'
import Link from 'next/link'
import { getStats, getSecteurs, getProvinces, getEntreprisesByProvince } from '@/lib/data'

export const metadata: Metadata = {
  title: 'Statistiques – Annuaire Mozambique',
  description: 'Statistiques détaillées sur les entreprises du Mozambique par province, région et secteur.',
}

export default function StatistiquesPage() {
  const stats = getStats()
  const secteurs = getSecteurs()
  const provinces = getProvinces()

  const statsParSecteur = secteurs.map(s => ({
    secteur: s,
    count: getStats().total, // dummy
  }))
  void statsParSecteur // unused; we compute below

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      {/* Header */}
      <div className="mb-10">
        <nav className="text-sm text-gray-500 mb-3 flex items-center gap-2">
          <Link href="/" className="hover:text-green-600 transition-colors">Accueil</Link>
          <span>/</span>
          <span>Statistiques</span>
        </nav>
        <h1 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-2">Statistiques</h1>
        <p className="text-gray-500">Vue d&apos;ensemble du répertoire des entreprises mozambicaines</p>
      </div>

      {/* Global counters */}
      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4 mb-12">
        {[
          { label: 'Entreprises', value: stats.total, color: 'green' },
          { label: 'Provinces', value: stats.provinces, color: 'blue' },
          { label: 'Villes', value: stats.villes, color: 'indigo' },
          { label: 'Secteurs', value: stats.secteurs, color: 'purple' },
          { label: 'Grandes', value: stats.grandes, color: 'amber' },
          { label: 'PME', value: stats.pme, color: 'rose' },
        ].map(({ label, value, color }) => (
          <div
            key={label}
            className={`bg-${color}-50 border border-${color}-200 rounded-xl p-5 text-center`}
          >
            <div className={`text-3xl font-bold text-${color}-700`}>{value}</div>
            <div className={`text-sm text-${color}-600 mt-1`}>{label}</div>
          </div>
        ))}
      </div>

      {/* Par région */}
      <h2 className="text-2xl font-bold text-gray-900 mb-5">Par région</h2>
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-5 mb-12">
        {(
          [
            { region: 'Sul', label: 'Sud', gradient: 'from-green-600 to-emerald-700', count: stats.regions.Sud },
            { region: 'Centro', label: 'Centre', gradient: 'from-blue-600 to-indigo-700', count: stats.regions.Centro },
            { region: 'Norte', label: 'Nord', gradient: 'from-red-600 to-orange-600', count: stats.regions.Norte },
          ] as const
        ).map(({ region, label, gradient, count }) => (
          <Link
            key={region}
            href={`/regions/${region}`}
            className={`card-hover bg-gradient-to-br ${gradient} text-white rounded-xl p-6`}
          >
            <div className="text-4xl font-bold mb-1">{count}</div>
            <div className="text-white/90 font-semibold text-lg">{label}</div>
            <div className="text-white/70 text-sm mt-1">entreprises répertoriées</div>
            <div className="mt-3 text-white/60 text-xs">Voir la région →</div>
          </Link>
        ))}
      </div>

      {/* Par province */}
      <h2 className="text-2xl font-bold text-gray-900 mb-5">Par province</h2>
      <div className="bg-white rounded-xl border border-gray-200 overflow-hidden mb-12">
        <table className="w-full text-sm">
          <thead className="bg-gray-50 border-b border-gray-200">
            <tr>
              <th className="text-left px-5 py-3 font-semibold text-gray-700">Province</th>
              <th className="text-left px-5 py-3 font-semibold text-gray-700 hidden sm:table-cell">Région</th>
              <th className="text-left px-5 py-3 font-semibold text-gray-700 hidden md:table-cell">Capitale</th>
              <th className="text-right px-5 py-3 font-semibold text-gray-700">Entreprises</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-100">
            {provinces
              .map(p => ({ ...p, count: getEntreprisesByProvince(p.nom).length }))
              .sort((a, b) => b.count - a.count)
              .map(p => (
                <tr key={p.nom} className="hover:bg-gray-50 transition-colors">
                  <td className="px-5 py-3">
                    <Link
                      href={`/provinces/${encodeURIComponent(p.nom)}`}
                      className="font-medium text-green-700 hover:underline"
                    >
                      {p.nom}
                    </Link>
                  </td>
                  <td className="px-5 py-3 text-gray-500 hidden sm:table-cell">
                    {{ Sul: 'Sud', Centro: 'Centre', Norte: 'Nord' }[p.region]}
                  </td>
                  <td className="px-5 py-3 text-gray-500 hidden md:table-cell">{p.capitale}</td>
                  <td className="px-5 py-3 text-right font-semibold text-gray-900">{p.count}</td>
                </tr>
              ))}
          </tbody>
        </table>
      </div>

      {/* Par taille */}
      <h2 className="text-2xl font-bold text-gray-900 mb-5">Par taille d&apos;entreprise</h2>
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-5">
        {[
          { label: 'Grande entreprise', count: stats.grandes, color: 'emerald', hint: '+200 employés' },
          { label: 'PME', count: stats.pme, color: 'blue', hint: '11-200 employés' },
          { label: 'Petite entreprise', count: stats.petites, color: 'violet', hint: '1-10 employés' },
        ].map(({ label, count, color, hint }) => (
          <div
            key={label}
            className={`bg-${color}-50 border border-${color}-200 rounded-xl p-6`}
          >
            <div className={`text-3xl font-bold text-${color}-700`}>{count}</div>
            <div className={`font-semibold text-${color}-800 mt-1`}>{label}</div>
            <div className={`text-sm text-${color}-600 mt-1`}>{hint}</div>
          </div>
        ))}
      </div>
    </div>
  )
}
