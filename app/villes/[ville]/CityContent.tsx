'use client'

import { useState, useMemo } from 'react'
import { Entreprise } from '@/types'
import EntrepriseCard from '@/components/EntrepriseCard'
import Pagination from '@/components/Pagination'
import SearchBar from '@/components/SearchBar'

interface Props {
  entreprises: Entreprise[]
  ville: string
}

const PER_PAGE = 20

export default function CityContent({ entreprises, ville }: Props) {
  const [search, setSearch] = useState('')
  const [secteur, setSecteur] = useState('')
  const [sort, setSort] = useState('nom')
  const [page, setPage] = useState(1)

  const secteurs = useMemo(() => {
    const unique = Array.from(new Set(entreprises.map(e => e.secteur))).sort()
    return unique
  }, [entreprises])

  const filtered = useMemo(() => {
    let result = entreprises

    if (search) {
      const q = search.toLowerCase()
      result = result.filter(
        e =>
          e.nom.toLowerCase().includes(q) ||
          e.secteur.toLowerCase().includes(q) ||
          e.description.toLowerCase().includes(q)
      )
    }

    if (secteur) {
      result = result.filter(e => e.secteur === secteur)
    }

    result = [...result].sort((a, b) => {
      if (sort === 'nom') return a.nom.localeCompare(b.nom)
      if (sort === 'annee') return b.annee_creation - a.annee_creation
      return 0
    })

    return result
  }, [entreprises, search, secteur, sort])

  const totalPages = Math.ceil(filtered.length / PER_PAGE)
  const paginated = filtered.slice((page - 1) * PER_PAGE, page * PER_PAGE)

  const handleSearch = (val: string) => {
    setSearch(val)
    setPage(1)
  }

  const handleSecteur = (val: string) => {
    setSecteur(val)
    setPage(1)
  }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
      {/* Filters */}
      <div className="flex flex-col sm:flex-row gap-3 mb-8">
        <div className="flex-1">
          <SearchBar value={search} onChange={handleSearch} placeholder={`Rechercher à ${ville}...`} />
        </div>
        <select
          value={secteur}
          onChange={e => handleSecteur(e.target.value)}
          className="px-4 py-3 border border-gray-200 rounded-xl bg-white text-gray-700 focus:outline-none focus:ring-2 focus:ring-green-500 text-sm"
        >
          <option value="">Tous les secteurs</option>
          {secteurs.map(s => (
            <option key={s} value={s}>{s}</option>
          ))}
        </select>
        <select
          value={sort}
          onChange={e => setSort(e.target.value)}
          className="px-4 py-3 border border-gray-200 rounded-xl bg-white text-gray-700 focus:outline-none focus:ring-2 focus:ring-green-500 text-sm"
        >
          <option value="nom">Trier par nom</option>
          <option value="annee">Trier par année</option>
        </select>
      </div>

      {/* Count */}
      <p className="text-sm text-gray-500 mb-6">
        {filtered.length} entreprise{filtered.length !== 1 ? 's' : ''} trouvée{filtered.length !== 1 ? 's' : ''}
      </p>

      {/* Grid */}
      {paginated.length > 0 ? (
        <>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {paginated.map(e => (
              <EntrepriseCard key={e.id} entreprise={e} />
            ))}
          </div>
          <Pagination currentPage={page} totalPages={totalPages} onPageChange={setPage} />
        </>
      ) : (
        <div className="text-center py-20">
          <div className="text-6xl mb-4">🏢</div>
          <h3 className="text-xl font-semibold text-gray-700 mb-2">Aucune entreprise trouvée</h3>
          <p className="text-gray-500">Essayez de modifier vos critères de recherche.</p>
        </div>
      )}
    </div>
  )
}
