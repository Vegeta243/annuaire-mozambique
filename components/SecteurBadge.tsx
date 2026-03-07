import { getSecteurColor } from '@/lib/data'

interface Props {
  secteur: string
  onClick?: () => void
}

export default function SecteurBadge({ secteur, onClick }: Props) {
  const colorClass = getSecteurColor(secteur)

  if (onClick) {
    return (
      <button
        onClick={onClick}
        className={`inline-flex items-center px-2.5 py-1 rounded-full text-xs font-medium ${colorClass} hover:opacity-80 transition-opacity cursor-pointer`}
      >
        {secteur}
      </button>
    )
  }

  return (
    <span className={`inline-flex items-center px-2.5 py-1 rounded-full text-xs font-medium ${colorClass}`}>
      {secteur}
    </span>
  )
}
