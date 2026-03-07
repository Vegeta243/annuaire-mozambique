import Link from 'next/link'
import { MapPin, Phone } from 'lucide-react'
import { Entreprise } from '@/types'
import SecteurBadge from './SecteurBadge'

interface Props {
  entreprise: Entreprise
}

export default function EntrepriseCard({ entreprise }: Props) {
  return (
    <Link href={`/entreprises/${entreprise.id}`} className="block group">
      <div className="card-hover bg-white rounded-xl border border-gray-100 shadow-sm hover:shadow-md p-5 flex flex-col gap-3 h-full">
        {/* Top: badge + year */}
        <div className="flex items-start justify-between gap-2">
          <SecteurBadge secteur={entreprise.secteur} />
          <span className="text-xs text-gray-400 whitespace-nowrap mt-1">{entreprise.annee_creation}</span>
        </div>

        {/* Middle: name + city */}
        <div className="flex-1">
          <h3 className="font-bold text-gray-900 text-base leading-tight group-hover:text-green-700 transition-colors line-clamp-2">
            {entreprise.nom}
          </h3>
          <div className="flex items-center gap-1 mt-1.5 text-gray-500">
            <MapPin size={13} className="shrink-0" />
            <span className="text-sm">{entreprise.ville}</span>
          </div>
          <p className="text-sm text-gray-500 mt-2 line-clamp-2 leading-relaxed">
            {entreprise.description}
          </p>
        </div>

        {/* Bottom: phone + CTA */}
        <div className="flex items-center justify-between pt-3 border-t border-gray-100">
          <div className="flex items-center gap-1.5 text-gray-500 text-sm">
            <Phone size={13} className="shrink-0" />
            <span className="truncate max-w-[130px]">{entreprise.telephone}</span>
          </div>
          <span className="text-sm font-medium text-green-600 group-hover:text-green-700 whitespace-nowrap">
            Voir détails →
          </span>
        </div>
      </div>
    </Link>
  )
}
