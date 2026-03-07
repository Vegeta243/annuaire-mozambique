import type { Metadata } from 'next'
import { getEntreprisesByVille, getVilles } from '@/lib/data'
import CityContent from './CityContent'

interface Props {
  params: { ville: string }
}

export async function generateStaticParams() {
  return getVilles().map(ville => ({ ville }))
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  return {
    title: `Entreprises à ${params.ville}`,
    description: `Découvrez toutes les entreprises répertoriées à ${params.ville}, Mozambique.`,
  }
}

export default function VillePage({ params }: Props) {
  const { ville } = params
  const entreprises = getEntreprisesByVille(ville)

  const villeGradients: Record<string, string> = {
    Maputo: 'from-green-600 to-emerald-800',
    Beira: 'from-blue-600 to-cyan-800',
    Nampula: 'from-orange-500 to-red-700',
    Matola: 'from-purple-600 to-indigo-800',
    Quelimane: 'from-teal-500 to-cyan-700',
  }
  const gradient = villeGradients[ville] || 'from-gray-600 to-gray-800'

  return (
    <div>
      {/* Hero */}
      <div className={`bg-gradient-to-br ${gradient} text-white py-16 px-4`}>
        <div className="max-w-7xl mx-auto">
          <h1 className="text-3xl sm:text-4xl font-bold">{ville}</h1>
          <p className="mt-2 text-white/80 text-lg">{entreprises.length} entreprises répertoriées</p>
        </div>
      </div>

      {/* Content */}
      <CityContent entreprises={entreprises} ville={ville} />
    </div>
  )
}
