export type Region = 'Sul' | 'Centro' | 'Norte'

export interface Entreprise {
  id: string
  nom: string
  ville: string
  province: string
  region: Region
  secteur: string
  adresse: string
  telephone: string
  email: string
  site_web: string
  description: string
  taille: string
  annee_creation: number
  employes: string
}

export interface Province {
  nom: string
  capitale: string
  region: Region
  villes: string[]
  description: string
}

export const PROVINCES_DATA: Province[] = [
  { nom: 'Maputo Cidade',    capitale: 'Maputo',              region: 'Sul',    villes: ['Maputo'],                                description: 'Capitale nationale du Mozambique, centre politique, économique et culturel du pays.' },
  { nom: 'Maputo Província', capitale: 'Matola',              region: 'Sul',    villes: ['Matola'],                               description: 'Province industrielle entourant la capitale, abritant Mozal et les grandes zones portuaires.' },
  { nom: 'Gaza',             capitale: 'Xai-Xai',             region: 'Sul',    villes: ['Xai-Xai', 'Chókwè', 'Bilene', 'Chibuto'], description: 'Province agricole du Sud traversée par le fleuve Limpopo, production de riz et de sucre.' },
  { nom: 'Inhambane',        capitale: 'Inhambane',           region: 'Sul',    villes: ['Inhambane', 'Maxixe', 'Vilankulo'],     description: 'Province touristique côtière avec les plages de Tofo, l\'archipel de Bazaruto et la plongée.' },
  { nom: 'Sofala',           capitale: 'Beira',               region: 'Centro', villes: ['Beira'],                                description: 'Province centrale avec le second port du Mozambique, porte d\'entrée de l\'Afrique enclavée.' },
  { nom: 'Manica',           capitale: 'Chimoio',             region: 'Centro', villes: ['Chimoio'],                              description: 'Province minière et agricole du Centre, riche en or, agriculture et forêts.' },
  { nom: 'Tete',             capitale: 'Tete',                region: 'Centro', villes: ['Tete', 'Moatize', 'Songo'],             description: 'Province minière avec les plus grands gisements de charbon d\'Afrique et le barrage de Cahora Bassa.' },
  { nom: 'Zambézia',         capitale: 'Quelimane',           region: 'Centro', villes: ['Quelimane', 'Mocuba'],                  description: 'Province agricole côtière, premier producteur de cajou et d\'huile de palme du Mozambique.' },
  { nom: 'Nampula',          capitale: 'Nampula',             region: 'Norte',  villes: ['Nampula', 'Nacala', 'Angoche', 'Ilha de Moçambique'], description: 'Province la plus peuplée, carrefour commercial du Nord avec le port en eaux profondes de Nacala.' },
  { nom: 'Niassa',           capitale: 'Lichinga',            region: 'Norte',  villes: ['Lichinga', 'Cuamba'],                   description: 'Province la plus grande et la moins dense, avec la réserve nationale du Niassa et le lac Niassa.' },
  { nom: 'Cabo Delgado',     capitale: 'Pemba',               region: 'Norte',  villes: ['Pemba', 'Montepuez'],                   description: 'Province des ressources stratégiques : rubis de Montepuez, gaz naturel offshore et archipel des Quirimbas.' },
]
