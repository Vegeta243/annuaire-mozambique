import type { Metadata } from 'next'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import { MapPin, Phone, Mail, Globe, Users, Calendar, ArrowLeft } from 'lucide-react'
import { entreprises, getEntrepriseById } from '@/lib/data'
import SecteurBadge from '@/components/SecteurBadge'
import EntrepriseCard from '@/components/EntrepriseCard'

interface Props {
  params: { id: string }
}

export async function generateStaticParams() {
  return entreprises.map(e => ({ id: e.id }))
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const entreprise = getEntrepriseById(params.id)
  if (!entreprise) return { title: 'Entreprise introuvable' }
  return {
    title: entreprise.nom,
    description: entreprise.description,
  }
}

export default function EntreprisePage({ params }: Props) {
  const entreprise = getEntrepriseById(params.id)

  if (!entreprise) notFound()

  const related = entreprises
    .filter(
      e =>
        e.id !== entreprise.id &&
        (e.ville === entreprise.ville || e.secteur === entreprise.secteur)
    )
    .slice(0, 3)

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
      {/* Breadcrumb */}
      <nav className="flex items-center gap-2 text-sm text-gray-500 mb-6 flex-wrap">
        <Link href="/" className="hover:text-green-600 transition-colors">Accueil</Link>
        <span>/</span>
        <Link href={`/provinces/${encodeURIComponent(entreprise.province)}`} className="hover:text-green-600 transition-colors">
          {entreprise.province}
        </Link>
        <span>/</span>
        <Link href={`/villes/${encodeURIComponent(entreprise.ville)}`} className="hover:text-green-600 transition-colors">
          {entreprise.ville}
        </Link>
        <span>/</span>
        <span className="text-gray-900 font-medium truncate max-w-[200px]">{entreprise.nom}</span>
      </nav>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Left column (2/3) */}
        <div className="lg:col-span-2 space-y-6">
          {/* Header */}
          <div>
            <div className="flex flex-wrap items-center gap-3 mb-3">
              <SecteurBadge secteur={entreprise.secteur} />
              <span className="text-sm text-gray-500">Fondée en {entreprise.annee_creation}</span>
            </div>
            <h1 className="text-2xl sm:text-3xl font-bold text-gray-900 leading-tight">
              {entreprise.nom}
            </h1>
          </div>

          {/* Description */}
          <div className="bg-white rounded-xl border border-gray-100 p-6">
            <h2 className="font-semibold text-gray-900 mb-3">À propos</h2>
            <p className="text-gray-600 leading-relaxed">{entreprise.description}</p>
          </div>

          {/* Info grid */}
          <div className="bg-white rounded-xl border border-gray-100 p-6">
            <h2 className="font-semibold text-gray-900 mb-4">Informations</h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="flex items-start gap-3">
                <MapPin size={18} className="text-green-600 shrink-0 mt-0.5" />
                <div>
                  <div className="text-xs text-gray-400 mb-0.5">Adresse</div>
                  <div className="text-sm text-gray-700">{entreprise.adresse}</div>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <Phone size={18} className="text-green-600 shrink-0 mt-0.5" />
                <div>
                  <div className="text-xs text-gray-400 mb-0.5">Téléphone</div>
                  <a
                    href={`tel:${entreprise.telephone.replace(/\s/g, '')}`}
                    className="text-sm text-green-600 hover:underline"
                  >
                    {entreprise.telephone}
                  </a>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <Mail size={18} className="text-green-600 shrink-0 mt-0.5" />
                <div>
                  <div className="text-xs text-gray-400 mb-0.5">Email</div>
                  <a
                    href={`mailto:${entreprise.email}`}
                    className="text-sm text-green-600 hover:underline break-all"
                  >
                    {entreprise.email}
                  </a>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <Globe size={18} className="text-green-600 shrink-0 mt-0.5" />
                <div>
                  <div className="text-xs text-gray-400 mb-0.5">Site web</div>
                  <a
                    href={`https://${entreprise.site_web}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-sm text-green-600 hover:underline break-all"
                  >
                    {entreprise.site_web}
                  </a>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <Users size={18} className="text-green-600 shrink-0 mt-0.5" />
                <div>
                  <div className="text-xs text-gray-400 mb-0.5">Taille</div>
                  <div className="text-sm text-gray-700">{entreprise.taille}</div>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <Calendar size={18} className="text-green-600 shrink-0 mt-0.5" />
                <div>
                  <div className="text-xs text-gray-400 mb-0.5">Année de création</div>
                  <div className="text-sm text-gray-700">{entreprise.annee_creation}</div>
                </div>
              </div>
            </div>
          </div>

          {/* Back button */}
          <Link
            href={`/villes/${encodeURIComponent(entreprise.ville)}`}
            className="inline-flex items-center gap-2 text-sm text-gray-600 hover:text-green-600 transition-colors"
          >
            <ArrowLeft size={16} />
            Retour à {entreprise.ville}
          </Link>
        </div>

        {/* Right column (1/3) */}
        <div className="space-y-5">
          {/* Contact card */}
          <div className="bg-white rounded-xl border border-gray-100 p-6">
            <h3 className="font-semibold text-gray-900 mb-4">Contacter</h3>
            <div className="space-y-3">
              <a
                href={`tel:${entreprise.telephone.replace(/\s/g, '')}`}
                className="flex items-center gap-3 w-full px-4 py-3 bg-green-600 text-white rounded-lg hover:bg-green-700 transition-colors text-sm font-medium"
              >
                <Phone size={16} />
                {entreprise.telephone}
              </a>
              <a
                href={`mailto:${entreprise.email}`}
                className="flex items-center gap-3 w-full px-4 py-3 border border-green-600 text-green-600 rounded-lg hover:bg-green-50 transition-colors text-sm font-medium"
              >
                <Mail size={16} />
                Envoyer un email
              </a>
            </div>
          </div>

          {/* Info card */}
          <div className="bg-white rounded-xl border border-gray-100 p-6">
            <h3 className="font-semibold text-gray-900 mb-4">Informations clés</h3>
            <dl className="space-y-3">
              <div>
                <dt className="text-xs text-gray-400">Secteur</dt>
                <dd className="text-sm text-gray-700 mt-0.5">{entreprise.secteur}</dd>
              </div>
              <div>
                <dt className="text-xs text-gray-400">Taille</dt>
                <dd className="text-sm text-gray-700 mt-0.5">{entreprise.taille}</dd>
              </div>
              <div>
                <dt className="text-xs text-gray-400">Employés</dt>
                <dd className="text-sm text-gray-700 mt-0.5">{entreprise.employes}</dd>
              </div>
              <div>
                <dt className="text-xs text-gray-400">Fondée en</dt>
                <dd className="text-sm text-gray-700 mt-0.5">{entreprise.annee_creation}</dd>
              </div>
              <div>
                <dt className="text-xs text-gray-400">Ville</dt>
                <dd className="text-sm text-gray-700 mt-0.5">{entreprise.ville}</dd>
              </div>
              <div>
                <dt className="text-xs text-gray-400">Province</dt>
                <dd className="mt-0.5">
                  <Link
                    href={`/provinces/${encodeURIComponent(entreprise.province)}`}
                    className="text-sm text-green-600 hover:underline"
                  >
                    {entreprise.province}
                  </Link>
                </dd>
              </div>
            </dl>
          </div>
        </div>
      </div>

      {/* Related companies */}
      {related.length > 0 && (
        <section className="mt-14">
          <h2 className="text-xl font-bold text-gray-900 mb-6">
            Autres entreprises à {entreprise.ville} dans {entreprise.secteur}
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {related.map(e => (
              <EntrepriseCard key={e.id} entreprise={e} />
            ))}
          </div>
        </section>
      )}
    </div>
  )
}
