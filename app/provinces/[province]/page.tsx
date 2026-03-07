import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import Link from 'next/link'
import { MapPin } from 'lucide-react'
import { getEntreprisesByProvince, getProvinces, getProvinceByNom, getRegionLabel } from '@/lib/data'
import EntrepriseCard from '@/components/EntrepriseCard'

interface Props {
  params: { province: string }
}

export async function generateStaticParams() {
  return getProvinces().map(p => ({ province: encodeURIComponent(p.nom) }))
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const nom = decodeURIComponent(params.province)
  const province = getProvinceByNom(nom)
  if (!province) return { title: 'Province introuvable' }
  const count = getEntreprisesByProvince(nom).length
  return {
    title: `Province de ${nom} – Mozambique`,
    description: `${count} entreprises répertoriées dans la province de ${nom}, région ${getRegionLabel(province.region)} du Mozambique.`,
  }
}

export default function ProvincePage({ params }: Props) {
  const nom = decodeURIComponent(params.province)
  const province = getProvinceByNom(nom)
  if (!province) notFound()

  const entreprisesListe = getEntreprisesByProvince(nom)

  const regionGradients: Record<string, string> = {
    Sul: 'from-green-600 to-emerald-800',
    Centro: 'from-blue-600 to-indigo-800',
    Norte: 'from-red-600 to-orange-700',
  }
  const gradient = regionGradients[province.region] || 'from-gray-600 to-gray-800'

  return (
    <div>
      {/* Hero */}
      <div className={`bg-gradient-to-br ${gradient} text-white py-16 px-4`}>
        <div className="max-w-7xl mx-auto">
          <nav className="text-sm text-white/70 mb-4 flex items-center gap-2 flex-wrap">
            <Link href="/" className="hover:text-white transition-colors">Accueil</Link>
            <span>/</span>
            <Link href="/regions" className="hover:text-white transition-colors">Régions</Link>
            <span>/</span>
            <Link
              href={`/regions/${province.region}`}
              className="hover:text-white transition-colors"
            >
              {getRegionLabel(province.region)}
            </Link>
            <span>/</span>
            <span>{nom}</span>
          </nav>
          <h1 className="text-3xl sm:text-4xl font-bold">{nom}</h1>
          <p className="mt-2 text-white/80 text-lg">
            {entreprisesListe.length} entreprises · Capitale : {province.capitale}
          </p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {/* Info */}
        <div className="bg-white rounded-xl border border-gray-200 p-6 mb-10">
          <p className="text-gray-600">{province.description}</p>
          <div className="mt-4 flex flex-wrap gap-6 text-sm text-gray-500">
            <span className="flex items-center gap-1">
              <MapPin size={14} className="text-green-600" />
              Capitale : <strong className="text-gray-900 ml-1">{province.capitale}</strong>
            </span>
            <span>
              Région :{' '}
              <Link
                href={`/regions/${province.region}`}
                className="text-green-600 font-medium hover:underline"
              >
                {getRegionLabel(province.region)}
              </Link>
            </span>
            <span>
              Villes couvertes :{' '}
              <strong className="text-gray-900">{province.villes.join(', ')}</strong>
            </span>
          </div>
        </div>

        {/* Villes */}
        <h2 className="text-xl font-bold text-gray-900 mb-4">Villes de la province</h2>
        <div className="flex flex-wrap gap-3 mb-10">
          {province.villes.map(ville => (
            <Link
              key={ville}
              href={`/villes/${ville}`}
              className="px-4 py-2 rounded-full bg-green-50 text-green-700 text-sm font-medium hover:bg-green-100 transition-colors border border-green-200"
            >
              {ville}
            </Link>
          ))}
        </div>

        {/* Entreprises */}
        <h2 className="text-2xl font-bold text-gray-900 mb-6">
          Entreprises ({entreprisesListe.length})
        </h2>
        {entreprisesListe.length === 0 ? (
          <p className="text-gray-400 py-10 text-center">Aucune entreprise répertoriée pour cette province.</p>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {entreprisesListe.map(e => (
              <EntrepriseCard key={e.id} entreprise={e} />
            ))}
          </div>
        )}
      </div>
    </div>
  )
}
