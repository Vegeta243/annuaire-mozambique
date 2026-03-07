import Link from 'next/link'
import { Province } from '@/types'
import { getEntreprisesByProvince, getRegionColor, getRegionLabel } from '@/lib/data'

interface Props {
  province: Province
}

export default function ProvinceCard({ province }: Props) {
  const count = getEntreprisesByProvince(province.nom).length

  return (
    <Link
      href={`/provinces/${encodeURIComponent(province.nom)}`}
      className="card-hover bg-white rounded-xl border border-gray-200 p-6 flex flex-col gap-3 hover:border-green-300 transition-colors"
    >
      <div className="flex items-start justify-between gap-2">
        <h3 className="font-bold text-gray-900 text-lg leading-tight">{province.nom}</h3>
        <span
          className={`shrink-0 text-xs font-medium px-2 py-1 rounded-full border ${getRegionColor(province.region)}`}
        >
          {getRegionLabel(province.region)}
        </span>
      </div>
      <p className="text-gray-500 text-sm line-clamp-2">{province.description}</p>
      <div className="flex items-center justify-between mt-auto pt-3 border-t border-gray-100">
        <span className="text-sm text-gray-500">Capitale : {province.capitale}</span>
        <span className="font-semibold text-green-700 text-sm">{count} entreprises</span>
      </div>
    </Link>
  )
}
