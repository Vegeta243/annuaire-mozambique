import Link from 'next/link'
import { getSecteurs, getProvinces } from '@/lib/data'

export default function Footer() {
  const provinces = getProvinces()
  const secteurs = getSecteurs().slice(0, 5)

  return (
    <footer className="bg-slate-900 text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* Brand */}
          <div className="md:col-span-1">
            <div className="flex items-center gap-2 font-bold text-xl text-white mb-3">
              <span>🇲🇿</span>
              <span>Annuaire Mozambique</span>
            </div>
            <p className="text-slate-400 text-sm leading-relaxed">
              Le répertoire complet des entreprises du Mozambique — 339+ entreprises dans 10 provinces.
            </p>
            <div className="mt-4 flex flex-wrap gap-2">
              <Link href="/carte" className="text-slate-400 hover:text-white text-xs underline-offset-2 transition-colors">Carte</Link>
              <span className="text-slate-600">·</span>
              <Link href="/statistiques" className="text-slate-400 hover:text-white text-xs underline-offset-2 transition-colors">Statistiques</Link>
            </div>
          </div>

          {/* Régions */}
          <div>
            <h3 className="font-semibold text-white mb-4">Régions</h3>
            <ul className="space-y-2">
              <li>
                <Link href="/regions/Sul" className="text-slate-400 hover:text-white text-sm transition-colors">🌿 Région Sud</Link>
              </li>
              <li>
                <Link href="/regions/Centro" className="text-slate-400 hover:text-white text-sm transition-colors">⛰️ Région Centre</Link>
              </li>
              <li>
                <Link href="/regions/Norte" className="text-slate-400 hover:text-white text-sm transition-colors">💎 Région Nord</Link>
              </li>
              <li className="mt-3 pt-2 border-t border-slate-700">
                <Link href="/provinces" className="text-slate-400 hover:text-white text-sm transition-colors font-medium">Toutes les provinces →</Link>
              </li>
            </ul>
          </div>

          {/* Secteurs */}
          <div>
            <h3 className="font-semibold text-white mb-4">Secteurs</h3>
            <ul className="space-y-2">
              {secteurs.map(secteur => (
                <li key={secteur}>
                  <Link
                    href={`/recherche?secteur=${encodeURIComponent(secteur)}`}
                    className="text-slate-400 hover:text-white text-sm transition-colors"
                  >
                    {secteur}
                  </Link>
                </li>
              ))}
              <li>
                <Link href="/recherche" className="text-slate-400 hover:text-white text-sm transition-colors">
                  Tous les secteurs →
                </Link>
              </li>
            </ul>
          </div>

          {/* À propos */}
          <div>
            <h3 className="font-semibold text-white mb-4">À propos</h3>
            <ul className="space-y-2">
              <li>
                <Link href="/" className="text-slate-400 hover:text-white text-sm transition-colors">Accueil</Link>
              </li>
              <li>
                <Link href="/statistiques" className="text-slate-400 hover:text-white text-sm transition-colors">Statistiques</Link>
              </li>
              <li>
                <Link href="/carte" className="text-slate-400 hover:text-white text-sm transition-colors">Carte des provinces</Link>
              </li>
              <li>
                <Link href="/recherche" className="text-slate-400 hover:text-white text-sm transition-colors">Rechercher</Link>
              </li>
              <li className="pt-2">
                <span className="text-slate-500 text-xs">{provinces.length} provinces · 339+ entreprises</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-slate-700 mt-10 pt-6 text-center">
          <p className="text-slate-400 text-sm">
            © 2025 Centre de Promotion du Mozambique · Tous droits réservés
          </p>
        </div>
      </div>
    </footer>
  )
}
