import entreprisesData from '@/data/entreprises.json'
import { Entreprise, Province, Region, PROVINCES_DATA } from '@/types'

export const entreprises: Entreprise[] = entreprisesData as Entreprise[]

export const getEntreprisesByVille = (ville: string): Entreprise[] =>
  entreprises.filter(e => e.ville === ville)

export const getEntrepriseById = (id: string): Entreprise | undefined =>
  entreprises.find(e => e.id === id)

export const getVilles = (): string[] =>
  Array.from(new Set(entreprises.map(e => e.ville))).sort()

export const getVillesByProvince = (province: string): string[] =>
  Array.from(new Set(entreprises.filter(e => e.province === province).map(e => e.ville))).sort()

export const getEntreprisesByProvince = (province: string): Entreprise[] =>
  entreprises.filter(e => e.province === province)

export const getEntreprisesByRegion = (region: Region): Entreprise[] =>
  entreprises.filter(e => e.region === region)

export const getProvinces = (): Province[] => PROVINCES_DATA

export const getProvinceByNom = (nom: string): Province | undefined =>
  PROVINCES_DATA.find(p => p.nom === nom)

export const getStats = () => ({
  total: entreprises.length,
  villes: getVilles().length,
  provinces: PROVINCES_DATA.length,
  secteurs: getSecteurs().length,
  grandes: entreprises.filter(e => e.taille === 'Grande entreprise').length,
  pme: entreprises.filter(e => e.taille === 'PME').length,
  petites: entreprises.filter(e => e.taille === 'Petite entreprise').length,
  regions: {
    Sud: getEntreprisesByRegion('Sul').length,
    Centro: getEntreprisesByRegion('Centro').length,
    Norte: getEntreprisesByRegion('Norte').length,
  },
})

export const getSecteurs = (): string[] =>
  Array.from(new Set(entreprises.map(e => e.secteur))).sort()

export const getSecteurColor = (secteur: string): string => {
  const colors: Record<string, string> = {
    'Télécommunications': 'bg-blue-100 text-blue-800',
    'Construction': 'bg-orange-100 text-orange-800',
    'Commerce & Distribution': 'bg-yellow-100 text-yellow-800',
    'Finance & Banque': 'bg-emerald-100 text-emerald-800',
    'Agriculture & Agro-industrie': 'bg-lime-100 text-lime-800',
    'Transport & Logistique': 'bg-cyan-100 text-cyan-800',
    'Hôtellerie & Restauration': 'bg-rose-100 text-rose-800',
    'Santé & Pharmacie': 'bg-red-100 text-red-800',
    'Éducation & Formation': 'bg-purple-100 text-purple-800',
    'Énergie & Pétrole': 'bg-amber-100 text-amber-800',
    'Mines & Ressources naturelles': 'bg-stone-100 text-stone-800',
    'Import/Export': 'bg-teal-100 text-teal-800',
    'Immobilier': 'bg-indigo-100 text-indigo-800',
    'Industrie & Manufacture': 'bg-slate-100 text-slate-800',
    'Services juridiques & Conseil': 'bg-violet-100 text-violet-800',
    'Pêche & Aquaculture': 'bg-sky-100 text-sky-800',
    'Automobile & Mobilité': 'bg-zinc-100 text-zinc-800',
    'Technologies & IT': 'bg-pink-100 text-pink-800',
    'Médias & Communication': 'bg-fuchsia-100 text-fuchsia-800',
    'ONG & International': 'bg-teal-100 text-teal-800',
    'Sécurité': 'bg-neutral-100 text-neutral-800',
  }
  return colors[secteur] || 'bg-gray-100 text-gray-800'
}

export const getRegionLabel = (region: Region): string => {
  const labels: Record<Region, string> = {
    Sul: 'Sud',
    Centro: 'Centre',
    Norte: 'Nord',
  }
  return labels[region]
}

export const getRegionColor = (region: Region): string => {
  const colors: Record<Region, string> = {
    Sul: 'bg-green-100 text-green-800 border-green-300',
    Centro: 'bg-blue-100 text-blue-800 border-blue-300',
    Norte: 'bg-red-100 text-red-800 border-red-300',
  }
  return colors[region] || 'bg-gray-100 text-gray-800 border-gray-300'
}
