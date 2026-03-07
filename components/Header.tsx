'use client'

import Link from 'next/link'
import { useState } from 'react'
import { Search, Menu, X, ChevronDown } from 'lucide-react'

export default function Header() {
  const [menuOpen, setMenuOpen] = useState(false)
  const [regionsOpen, setRegionsOpen] = useState(false)

  return (
    <header className="sticky top-0 z-50 bg-white border-b border-gray-200 shadow-sm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <Link
            href="/"
            className="flex items-center gap-2 font-bold text-lg text-green-600 hover:text-green-700 transition-colors shrink-0"
          >
            <span>🇲🇿</span>
            <span className="hidden sm:inline">Centre de Promotion du Mozambique</span>
            <span className="sm:hidden">CPM</span>
          </Link>

          {/* Desktop Nav */}
          <nav className="hidden md:flex items-center gap-6">
            <Link href="/" className="text-gray-600 hover:text-green-600 font-medium transition-colors text-sm">
              Accueil
            </Link>

            {/* Régions dropdown */}
            <div className="relative">
              <button
                className="flex items-center gap-1 text-gray-600 hover:text-green-600 font-medium transition-colors text-sm"
                onMouseEnter={() => setRegionsOpen(true)}
                onMouseLeave={() => setRegionsOpen(false)}
              >
                Régions <ChevronDown size={14} />
              </button>
              {regionsOpen && (
                <div
                  className="absolute top-full left-0 w-40 bg-white border border-gray-200 rounded-xl shadow-lg py-2 z-50"
                  onMouseEnter={() => setRegionsOpen(true)}
                  onMouseLeave={() => setRegionsOpen(false)}
                >
                  <Link href="/regions/Sul" className="block px-4 py-2 text-sm text-gray-700 hover:bg-green-50 hover:text-green-600">
                    🌿 Sud
                  </Link>
                  <Link href="/regions/Centro" className="block px-4 py-2 text-sm text-gray-700 hover:bg-green-50 hover:text-green-600">
                    ⛰️ Centre
                  </Link>
                  <Link href="/regions/Norte" className="block px-4 py-2 text-sm text-gray-700 hover:bg-green-50 hover:text-green-600">
                    💎 Nord
                  </Link>
                  <div className="border-t border-gray-100 my-1" />
                  <Link href="/provinces" className="block px-4 py-2 text-sm text-gray-700 hover:bg-green-50 hover:text-green-600">
                    Toutes les provinces
                  </Link>
                </div>
              )}
            </div>

            <Link href="/carte" className="text-gray-600 hover:text-green-600 font-medium transition-colors text-sm">
              Carte
            </Link>
            <Link href="/statistiques" className="text-gray-600 hover:text-green-600 font-medium transition-colors text-sm">
              Statistiques
            </Link>
            <Link href="/recherche" className="text-gray-600 hover:text-green-600 font-medium transition-colors text-sm">
              Recherche
            </Link>
          </nav>

          {/* Right: search icon + hamburger */}
          <div className="flex items-center gap-3">
            <Link
              href="/recherche"
              className="p-2 rounded-lg text-gray-500 hover:text-green-600 hover:bg-green-50 transition-colors"
              aria-label="Rechercher"
            >
              <Search size={20} />
            </Link>
            <button
              className="md:hidden p-2 rounded-lg text-gray-500 hover:text-green-600 hover:bg-green-50 transition-colors"
              onClick={() => setMenuOpen(!menuOpen)}
              aria-label="Menu"
            >
              {menuOpen ? <X size={20} /> : <Menu size={20} />}
            </button>
          </div>
        </div>

        {/* Mobile Menu */}
        {menuOpen && (
          <div className="md:hidden border-t border-gray-100 py-3 pb-4 space-y-1">
            <Link href="/" className="block px-3 py-2 rounded-lg text-gray-700 hover:bg-green-50 hover:text-green-600 font-medium transition-colors" onClick={() => setMenuOpen(false)}>
              Accueil
            </Link>
            <Link href="/regions/Sul" className="block px-3 py-2 rounded-lg text-gray-700 hover:bg-green-50 hover:text-green-600 font-medium transition-colors" onClick={() => setMenuOpen(false)}>
              🌿 Région Sud
            </Link>
            <Link href="/regions/Centro" className="block px-3 py-2 rounded-lg text-gray-700 hover:bg-green-50 hover:text-green-600 font-medium transition-colors" onClick={() => setMenuOpen(false)}>
              ⛰️ Région Centre
            </Link>
            <Link href="/regions/Norte" className="block px-3 py-2 rounded-lg text-gray-700 hover:bg-green-50 hover:text-green-600 font-medium transition-colors" onClick={() => setMenuOpen(false)}>
              💎 Région Nord
            </Link>
            <Link href="/provinces" className="block px-3 py-2 rounded-lg text-gray-700 hover:bg-green-50 hover:text-green-600 font-medium transition-colors" onClick={() => setMenuOpen(false)}>
              Provinces
            </Link>
            <Link href="/carte" className="block px-3 py-2 rounded-lg text-gray-700 hover:bg-green-50 hover:text-green-600 font-medium transition-colors" onClick={() => setMenuOpen(false)}>
              Carte
            </Link>
            <Link href="/statistiques" className="block px-3 py-2 rounded-lg text-gray-700 hover:bg-green-50 hover:text-green-600 font-medium transition-colors" onClick={() => setMenuOpen(false)}>
              Statistiques
            </Link>
            <Link href="/recherche" className="block px-3 py-2 rounded-lg text-gray-700 hover:bg-green-50 hover:text-green-600 font-medium transition-colors" onClick={() => setMenuOpen(false)}>
              Recherche
            </Link>
          </div>
        )}
      </div>
    </header>
  )
}

