import Link from 'next/link'
import { Region } from '@/types'
import { getEntreprisesByRegion, getRegionLabel, getProvinces } from '@/lib/data'

interface Props {
  region: Region
}

const regionConfig: Record<Region, { gradient: string; emoji: string; description: string }> = {
  Sul: {
    gradient: 'from-green-600 to-emerald-800',
    emoji: '🌿',
    description: 'Maputo · Gaza · Inhambane — capitale nationale et côte touristique',
  },
  Centro: {
    gradient: 'from-blue-600 to-indigo-800',
    emoji: '⛰️',
    description: 'Sofala · Manica · Tete · Zambézia — mines, agriculture et port de Beira',
  },
  Norte: {
    gradient: 'from-red-600 to-orange-700',
    emoji: '💎',
    description: 'Nampula · Cabo Delgado · Niassa — gaz naturel, rubis et port de Nacala',
  },
}

export default function RegionCard({ region }: Props) {
  const count = getEntreprisesByRegion(region).length
  const provincesCount = getProvinces().filter(p => p.region === region).length
  const config = regionConfig[region]

  return (
    <Link href={`/regions/${region}`} className="card-hover rounded-xl overflow-hidden block">
      <div className={`bg-gradient-to-br ${config.gradient} p-6 text-white`}>
        <div className="text-4xl mb-3">{config.emoji}</div>
        <h3 className="font-bold text-2xl mb-1">{getRegionLabel(region)}</h3>
        <p className="text-white/80 text-sm mb-4 line-clamp-2">{config.description}</p>
        <div className="flex items-center justify-between text-sm">
          <span className="text-white/70">{provincesCount} provinces</span>
          <span className="font-bold text-lg">{count} entreprises</span>
        </div>
      </div>
    </Link>
  )
}
