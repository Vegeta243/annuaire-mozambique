import Link from 'next/link'
import { getEntreprisesByVille } from '@/lib/data'

interface Props {
  ville: string
}

const villeGradients: Record<string, string> = {
  Maputo: 'from-green-600 to-emerald-800',
  Beira: 'from-blue-600 to-cyan-800',
  Nampula: 'from-orange-500 to-red-700',
  Matola: 'from-purple-600 to-indigo-800',
  Quelimane: 'from-teal-500 to-cyan-700',
}

export default function VilleCard({ ville }: Props) {
  const count = getEntreprisesByVille(ville).length
  const gradient = villeGradients[ville] || 'from-gray-600 to-gray-800'

  return (
    <Link href={`/villes/${encodeURIComponent(ville)}`} className="block group">
      <div
        className={`bg-gradient-to-br ${gradient} rounded-2xl shadow-lg p-8 flex flex-col justify-between min-h-[180px] transition-transform duration-200 group-hover:scale-105`}
      >
        <div>
          <h2 className="text-white font-bold text-2xl">{ville}</h2>
          <p className="text-white/80 mt-1 text-sm">{count} entreprises</p>
        </div>
        <div className="self-end">
          <span className="text-white/90 text-sm font-medium group-hover:underline">
            Explorer →
          </span>
        </div>
      </div>
    </Link>
  )
}
