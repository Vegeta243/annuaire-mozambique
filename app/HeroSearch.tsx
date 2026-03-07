'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import { Search } from 'lucide-react'

export default function HeroSearch() {
  const [query, setQuery] = useState('')
  const router = useRouter()

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (query.trim()) {
      router.push(`/recherche?q=${encodeURIComponent(query.trim())}`)
    } else {
      router.push('/recherche')
    }
  }

  return (
    <form onSubmit={handleSubmit} className="max-w-2xl mx-auto relative">
      <div className="relative">
        <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
          <Search size={20} className="text-gray-400" />
        </div>
        <input
          type="text"
          value={query}
          onChange={e => setQuery(e.target.value)}
          placeholder="Rechercher une entreprise, un secteur..."
          className="w-full pl-12 pr-32 py-4 rounded-xl text-gray-900 bg-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-green-300 text-base shadow-lg"
        />
        <button
          type="submit"
          className="absolute inset-y-0 right-0 mr-2 my-2 px-5 bg-green-600 text-white rounded-lg font-medium hover:bg-green-700 transition-colors text-sm"
        >
          Rechercher
        </button>
      </div>
    </form>
  )
}
