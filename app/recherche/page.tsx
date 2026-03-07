'use client'

import { useState, useMemo, useEffect } from 'react'
import { useSearchParams } from 'next/navigation'
import { entreprises, getVilles, getSecteurs } from '@/lib/data'
import { Entreprise, Region } from '@/types'
import EntrepriseCard from '@/components/EntrepriseCard'
import SearchBar from '@/components/SearchBar'

const REGIONS: { value: Region; label: string }[] = [
  { value: 'Sul', label: 'Sud' },
  { value: 'Centro', label: 'Centre' },
  { value: 'Norte', label: 'Nord' },
]

function SearchContent() {
  const searchParams = useSearchParams()
  const initialQ = searchParams.get('q') || ''
  const initialSecteur = searchParams.get('secteur') || ''
  const initialRegion = (searchParams.get('region') || '') as Region | ''

  const [search, setSearch] = useState(initialQ)
  const [ville, setVille] = useState('')
  const [secteur, setSecteur] = useState(initialSecteur)
  const [region, setRegion] = useState<Region | ''>(initialRegion)

  useEffect(() => {
    setSearch(searchParams.get('q') || '')
    setSecteur(searchParams.get('secteur') || '')
    setRegion((searchParams.get('region') || '') as Region | '')
  }, [searchParams])

  const villes = getVilles()
  const secteurs = getSecteurs()

  const filtered: Entreprise[] = useMemo(() => {
    let result = entreprises

    if (search) {
      const q = search.toLowerCase()
      result = result.filter(
        e =>
          e.nom.toLowerCase().includes(q) ||
          e.secteur.toLowerCase().includes(q) ||
          e.ville.toLowerCase().includes(q) ||
          e.description.toLowerCase().includes(q)
      )
    }

    if (region) {
      result = result.filter(e => e.region === region)
    }

    if (ville) {
      result = result.filter(e => e.ville === ville)
    }

    if (secteur) {
      result = result.filter(e => e.secteur === secteur)
    }

    return result
  }, [search, region, ville, secteur])

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
      <h1 className="text-2xl font-bold text-gray-900 mb-6">Rechercher une entreprise</h1>

      {/* Search bar */}
      <div className="mb-5">
        <SearchBar
          value={search}
          onChange={val => setSearch(val)}
          autoFocus
        />
      </div>

      {/* Filters */}
      <div className="flex flex-col sm:flex-row gap-3 mb-8">
        <select
          value={region}
          onChange={e => setRegion(e.target.value as Region | '')}
          className="flex-1 px-4 py-3 border border-gray-200 rounded-xl bg-white text-gray-700 focus:outline-none focus:ring-2 focus:ring-green-500 text-sm"
        >
          <option value="">Toutes les régions</option>
          {REGIONS.map(r => (
            <option key={r.value} value={r.value}>{r.label}</option>
          ))}
        </select>
        <select
          value={ville}
          onChange={e => setVille(e.target.value)}
          className="flex-1 px-4 py-3 border border-gray-200 rounded-xl bg-white text-gray-700 focus:outline-none focus:ring-2 focus:ring-green-500 text-sm"
        >
          <option value="">Toutes les villes</option>
          {villes.map(v => (
            <option key={v} value={v}>{v}</option>
          ))}
        </select>
        <select
          value={secteur}
          onChange={e => setSecteur(e.target.value)}
          className="flex-1 px-4 py-3 border border-gray-200 rounded-xl bg-white text-gray-700 focus:outline-none focus:ring-2 focus:ring-green-500 text-sm"
        >
          <option value="">Tous les secteurs</option>
          {secteurs.map(s => (
            <option key={s} value={s}>{s}</option>
          ))}
        </select>
      </div>

      {/* Count */}
      <p className="text-sm text-gray-500 mb-6">
        {filtered.length === 0 ? (
          search ? `Aucun résultat pour "${search}"` : 'Aucune entreprise trouvée'
        ) : (
          `${filtered.length} entreprise${filtered.length !== 1 ? 's' : ''} trouvée${filtered.length !== 1 ? 's' : ''}`
        )}
      </p>

      {/* Results */}
      {filtered.length > 0 ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {filtered.map(e => (
            <EntrepriseCard key={e.id} entreprise={e} />
          ))}
        </div>
      ) : (
        <div className="text-center py-20">
          <div className="text-6xl mb-4">🔍</div>
          <h3 className="text-xl font-semibold text-gray-700 mb-2">Aucun résultat</h3>
          <p className="text-gray-500 mb-4">
            {search ? `Aucune entreprise trouvée pour "${search}".` : 'Aucune entreprise ne correspond à vos critères.'}
          </p>
          <p className="text-gray-400 text-sm">
            Suggestions : Essayez &quot;Maputo&quot;, &quot;Construction&quot; ou &quot;BCI&quot;
          </p>
        </div>
      )}
    </div>
  )
}

import { Suspense } from 'react'

export default function RecherchePage() {
  return (
    <Suspense fallback={<div className="p-10 text-center text-gray-500">Chargement...</div>}>
      <SearchContent />
    </Suspense>
  )
}
