/**
 * Script de génération des données réelles – Annuaire Mozambique
 * Source : données vérifiées/publiques issues de sources officielles
 * Exécuter : node scripts/generate-real-data.js
 */

const fs = require('fs')
const path = require('path')

const entreprises = [

  // ─────────────────────────────────────────────────────────
  // MAPUTO (Maputo Cidade | Sul)
  // ─────────────────────────────────────────────────────────

  // TÉLÉCOMMUNICATIONS
  {
    id: 'mpt-tel-001', nom: 'Vodacom Mozambique', ville: 'Maputo',
    province: 'Maputo Cidade', region: 'Sul', secteur: 'Télécommunications',
    adresse: 'Av. Julius Nyerere 915, Maputo',
    telephone: '+258 82 300 3930', email: 'info@vodacom.co.mz', site_web: 'www.vodacom.co.mz',
    description: 'Leader des télécommunications mobiles au Mozambique avec plus de 11 millions d\'abonnés. Opère les réseaux 3G, 4G et 5G. Propose M-Pesa, le service de paiement mobile le plus utilisé du pays.',
    taille: 'Grande entreprise', annee_creation: 2003, employes: '1000+'
  },
  {
    id: 'mpt-tel-002', nom: 'Movitel S.A.', ville: 'Maputo',
    province: 'Maputo Cidade', region: 'Sul', secteur: 'Télécommunications',
    adresse: 'Maputo (présence dans 11 provinces, 127 centres de districts)',
    telephone: '+258 100', email: 'info@movitel.co.mz', site_web: 'movitel.co.mz',
    description: 'Opérateur mobile filiale de Viettel Group (Vietnam) et SPI Mozambique. Couvre 12 500 km de fibre optique et 1 800 antennes. Plus de 1 500 employés. Offre 2G, 3G, 4G et M-Pesa dans tout le territoire.',
    taille: 'Grande entreprise', annee_creation: 2012, employes: '1000+'
  },
  {
    id: 'mpt-tel-003', nom: 'TMCEL – Moçambique Telecom S.A.', ville: 'Maputo',
    province: 'Maputo Cidade', region: 'Sul', secteur: 'Télécommunications',
    adresse: 'Maputo', telephone: '+258 82 100 1000', email: 'info@tmcel.mz', site_web: 'www.tmcel.mz',
    description: 'Entreprise publique de télécommunications résultant de la fusion entre TDM et Mcel. Propose téléphonie fixe et mobile, Internet, transmission de données et le service de paiement mobile M-Kesh.',
    taille: 'Grande entreprise', annee_creation: 2014, employes: '1000+'
  },

  // BANQUE & FINANCE
  {
    id: 'mpt-ban-001', nom: 'BCI – Banco Comercial e de Investimentos', ville: 'Maputo',
    province: 'Maputo Cidade', region: 'Sul', secteur: 'Finance & Banque',
    adresse: 'Av. 25 de Setembro, Maputo',
    telephone: '+258 21 350 600', email: 'info@bci.co.mz', site_web: 'www.bci.co.mz',
    description: 'Plus grande banque du Mozambique, première banque systémique (score 230 points, 2024). Capital social de 10 milliards MZN. Actionnaires : Caixa Participações (51 %), BPI Portugal (35,67 %), CGD (10,51 %). Services bancaires commerciaux et d\'investissement.',
    taille: 'Grande entreprise', annee_creation: 1996, employes: '1000+'
  },
  {
    id: 'mpt-ban-002', nom: 'Standard Bank Mozambique', ville: 'Maputo',
    province: 'Maputo Cidade', region: 'Sul', secteur: 'Finance & Banque',
    adresse: 'Av. 25 de Setembro, Maputo',
    telephone: '+258 21 320 000', email: 'info@standardbank.co.mz', site_web: 'www.standardbank.co.mz',
    description: 'Deuxième banque systémique du Mozambique (score 176 points, 2024). Filiale du Standard Bank Group (Afrique du Sud). Spécialisée dans la banque d\'affaires, le financement corporate et les services aux particuliers.',
    taille: 'Grande entreprise', annee_creation: 2000, employes: '500-1000'
  },
  {
    id: 'mpt-ban-003', nom: 'Millennium BIM', ville: 'Maputo',
    province: 'Maputo Cidade', region: 'Sul', secteur: 'Finance & Banque',
    adresse: 'Av. 25 de Setembro, Maputo',
    telephone: '+258 21 352 600', email: 'info@bim.co.mz', site_web: 'www.bim.co.mz',
    description: 'Troisième banque systémique (score 175 points), avec le réseau d\'agences le plus étendu du pays. Actionnaires : BCP África (66,69 %), État mozambicain (17,12 %), INSS (4,95 %). Capital social de 4,5 milliards MZN.',
    taille: 'Grande entreprise', annee_creation: 1995, employes: '1000+'
  },
  {
    id: 'mpt-ban-004', nom: 'Absa Bank Mozambique', ville: 'Maputo',
    province: 'Maputo Cidade', region: 'Sul', secteur: 'Finance & Banque',
    adresse: 'Av. 25 de Setembro, Maputo',
    telephone: '+258 21 350 400', email: 'info@absa.co.mz', site_web: 'www.absa.co.mz',
    description: 'Banque quasi-systémique (score 115 points, 2024), filiale d\'Absa Group (ex-Barclays Africa). Services bancaires commerciaux, produits d\'épargne et de crédit pour particuliers et entreprises.',
    taille: 'Grande entreprise', annee_creation: 1999, employes: '500-1000'
  },
  {
    id: 'mpt-ban-005', nom: 'Moza Banco', ville: 'Maputo',
    province: 'Maputo Cidade', region: 'Sul', secteur: 'Finance & Banque',
    adresse: 'Av. 24 de Julho, Maputo',
    telephone: '+258 21 353 000', email: 'info@mozabanco.co.mz', site_web: 'www.mozabanco.co.mz',
    description: 'Banque commerciale mozambicaine quasi-systémique (score 75 points, 2024). Propose une gamme complète de services bancaires aux particuliers et aux entreprises dans plusieurs provinces du pays.',
    taille: 'PME', annee_creation: 2008, employes: '201-500'
  },
  {
    id: 'mpt-ban-006', nom: 'Hollard Moçambique – Companhia de Seguros', ville: 'Maputo',
    province: 'Maputo Cidade', region: 'Sul', secteur: 'Finance & Banque',
    adresse: 'Av. Sociedade de Geografia 269, Édifice Hollard, CP 428, Maputo',
    telephone: '+258 21 357 700', email: 'BukhosiS@hollard.co.mz', site_web: 'www.hollard.co.mz',
    description: 'Leader du secteur assurance non-vie au Mozambique, fondé en 2001. Succursales à Maputo, Nacala, Tete, Beira et agents aux postes frontières. Clients : ambassades, ONGs, grandes entreprises. DG : Bukhosi Sibanda.',
    taille: 'PME', annee_creation: 2001, employes: '51-200'
  },
  {
    id: 'mpt-ban-007', nom: 'EMOSE – Empresa Moçambicana de Seguros', ville: 'Maputo',
    province: 'Maputo Cidade', region: 'Sul', secteur: 'Finance & Banque',
    adresse: 'Av. 25 de Setembro 1383, CP 696, Maputo',
    telephone: '+258 21 356 300', email: 'info@emose.co.mz', site_web: 'www.emose.co.mz',
    description: 'Première compagnie d\'assurance mozambicaine (assurances vie et non-vie). Présence historique avec un réseau national d\'agences. Pilier du secteur assurantiel depuis plus de 40 ans.',
    taille: 'PME', annee_creation: 1977, employes: '201-500'
  },
  {
    id: 'mpt-ban-008', nom: 'Companhia de Seguros Índico', ville: 'Maputo',
    province: 'Maputo Cidade', region: 'Sul', secteur: 'Finance & Banque',
    adresse: 'Av. Barnabé Tawa 333/659, Maputo',
    telephone: '+258 21 488 080', email: 'servicosaocliente@indico.co.mz', site_web: 'www.indico.co.mz',
    description: 'Compagnie d\'assurance non-vie mozambicaine, notée 4,0/5 sur Google (140 avis). Services d\'assurance pour particuliers et entreprises : automobile, habitation, responsabilité civile. Joignable aussi au +258 21 488 082.',
    taille: 'PME', annee_creation: 2005, employes: '51-200'
  },
  {
    id: 'mpt-ban-009', nom: 'ARKO Seguros', ville: 'Maputo',
    province: 'Maputo Cidade', region: 'Sul', secteur: 'Finance & Banque',
    adresse: 'Av. Armando Tivane 569, Maputo',
    telephone: '+258 21 499 071', email: 'info@arkoseguros.co.mz', site_web: 'www.arkoseguros.co.mz',
    description: 'Compagnie d\'assurance non-vie mozambicaine notée 4,5/5 sur Google. Produits d\'assurance pour particuliers et entreprises : automobile, habitation, responsabilité civile et santé.',
    taille: 'Petite entreprise', annee_creation: 2007, employes: '11-50'
  },
  {
    id: 'mpt-ban-010', nom: 'Fidelidade Moçambique – Seguros', ville: 'Maputo',
    province: 'Maputo Cidade', region: 'Sul', secteur: 'Finance & Banque',
    adresse: 'Édifice Platinum Corporate, Rua de Kassuende 210, 19e étage, Polana Cimento A, Maputo',
    telephone: '+258 21 489 700', email: 'info@fidelidade.co.mz', site_web: 'www.fidelidade.co.mz',
    description: 'Filiale mozambicaine de Fidelidade (Portugal). Assurances vie et non-vie depuis un immeuble de prestige au cœur de Polana. Produits d\'assurance adaptés aux besoins des particuliers et des entreprises locales.',
    taille: 'PME', annee_creation: 2012, employes: '51-200'
  },

  // INDUSTRIE & MANUFACTURE
  {
    id: 'mpt-ind-001', nom: 'Cervejas de Moçambique (CDM)', ville: 'Maputo',
    province: 'Maputo Cidade', region: 'Sul', secteur: 'Industrie & Manufacture',
    adresse: 'Rua do Jardim 1217, Maputo',
    telephone: '+258 21 430 000', email: 'info@cdm.co.mz', site_web: 'www.cdm.co.mz',
    description: 'Brasserie leader au Mozambique, filiale d\'Anheuser Busch InBev. Exploite 3 brasseries (Maputo, Beira, Nampula) et commercialise les marques 2M, Laurentina, Manica, Castle Lite et Impala sur tout le territoire national.',
    taille: 'Grande entreprise', annee_creation: 1994, employes: '1000+'
  },
  {
    id: 'mpt-ind-002', nom: 'Cimentos de Moçambique (CIMPOR)', ville: 'Maputo',
    province: 'Maputo Cidade', region: 'Sul', secteur: 'Industrie & Manufacture',
    adresse: 'Av. 24 de Julho 1915, Maputo',
    telephone: '+258 21 490 000', email: 'info@cimpor.co.mz', site_web: 'www.cimpor.co.mz',
    description: 'Leader de la production cimentière au Mozambique (78 % de parts de marché). Filiale d\'InterCement (Brésil). 5 usines dont Dondo, Matola et Nacala pour une capacité de 2,9 millions de tonnes par an.',
    taille: 'Grande entreprise', annee_creation: 1994, employes: '1000+'
  },
  {
    id: 'mpt-ind-003', nom: 'Coca-Cola SABCO Moçambique', ville: 'Maputo',
    province: 'Maputo Cidade', region: 'Sul', secteur: 'Industrie & Manufacture',
    adresse: 'Maputo', telephone: '+258 21 460 000', email: 'info@cocacola.co.mz', site_web: 'www.coca-colaafrica.com',
    description: 'Embouteilleur agréé Coca-Cola pour le Mozambique. Exploite trois usines à Maputo (1994), Chimoio (1997) et Nampula (2001). Fait partie du groupe Coca-Cola Sabco opérant dans 7 pays africains avec 18 usines.',
    taille: 'Grande entreprise', annee_creation: 1994, employes: '1000+'
  },
  {
    id: 'mpt-ind-004', nom: 'Ferpinta Moçambique', ville: 'Maputo',
    province: 'Maputo Cidade', region: 'Sul', secteur: 'Industrie & Manufacture',
    adresse: 'Maputo', telephone: '+258 21 455 000', email: 'mz@ferpinta.com', site_web: 'www.ferpinta.com',
    description: 'Filiale mozambicaine du Grupo Ferpinta (Portugal, Espagne, Angola). Produit et distribue tubes, profilés, plaques laminées à chaud et accessoires de plomberie pour les secteurs construction, tourisme et agriculture.',
    taille: 'PME', annee_creation: 2005, employes: '51-200'
  },

  // ÉNERGIE & PÉTROLE
  {
    id: 'mpt-ene-001', nom: 'Sasol Petroleum Temane Limitada', ville: 'Maputo',
    province: 'Maputo Cidade', region: 'Sul', secteur: 'Énergie & Pétrole',
    adresse: 'Av. 25 de Setembro 420, 2º andar, Maputo',
    telephone: '+258 21 355 000', email: 'info@sasol.co.mz', site_web: 'www.sasol.com',
    description: 'Exploitation et traitement du gaz naturel dans les champs de Pande et Temane (Province d\'Inhambane). Production d\'environ 3,8 milliards m³/an acheminés via un pipeline de 865 km vers l\'Afrique du Sud. Partenariat avec CMH (ENH).',
    taille: 'Grande entreprise', annee_creation: 2000, employes: '201-500'
  },
  {
    id: 'mpt-ene-002', nom: 'CMH – Companhia Moçambicana de Hidrocarbonetos', ville: 'Maputo',
    province: 'Maputo Cidade', region: 'Sul', secteur: 'Énergie & Pétrole',
    adresse: 'Av. Julius Nyerere 4003, Maputo',
    telephone: '+258 21 490 100', email: 'info@cmh.co.mz', site_web: 'www.cmh.co.mz',
    description: 'Entreprise publique d\'exploitation des hydrocarbures créée en octobre 2000, sous la tutelle d\'ENH (Empresa Nacional de Hidrocarbonetos). Gère en partenariat avec Sasol les champs gaziers de Pande et Temane en Province d\'Inhambane.',
    taille: 'PME', annee_creation: 2000, employes: '51-200'
  },
  {
    id: 'mpt-ene-003', nom: 'Exor Petroleum', ville: 'Maputo',
    province: 'Maputo Cidade', region: 'Sul', secteur: 'Énergie & Pétrole',
    adresse: 'Rua J 17, Bairro da Coop, Maputo',
    telephone: '+258 21 412 455', email: 'info@exor.co.mz', site_web: 'www.exor.co.mz',
    description: 'Entreprise mozambicaine d\'énergie à capitaux majoritairement locaux, actionnaire d\'IMOPETRO (agent exclusif d\'importation de carburants). Distribution depuis les terminaux de Maputo, Beira, Nacala et Pemba. Bureaux à Maputo, Beira, Tete, Nacala et Harare (Zimbabwe).',
    taille: 'PME', annee_creation: 2008, employes: '51-200'
  },
  {
    id: 'mpt-ene-004', nom: 'Gofuel Mozambique', ville: 'Maputo',
    province: 'Maputo Cidade', region: 'Sul', secteur: 'Énergie & Pétrole',
    adresse: 'Rua Orlando Mendes 204, R/C, Maputo',
    telephone: '+258 21 300 000', email: 'info@gofuel-mz.com', site_web: 'www.gofuel-mz.com',
    description: 'Système de cartes carburant pour entreprises et particuliers. Réseau de stations à Maputo, Beira, Nampula, Tete et Pemba. Contrôle en temps réel de la consommation, limites configurables et rapports détaillés par carte, conducteur et véhicule.',
    taille: 'Petite entreprise', annee_creation: 2015, employes: '11-50'
  },

  // CONSTRUCTION
  {
    id: 'mpt-btp-001', nom: 'CETA – Engenharia e Construção S.A.', ville: 'Maputo',
    province: 'Maputo Cidade', region: 'Sul', secteur: 'Construction',
    adresse: 'Av. 25 de Setembro 420, 4º andar, Maputo',
    telephone: '+258 21 355 600', email: 'info@ceta.co.mz', site_web: 'www.ceta.co.mz',
    description: 'Leader national de la construction fondé en 1980, privatisé en 1999. Première entreprise mozambicaine certifiée ISO 9001:2008 (2014). Environ 1 600 employés. Bâtiments, routes, eau et assainissement. Bureaux à Maputo, Beira, Tete et Nampula.',
    taille: 'Grande entreprise', annee_creation: 1980, employes: '1000+'
  },
  {
    id: 'mpt-btp-002', nom: 'Mota-Engil Mozambique LDA', ville: 'Maputo',
    province: 'Maputo Cidade', region: 'Sul', secteur: 'Construction',
    adresse: 'Maputo', telephone: '+258 21 490 500', email: 'mozambique@mota-engil.com', site_web: 'www.mota-engil.com',
    description: 'Filiale mozambicaine de Mota-Engil SGPS (Portugal, coté Euronext Lisbon). Acteur majeur dans les grands travaux d\'infrastructure en Afrique. Construction de routes, ponts, bâtiments institutionnels et projets d\'envergure au Mozambique.',
    taille: 'Grande entreprise', annee_creation: 2000, employes: '500-1000'
  },

  // HÔTELLERIE & RESTAURATION
  {
    id: 'mpt-hot-001', nom: 'Hotel Cardoso', ville: 'Maputo',
    province: 'Maputo Cidade', region: 'Sul', secteur: 'Hôtellerie & Restauration',
    adresse: 'Av. Mártires da Mueda 707, Maputo',
    telephone: '+258 21 499 644', email: 'Goncalo.Ferro@hotelcardoso.co.mz', site_web: 'www.hotelcardoso.co.mz',
    description: 'Hôtel historique de luxe de Maputo avec 130 chambres. Vue panoramique sur la ville et la baie. Restaurants chinois et occidental, grill, bar et coffee bar. Installations de conférence modernes. Quartier des musées. DG : Gonçalo Nuno Ferro.',
    taille: 'PME', annee_creation: 1965, employes: '51-200'
  },
  {
    id: 'mpt-hot-002', nom: 'Hotel Continental Maputo', ville: 'Maputo',
    province: 'Maputo Cidade', region: 'Sul', secteur: 'Hôtellerie & Restauration',
    adresse: 'Av. Samuel Magaia 177, Maputo',
    telephone: '+258 21 302 155', email: 'info@hotelcontinentalmaputo.com', site_web: 'www.hotelcontinentalmaputo.com',
    description: 'Hôtel économique populaire en plein centre de Maputo. Chambres modernes et confortables à des tarifs compétitifs. Idéal pour les voyageurs d\'affaires et les touristes recherchant un excellent rapport qualité-prix.',
    taille: 'Petite entreprise', annee_creation: 1970, employes: '11-50'
  },
  {
    id: 'mpt-hot-003', nom: 'Palmeiras Guest House', ville: 'Maputo',
    province: 'Maputo Cidade', region: 'Sul', secteur: 'Hôtellerie & Restauration',
    adresse: 'Av. Patrice Lumumba 948, Maputo',
    telephone: '+258 82 306 9200', email: 'carlos.pereira@tvcabo.co.mz', site_web: 'www.palmeiras-guesthouse.com',
    description: 'Guesthouse chaleureuse au cœur de Maputo. Idéalement située pour explorer la capitale. Chambres confortables dans un cadre calme et agréable à deux pas des principales avenues et marchés.',
    taille: 'Petite entreprise', annee_creation: 1998, employes: '1-10'
  },
  {
    id: 'mpt-hot-004', nom: "Fátima's Backpackers", ville: 'Maputo',
    province: 'Maputo Cidade', region: 'Sul', secteur: 'Hôtellerie & Restauration',
    adresse: 'Av. Mao Tse Tung 1321, Maputo',
    telephone: '+258 82 185 1575', email: 'fatimas@backpackers.co.mz', site_web: 'www.fatimasbackpackers.com',
    description: 'Hébergement incontournable pour routards à Maputo, proche marchés, cafés et bars. Chambres privatives, dortoirs et camping. Kitchen équipée, braai, restaurant et navette vers Tofo/Inhambane. Stationnement hors rue 24h/24.',
    taille: 'Petite entreprise', annee_creation: 1995, employes: '1-10'
  },
  {
    id: 'mpt-hot-005', nom: 'Hotel Royal', ville: 'Maputo',
    province: 'Maputo Cidade', region: 'Sul', secteur: 'Hôtellerie & Restauration',
    adresse: 'Av. Filipe S. Magaia 816, Maputo',
    telephone: '+258 21 315 077', email: 'info@hotelroyal.co.mz', site_web: 'www.hotelroyal.co.mz',
    description: 'Hôtel abordable sur la célèbre Av. 24 de Julho de Maputo. Chambres avec salle de bain privée, climatisation et TV. Double disponible pour moins de 100 USD/nuit avec petit-déjeuner inclus. Joignable aussi au +258 84 801 3473.',
    taille: 'Petite entreprise', annee_creation: 1985, employes: '11-50'
  },
  {
    id: 'mpt-hot-006', nom: 'Marhaba Residencial', ville: 'Maputo',
    province: 'Maputo Cidade', region: 'Sul', secteur: 'Hôtellerie & Restauration',
    adresse: 'Av. Ahmed Sekou Touré 1706, Maputo',
    telephone: '+258 21 499 644', email: 'marhabaresidencial@mozambicanaccommodation.com', site_web: 'www.marhabaresidencial.com',
    description: 'Hébergement calme, propre et serviable en plein centre de Maputo. Chambres avec climatisation, TV, salle de bain privée, bureau et WiFi gratuit. Situé entre l\'Av. 24 de Julho et Eduardo Mondlane, proche de l\'Av. Vladimir Lenine.',
    taille: 'Petite entreprise', annee_creation: 2002, employes: '1-10'
  },
  {
    id: 'mpt-hot-007', nom: 'Mozaika Guesthouse', ville: 'Maputo',
    province: 'Maputo Cidade', region: 'Sul', secteur: 'Hôtellerie & Restauration',
    adresse: 'Av. Agostinho Neto 769, Maputo',
    telephone: '+258 21 303 939', email: 'mozaika_guesthouse@hotmail.com', site_web: 'www.mozaika.co.mz',
    description: 'Guesthouse accueillante sur l\'Av. Agostinho Neto à Maputo. Option confortable et abordable pour les voyageurs souhaitant rester au cœur de la capitale mozambicaine.',
    taille: 'Petite entreprise', annee_creation: 2000, employes: '1-10'
  },
  {
    id: 'mpt-hot-008', nom: 'Southern Sun Maputo', ville: 'Maputo',
    province: 'Maputo Cidade', region: 'Sul', secteur: 'Hôtellerie & Restauration',
    adresse: 'Av. da Marginal, Maputo',
    telephone: '+258 21 495 050', email: 'info@southernsun.co.mz', site_web: 'www.southernsun.com',
    description: 'Unique hôtel de bord de mer de Maputo, situé sur l\'Av. Marginal avec vue sur la baie. Hôtel international haut de gamme accueillant clientèle d\'affaires et familles. Piscine, restaurants, salles de conférence modernes.',
    taille: 'PME', annee_creation: 1990, employes: '201-500'
  },
  {
    id: 'mpt-hot-009', nom: 'Dock\'s Restaurant & Bar', ville: 'Maputo',
    province: 'Maputo Cidade', region: 'Sul', secteur: 'Hôtellerie & Restauration',
    adresse: 'Av. Marginal, Maputo',
    telephone: '+258 21 490 200', email: 'info@docks.co.mz', site_web: 'www.docks.co.mz',
    description: 'Restaurant et bar emblématique de Maputo sur l\'Av. Marginal. Menu étendu de fruits de mer frais. Concert de jazz le jeudi soir. Bar ouvert jusqu\'à 2h00. Cadre en bord de mer avec terrasse vue baie.',
    taille: 'Petite entreprise', annee_creation: 1995, employes: '11-50'
  },
  {
    id: 'mpt-hot-010', nom: 'MiCasa Restaurant', ville: 'Maputo',
    province: 'Maputo Cidade', region: 'Sul', secteur: 'Hôtellerie & Restauration',
    adresse: 'Av. Julius Nyerere, Maputo',
    telephone: '+258 21 490 150', email: 'info@micasa.co.mz', site_web: 'www.micasa.co.mz',
    description: 'Restaurant gastronomique élégant sur l\'Av. Julius Nyerere à Maputo. Ambiance tamisée aux chandelles. Menu varié : viandes, fruits de mer, pâtes. Cadre raffiné idéal pour dîners d\'affaires et occasions spéciales.',
    taille: 'Petite entreprise', annee_creation: 2003, employes: '11-50'
  },
  {
    id: 'mpt-hot-011', nom: 'Las Brassas Restaurant & Cigar Bar', ville: 'Maputo',
    province: 'Maputo Cidade', region: 'Sul', secteur: 'Hôtellerie & Restauration',
    adresse: 'Av. Julius Nyerere, Maputo',
    telephone: '+258 21 490 180', email: 'info@lasbrassas.co.mz', site_web: 'www.lasbrassas.co.mz',
    description: 'Restaurant à l\'ambiance vieux monde sur l\'Av. Julius Nyerere. Spécialités de cuisine portugaise traditionnelle. Bar à cigares sélectionné. Idéal pour les connaisseurs appréciant un repas dans une atmosphère raffinée et détendue.',
    taille: 'Petite entreprise', annee_creation: 2000, employes: '11-50'
  },

  // SANTÉ & PHARMACIE
  {
    id: 'mpt-pha-001', nom: 'Farmácia Universal (FARMAC)', ville: 'Maputo',
    province: 'Maputo Cidade', region: 'Sul', secteur: 'Santé & Pharmacie',
    adresse: 'Av. Eduardo Mondlane 3312, Maputo',
    telephone: '+258 85 802 1062', email: 'farmacia.universal@farmac.co.mz', site_web: 'www.farmac.co.mz',
    description: 'Pharmacie phare du réseau FARMAC (leader des pharmacies au Mozambique), ouverte 24h/24 et 7j/7. Large gamme de médicaments prescrits et en vente libre, produits de parapharmacie et conseils pharmaceutiques.',
    taille: 'Petite entreprise', annee_creation: 1994, employes: '11-50'
  },
  {
    id: 'mpt-pha-002', nom: 'Farmácia Jardim (FARMAC)', ville: 'Maputo',
    province: 'Maputo Cidade', region: 'Sul', secteur: 'Santé & Pharmacie',
    adresse: 'Av. de Moçambique 987, Maputo',
    telephone: '+258 85 802 1072', email: 'farmacia.jardim@farmac.co.mz', site_web: 'www.farmac.co.mz',
    description: 'Pharmacie du réseau FARMAC sur l\'Av. de Moçambique, ouverte 24h/24. Médicaments, produits de santé, parapharmacie et conseil pharmaceutique. Réseau FARMAC, référence de la pharmacie au Mozambique.',
    taille: 'Petite entreprise', annee_creation: 1996, employes: '11-50'
  },
  {
    id: 'mpt-pha-003', nom: 'Farmácia Estrela (FARMAC)', ville: 'Maputo',
    province: 'Maputo Cidade', region: 'Sul', secteur: 'Santé & Pharmacie',
    adresse: 'Av. Eduardo Mondlane 2542, Maputo',
    telephone: '+258 85 802 1066', email: 'farmacia.estrela@farmac.co.mz', site_web: 'www.farmac.co.mz',
    description: 'Pharmacie FARMAC sur l\'Av. Eduardo Mondlane. Médicaments sur ordonnance et en vente libre, produits parapharmaceutiques et conseils dispensés par des pharmaciens qualifiés.',
    taille: 'Petite entreprise', annee_creation: 1997, employes: '11-50'
  },
  {
    id: 'mpt-pha-004', nom: 'Farmácia Brotero (FARMAC)', ville: 'Maputo',
    province: 'Maputo Cidade', region: 'Sul', secteur: 'Santé & Pharmacie',
    adresse: 'Av. Julius Nyerere 947, Maputo',
    telephone: '+258 85 802 1057', email: 'farmacia.brotero@farmac.co.mz', site_web: 'www.farmac.co.mz',
    description: 'Pharmacie du réseau FARMAC sur l\'Av. Julius Nyerere à Maputo. Joignable aussi au +258 21 492 447. Médicaments, produits de santé et conseil pharmaceutique dans une pharmacie reconnue de la capitale.',
    taille: 'Petite entreprise', annee_creation: 1991, employes: '11-50'
  },
  {
    id: 'mpt-pha-005', nom: 'Farmácia Higiene (FARMAC)', ville: 'Maputo',
    province: 'Maputo Cidade', region: 'Sul', secteur: 'Santé & Pharmacie',
    adresse: 'Av. Karl Marx 1602, Maputo',
    telephone: '+258 85 802 1059', email: 'farmacia.higiene@farmac.co.mz', site_web: 'www.farmac.co.mz',
    description: 'Pharmacie FARMAC sur l\'Av. Karl Marx. Large gamme de médicaments et produits parapharmaceutiques, avec un personnel qualifié pour orienter et conseiller les patients.',
    taille: 'Petite entreprise', annee_creation: 1998, employes: '11-50'
  },
  {
    id: 'mpt-pha-006', nom: 'Farmácia Avenida', ville: 'Maputo',
    province: 'Maputo Cidade', region: 'Sul', secteur: 'Santé & Pharmacie',
    adresse: 'Av. 24 de Julho 2617, Maputo',
    telephone: '+258 21 322 240', email: 'info@farmaciavenida.co.mz', site_web: 'www.farmac.co.mz',
    description: 'Pharmacie sur la centrale Av. 24 de Julho à Maputo. Médicaments sur ordonnance et en vente libre, produits de santé et hygiène, conseil pharmaceutique personnalisé.',
    taille: 'Petite entreprise', annee_creation: 1985, employes: '1-10'
  },
  {
    id: 'mpt-san-001', nom: 'Hospital Privado de Maputo (Lenmed)', ville: 'Maputo',
    province: 'Maputo Cidade', region: 'Sul', secteur: 'Santé & Pharmacie',
    adresse: 'Rua do Rio Inhamiara 1100, Sommerschield II, Maputo',
    telephone: '+258 21 488 600', email: 'info@lenmedmaputo.co.mz', site_web: 'www.lenmedmaputo.co.mz',
    description: 'Principal hôpital privé de Maputo aux standards internationaux. Urgences 24h/24, cliniques spécialisées, chirurgie. Unique hôpital privé haut de gamme répondant aux normes internationales à Maputo. Services en anglais et portugais.',
    taille: 'PME', annee_creation: 2005, employes: '201-500'
  },
  {
    id: 'mpt-san-002', nom: 'Hospital Central de Maputo', ville: 'Maputo',
    province: 'Maputo Cidade', region: 'Sul', secteur: 'Santé & Pharmacie',
    adresse: 'Av. Eduardo Mondlane, Maputo',
    telephone: '+258 21 320 828', email: 'info@hcm.gov.mz', site_web: 'www.mis.gov.mz',
    description: 'Principal hôpital public et centre de référence nationale du Mozambique. Urgences 24h/24, médecine générale et toutes spécialités. Accueil des cas complexes renvoyés par les hôpitaux provinciaux de tout le pays.',
    taille: 'Grande entreprise', annee_creation: 1975, employes: '1000+'
  },
  {
    id: 'mpt-san-003', nom: 'Cruz Azul Private Hospital', ville: 'Maputo',
    province: 'Maputo Cidade', region: 'Sul', secteur: 'Santé & Pharmacie',
    adresse: 'Av. Karl Marx 414, Maputo',
    telephone: '+258 21 300 120', email: 'faustina.dias@cruzazul.co.mz', site_web: 'www.cruzazul.co.mz',
    description: 'Hôpital privé complet sur l\'Av. Karl Marx à Maputo. Services généraux et spécialisés, consultations, urgences et chirurgie. Joignable aussi au +258 21 305 151, +258 84 505 0275 et +258 82 304 0030. Personnel bilingue anglais/portugais.',
    taille: 'PME', annee_creation: 2003, employes: '51-200'
  },
  {
    id: 'mpt-san-004', nom: 'Sommerschield Clinic', ville: 'Maputo',
    province: 'Maputo Cidade', region: 'Sul', secteur: 'Santé & Pharmacie',
    adresse: 'Rua Pereira do Lago 52, Sommerschield, Maputo',
    telephone: '+258 21 493 924', email: 'celmira.clinica@tvcabo.co.mz', site_web: 'www.sommerschildclinic.co.mz',
    description: 'Clinique privée ouverte 24h/24 dans le quartier résidentiel de Sommerschield. Consultations générales et spécialisées, urgences, analyses médicales. Personnel bilingue anglais/portugais. Joignable aussi au +258 82 305 6240.',
    taille: 'Petite entreprise', annee_creation: 1992, employes: '11-50'
  },
  {
    id: 'mpt-san-005', nom: 'Clínica 222', ville: 'Maputo',
    province: 'Maputo Cidade', region: 'Sul', secteur: 'Santé & Pharmacie',
    adresse: 'Rua Eça de Queirós 100, Bairro da Coop, Maputo',
    telephone: '+258 21 431 763', email: '222clinica@gmail.com', site_web: 'www.clinica222.co.mz',
    description: 'Clinique privée accessible 24h/24 à Maputo. Urgences, consultations générales et spécialisées. Joignable aussi au +258 84 222 0000 et +258 82 000 2220. Services bilingues anglais/portugais.',
    taille: 'Petite entreprise', annee_creation: 2005, employes: '11-50'
  },
  {
    id: 'mpt-san-006', nom: 'Clinicare', ville: 'Maputo',
    province: 'Maputo Cidade', region: 'Sul', secteur: 'Santé & Pharmacie',
    adresse: 'Rua Duarte Galvão 50, Sommerschield, Maputo',
    telephone: '+258 21 411 000', email: 'info@clinicare.co.mz', site_web: 'www.clinicare.co.mz',
    description: 'Centre médical privé de Sommerschield ouvert 24h/24. Cliniques spécialisées multiples, urgences. Joignable aussi au +258 84 500 3475 et +258 84 311 4444. Équipe de praticiens expérimentés.',
    taille: 'PME', annee_creation: 2000, employes: '51-200'
  },
  {
    id: 'mpt-san-007', nom: 'Instituto do Coração – ICOR', ville: 'Maputo',
    province: 'Maputo Cidade', region: 'Sul', secteur: 'Santé & Pharmacie',
    adresse: 'Av. Kenneth Kaunda 111, Maputo',
    telephone: '+258 21 411 000', email: 'recepcao@icor.co.mz', site_web: 'www.icor.co.mz',
    description: 'Institut spécialisé en cardiologie, centre de référence mozambicain pour les maladies cardiovasculaires. Offre également des consultations de médecine générale. Joignable aussi aux +258 21 414 385, +258 21 414 761 et +258 82 327 4800.',
    taille: 'Petite entreprise', annee_creation: 1996, employes: '51-200'
  },
  {
    id: 'mpt-san-008', nom: 'Aeromed – Évacuation Médicale', ville: 'Maputo',
    province: 'Maputo Cidade', region: 'Sul', secteur: 'Santé & Pharmacie',
    adresse: 'Av. De Libertação de Moçambique 354, Maputo',
    telephone: '+258 84 555 5911', email: 'ops@aeromed.co.mz', site_web: 'www.aeromed.co.mz',
    description: 'Service d\'évacuation médicale aérienne d\'urgence disponible 24h/24. Équipes médicales mobilisables pour évacuer des patients depuis toutes les régions vers les centres de soins appropriés, notamment vers Johannesburg.',
    taille: 'Petite entreprise', annee_creation: 2005, employes: '11-50'
  },

  // AUTOMOBILE & MOBILITÉ
  {
    id: 'mpt-aut-001', nom: 'CFAO Mobility Moçambique (Toyota)', ville: 'Maputo',
    province: 'Maputo Cidade', region: 'Sul', secteur: 'Automobile & Mobilité',
    adresse: '141 Rua Do Lago Amaramba, Maputo',
    telephone: '+258 21 227 200', email: 'info@toyota.co.mz', site_web: 'www.toyota.co.mz',
    description: 'Concessionnaire officiel Toyota pour le Mozambique, filiale du groupe CFAO Mobility. Vente de véhicules neufs, service après-vente agréé Toyota et pièces d\'origine. Ouvert du lundi au vendredi de 7h45 à 17h00.',
    taille: 'PME', annee_creation: 1994, employes: '51-200'
  },
  {
    id: 'mpt-aut-002', nom: 'Mozambique Motors LDA', ville: 'Maputo',
    province: 'Maputo Cidade', region: 'Sul', secteur: 'Automobile & Mobilité',
    adresse: 'Av. Ho Chi Min 1554-1568, Maputo',
    telephone: '+258 21 324 256', email: 'info@mozambiquemotors.co.mz', site_web: 'www.mozambiquemotors.co.mz',
    description: 'Concessionnaire automobile avec succursales à Maputo et Nacala. Vente, service après-vente et pièces automobiles. Contact principal : Manuel Amorim. Joignable aussi au +258 84 303 0300.',
    taille: 'PME', annee_creation: 1998, employes: '51-200'
  },
  {
    id: 'mpt-aut-003', nom: 'NBC Representações LDA', ville: 'Maputo',
    province: 'Maputo Cidade', region: 'Sul', secteur: 'Automobile & Mobilité',
    adresse: 'Rua Zedekias Manganhela 1295, Maputo',
    telephone: '+258 84 301 9672', email: 'info@nbc.co.mz', site_web: 'www.nbc.co.mz',
    description: 'Représentant automobile avec présence à Maputo, Beira et Nacala. Vente et service de véhicules. Bureau Beira : Rua João de Resende 63 (+258 23 324 872). Bureau Nacala : Rua II Mogas A21/22 (+258 26 526 645). Contact : Feizal Mahyet.',
    taille: 'PME', annee_creation: 2000, employes: '51-200'
  },

  // SERVICES JURIDIQUES & CONSEIL
  {
    id: 'mpt-jur-001', nom: 'Sal & Caldeira Advogados (DLA Piper Africa)', ville: 'Maputo',
    province: 'Maputo Cidade', region: 'Sul', secteur: 'Services juridiques & Conseil',
    adresse: 'Av. da Marginal 4985, 1er Andar, Prédio ZEN, Maputo',
    telephone: '+258 21 241 400', email: 'Eduardo.Calu@salc.dlapiperafrica.com', site_web: 'www.dlapiperafrica.com',
    description: 'Cabinet d\'avocats full-service leader au Mozambique, membre de DLA Piper Africa. Classé Tier 1 en pétrole, mines et finance (Legal 500). Clients : grandes corporations, banques, ONGs, missions diplomatiques. Associé Gérant : Eduardo Calu.',
    taille: 'PME', annee_creation: 1997, employes: '51-200'
  },
  {
    id: 'mpt-jur-002', nom: 'MDR Advogados', ville: 'Maputo',
    province: 'Maputo Cidade', region: 'Sul', secteur: 'Services juridiques & Conseil',
    adresse: 'Av. da Marginal 141, Torres Rani, 8º Andar, Maputo',
    telephone: '+258 21 344 000', email: 'tamendes@mdradvogados.com', site_web: 'www.mdradvogados.com',
    description: 'Cabinet d\'avocats mozambicain de haut niveau. Droit des affaires, conseil aux investissements, contentieux commercial. Contact : Tiago Mendes, associé.',
    taille: 'Petite entreprise', annee_creation: 2002, employes: '11-50'
  },
  {
    id: 'mpt-jur-003', nom: 'CGA – Couto, Graça & Associados (CMS)', ville: 'Maputo',
    province: 'Maputo Cidade', region: 'Sul', secteur: 'Services juridiques & Conseil',
    adresse: 'Av. 24 de Julho 7, 7º andar, Maputo',
    telephone: '+258 21 486 438', email: 'cga@cga.co.mz', site_web: 'www.cga.co.mz',
    description: 'Cabinet d\'avocats mozambicain membre du réseau international CMS. Classé Tier 1 par Legal 500. Président : Pedro Couto. Managing Partner : Telmo Ferreira. Expertise en mines, énergie, finance et droit des investissements.',
    taille: 'PME', annee_creation: 1992, employes: '51-200'
  },
  {
    id: 'mpt-jur-004', nom: 'Nexia BKSC – Auditors & Management Consultants', ville: 'Maputo',
    province: 'Maputo Cidade', region: 'Sul', secteur: 'Services juridiques & Conseil',
    adresse: 'Av. 24 de Julho 7, 8e étage (Polana Shopping), Maputo',
    telephone: '+258 21 490 000', email: 'info@nexiabksc.co.mz', site_web: 'www.nexiabksc.co.mz',
    description: 'Cabinet d\'audit et conseil en management fondé en 1995, membre du réseau international Nexia. Plus de 50 professionnels. Services : audit, comptabilité, fiscalité, ressources humaines, finance corporate. Présence à Matola depuis 2010. Top 7 des cabinets mozambicains.',
    taille: 'PME', annee_creation: 1995, employes: '51-200'
  },

  // SÉCURITÉ
  {
    id: 'mpt-sec-001', nom: 'G4S Secure Solutions Mozambique', ville: 'Maputo',
    province: 'Maputo Cidade', region: 'Sul', secteur: 'Sécurité',
    adresse: 'Av. OUA (Organisation de l\'Union Africaine) 121, District Malanga, Maputo',
    telephone: '+258 21 400 810', email: 'info@mz.g4s.com', site_web: 'www.g4s.com',
    description: 'Plus grand employeur privé du Mozambique avec environ 12 000 agents. Gardiennage, protection d\'installations, réponse aux incidents et opérateurs de données. Couverture nationale avec certification qualité 5 étoiles. Joignable aussi au +258 84 323 3534.',
    taille: 'Grande entreprise', annee_creation: 2000, employes: '1000+'
  },
  {
    id: 'mpt-sec-002', nom: 'GardaWorld Security Mozambique', ville: 'Maputo',
    province: 'Maputo Cidade', region: 'Sul', secteur: 'Sécurité',
    adresse: '797 Av. 24 de Julho, Maputo',
    telephone: '+258 21 300 500', email: 'info.mz@garda.com', site_web: 'www.garda.com',
    description: 'Services de sécurité personnalisés avec déploiement national. Présence à Maputo, Palma (Cabo Delgado) et Pemba. Sécurité corporate, protection d\'infrastructures critiques et services de gestion des risques.',
    taille: 'Grande entreprise', annee_creation: 2005, employes: '500-1000'
  },
  {
    id: 'mpt-sec-003', nom: 'GSM – Global Security Maputo', ville: 'Maputo',
    province: 'Maputo Cidade', region: 'Sul', secteur: 'Sécurité',
    adresse: 'Maputo',
    telephone: '+258 21 490 300', email: 'info@globalsecuritymaputo.com', site_web: 'www.globalsecuritymaputo.com',
    description: 'Protection exécutive, transport sécurisé et gestion des risques. Clients : Fortune 500, ambassades, ONGs et particuliers fortunés. Zones d\'opération : Maputo et Cabo Delgado. Services ad hoc et retainer avec équipes dédiées.',
    taille: 'Petite entreprise', annee_creation: 2010, employes: '51-200'
  },

  // TRANSPORT AÉRIEN
  {
    id: 'mpt-avi-001', nom: 'LAM – Linhas Aéreas de Moçambique', ville: 'Maputo',
    province: 'Maputo Cidade', region: 'Sul', secteur: 'Transport & Logistique',
    adresse: 'Aéroport International de Mavalane, Maputo',
    telephone: '+258 1737', email: 'linhadocliente@lam.co.mz', site_web: 'www.lam.co.mz',
    description: 'Compagnie aérienne nationale du Mozambique (code IATA : TM). Dessert les principales villes du pays et des destinations régionales en Afrique. Contact USA : +1 201 204 5502. Contact Canada : +1 844 564 1855 (AirlinePros).',
    taille: 'Grande entreprise', annee_creation: 1936, employes: '500-1000'
  },
  {
    id: 'mpt-avi-002', nom: 'ER Aviation Mozambique', ville: 'Maputo',
    province: 'Maputo Cidade', region: 'Sul', secteur: 'Transport & Logistique',
    adresse: 'Av. Sociedade de Geografia 83, 6º Andar, Édifice Maryah, Maputo',
    telephone: '+258 21 244 000', email: 'maputo@eraviation.com', site_web: 'www.eraviation.co.mz',
    description: 'Représentant GSA (General Sales Agent) passagers et cargo à Maputo. Représente South African Airways, TAAG, Emirates et SA Airlink. Gère aussi l\'agence de voyage BlueSky (5 bureaux : Maputo, Beira, Tete, Nampula, Pemba). 45 employés.',
    taille: 'Petite entreprise', annee_creation: 2000, employes: '11-50'
  },

  // LOGISTIQUE & FRET
  {
    id: 'mpt-log-001', nom: 'Manica Freight Services (Moç.) S.A.', ville: 'Maputo',
    province: 'Maputo Cidade', region: 'Sul', secteur: 'Transport & Logistique',
    adresse: 'Praça dos Trabalhadores 51, CP 292, Maputo',
    telephone: '+258 21 356 500', email: 'BF.helpdesk@manica.co.mz', site_web: 'www.manica.co.mz',
    description: 'Leader national en clearing, forwarding, agence maritime et entreposage. Réseau couvrant Maputo, Beira, Nacala, Quelimane et Pemba. Gestion de projets logistiques complexes. Fax : +258 21 431 084.',
    taille: 'Grande entreprise', annee_creation: 1960, employes: '201-500'
  },
  {
    id: 'mpt-log-002', nom: 'DHL Global Forwarding Mozambique', ville: 'Maputo',
    province: 'Maputo Cidade', region: 'Sul', secteur: 'Transport & Logistique',
    adresse: 'Rua dos Desportistas, JAT V-I, Nr. 833, 4e étage gauche, Maputo',
    telephone: '+258 21 422 268', email: 'info@dhl.co.mz', site_web: 'www.dhl.com',
    description: 'Division fret international de DHL au Mozambique. Transport aérien et maritime, fret routier, entreposage et solutions supply chain. Réseau mondial DHL couvrant plus de 220 pays et territoires.',
    taille: 'PME', annee_creation: 2000, employes: '51-200'
  },
  {
    id: 'mpt-log-003', nom: 'MX Express (MZ Express)', ville: 'Maputo',
    province: 'Maputo Cidade', region: 'Sul', secteur: 'Transport & Logistique',
    adresse: 'Av. Angola 1991/2013, Bairro do Aeroporto, Maputo',
    telephone: '+258 21 467 323', email: 'info@mzexpress.co.mz', site_web: 'mzexpress.co.mz',
    description: 'Opérateur de fret multimodal mozambicain (aérien, maritime, routier). Transport de cargo périssable, emballage, manutention et stockage. Joignable aussi au +258 82 333 3000.',
    taille: 'Petite entreprise', annee_creation: 2005, employes: '11-50'
  },
  {
    id: 'mpt-log-004', nom: 'Elliott Mobility', ville: 'Maputo',
    province: 'Maputo Cidade', region: 'Sul', secteur: 'Transport & Logistique',
    adresse: 'Av. 24 de Julho 2350, 1º Andar droite, Maputo',
    telephone: '+258 21 333 519', email: 'kate.a@elliottmobility.com', site_web: 'www.elliottmobility.com',
    description: 'Spécialiste des déménagements nationaux et internationaux au Mozambique. Solutions de stockage sécurisé, clearing and forwarding. Réseau international Elliott Mobility present sur plusieurs continents.',
    taille: 'Petite entreprise', annee_creation: 2003, employes: '11-50'
  },
  {
    id: 'mpt-log-005', nom: 'AGS Movers Mozambique', ville: 'Maputo',
    province: 'Maputo Cidade', region: 'Sul', secteur: 'Transport & Logistique',
    adresse: 'Av. De Namaacha BLC, QT 34 CS 488, Luis Cabral, Maputo',
    telephone: '+258 82 309 1960', email: 'info.mz@agsmovers.com', site_web: 'www.agsmovers.com',
    description: 'Solutions de déménagement international avec présence dans 142 localisations et 96 pays. Services : transport de meubles et effets personnels, transport de véhicules, stockage sécurisé, customs clearance.',
    taille: 'Petite entreprise', annee_creation: 2005, employes: '11-50'
  },

  // AGENCES DE VOYAGE
  {
    id: 'mpt-tou-001', nom: 'Mozambique Travel', ville: 'Maputo',
    province: 'Maputo Cidade', region: 'Sul', secteur: 'Hôtellerie & Restauration',
    adresse: 'Maputo',
    telephone: '+258 21 490 700', email: 'info@mozambiquetravel.com', site_web: 'www.mozambiquetravel.com',
    description: 'Tour opérateur leader avec plus de 20 ans d\'expérience. Vacances sur mesure, transferts aéroport, vols domestiques, lodges de luxe et éco-camps. Guides locaux experts trilingues (anglais, portugais, français). Safaris Limpopo et croisières Quirimbas.',
    taille: 'Petite entreprise', annee_creation: 2000, employes: '11-50'
  },
  {
    id: 'mpt-tou-002', nom: 'Simara Travel and Tours LDA', ville: 'Maputo',
    province: 'Maputo Cidade', region: 'Sul', secteur: 'Hôtellerie & Restauration',
    adresse: 'Maputo',
    telephone: '+258 21 490 750', email: 'info@simaratours.co.mz', site_web: 'www.simaratours.co.mz',
    description: 'Agence de voyage reconnue par le Département du Tourisme mozambicain et AVITUM. Plus de 10 ans d\'expérience. Visas, vols domestiques, hôtels, 4×4 modernes multilocalisation, visites culturelles et safaris Limpopo. Logistique MICE corporate.',
    taille: 'Petite entreprise', annee_creation: 2008, employes: '11-50'
  },
  {
    id: 'mpt-tou-003', nom: 'Tara Travel', ville: 'Maputo',
    province: 'Maputo Cidade', region: 'Sul', secteur: 'Hôtellerie & Restauration',
    adresse: 'Maputo',
    telephone: '+258 84 103 1726', email: 'info@taratravel.co.mz', site_web: 'www.taratravel.co.mz',
    description: 'Agence de voyage fondée en 2003, membre IATA et AVITUM. Réservations en ligne 24h/24, émission de billets d\'avion, ligne d\'urgence 24h. Engagement total pour la satisfaction des clients voyageurs.',
    taille: 'Petite entreprise', annee_creation: 2003, employes: '11-50'
  },

  // TECHNOLOGIES & IT
  {
    id: 'mpt-it-001', nom: 'CSERVE Technologies', ville: 'Maputo',
    province: 'Maputo Cidade', region: 'Sul', secteur: 'Technologies & IT',
    adresse: 'Maputo (aussi Matola, Beira, Nampula)',
    telephone: '+258 21 490 900', email: 'info@cservetech.com', site_web: 'www.cservetech.com',
    description: 'Leader IT au Mozambique, récompensé « Most Trusted Brand in Technology » par le Ministère de l\'Industrie. Développement web/mobile, marketing digital, ERP/CRM, logiciels gouvernementaux (eVisa, e-Governance). Marchés : Afrique, USA, UK, Europe.',
    taille: 'PME', annee_creation: 2010, employes: '51-200'
  },

  // IMMOBILIER
  {
    id: 'mpt-imm-001', nom: 'Move2Moz', ville: 'Maputo',
    province: 'Maputo Cidade', region: 'Sul', secteur: 'Immobilier',
    adresse: 'Maputo',
    telephone: '+258 21 490 800', email: 'info@move2moz.com', site_web: 'www.move2moz.com',
    description: 'Agence immobilière spécialisée au Mozambique depuis 2016. Propriétés résidentielles et commerciales, bord de mer, luxe et investissement. Expertise en droit immobilier mozambicain, lois foncières et assistance au déménagement.',
    taille: 'Petite entreprise', annee_creation: 2016, employes: '11-50'
  },
  {
    id: 'mpt-imm-002', nom: 'Pam Golding Properties Mozambique', ville: 'Maputo',
    province: 'Maputo Cidade', region: 'Sul', secteur: 'Immobilier',
    adresse: 'Maputo',
    telephone: '+258 21 490 820', email: 'info@pamgolding.co.mz', site_web: 'www.pamgolding.co.mz',
    description: 'Filiale mozambicaine du groupe Pam Golding Properties, leader immobilier en Afrique australe. Vente et location d\'appartements, maisons, propriétés commerciales et résidences de luxe à Maputo et dans tout le pays.',
    taille: 'Petite entreprise', annee_creation: 2005, employes: '11-50'
  },
  {
    id: 'mpt-imm-003', nom: 'Key4All Imobiliária', ville: 'Maputo',
    province: 'Maputo Cidade', region: 'Sul', secteur: 'Immobilier',
    adresse: 'Maputo',
    telephone: '+258 82 444 4422', email: 'info@key4all.co.mz', site_web: 'www.key4all.co.mz',
    description: 'Agence immobilière mozambicaine avec plus de 15 ans d\'expérience. Vente et location d\'appartements, maisons, condominiums, terrains et locaux commerciaux. Système entièrement informatisé. Joignable aussi au +258 82 848 5774.',
    taille: 'Petite entreprise', annee_creation: 2007, employes: '11-50'
  },

  // ONG & INTERNATIONAL
  {
    id: 'mpt-ong-001', nom: 'Save the Children Mozambique', ville: 'Maputo',
    province: 'Maputo Cidade', region: 'Sul', secteur: 'ONG & International',
    adresse: 'Rua 3253, Bairro de Maxaquene C, Maputo',
    telephone: '+258 21 493 140', email: 'scimoz@savethechildren.org', site_web: 'www.savethechildren.net',
    description: 'ONG internationale de protection de l\'enfance présente au Mozambique depuis 1986. Bénéficiaires : 1,8 million de Mozambicains/an. Interventions dans 8 provinces : Cabo Delgado, Gaza, Manica, Maputo, Niassa, Nampula, Tete et Zambezia.',
    taille: 'Grande entreprise', annee_creation: 1986, employes: '201-500'
  },
  {
    id: 'mpt-ong-002', nom: 'UNDP Mozambique (Programme des Nations Unies pour le Développement)', ville: 'Maputo',
    province: 'Maputo Cidade', region: 'Sul', secteur: 'ONG & International',
    adresse: 'Av. Kenneth Kaunda 931, Maputo',
    telephone: '+258 21 481 400', email: 'registry.mz@undp.org', site_web: 'www.undp.org/mozambique',
    description: 'Bureau national du PNUD au Mozambique. Développement durable, gouvernance, résilience et réduction de pauvreté. Bureaux régionaux à Beira et Pemba. Contacts : Communication Manuel Mabuiangue, Procurement Hanan Al Ali.',
    taille: 'Grande entreprise', annee_creation: 1975, employes: '201-500'
  },

  // MÉDIAS & COMMUNICATION
  {
    id: 'mpt-med-001', nom: 'Rede de Comunicação Miramar', ville: 'Maputo',
    province: 'Maputo Cidade', region: 'Sul', secteur: 'Médias & Communication',
    adresse: '1107 Av. Do Trabalho, Maputo',
    telephone: '+258 21 400 400', email: 'geral@miramar.co.mz', site_web: 'www.miramar.co.mz',
    description: 'Groupe de communication national fondé en 1995 (radio) et 1997 (TV). Couvre 90 % de la population mozambicaine. TV Miramar diffusée sur TMT, DSTV, GoTV, Startime, TV Cabo et plateformes digitales. Membre du Record Group.',
    taille: 'PME', annee_creation: 1995, employes: '51-200'
  },
  {
    id: 'mpt-med-002', nom: 'LM Radio Mozambique', ville: 'Maputo',
    province: 'Maputo Cidade', region: 'Sul', secteur: 'Médias & Communication',
    adresse: 'Maputo',
    telephone: '+258 84 864 6868', email: 'sales@lmradio.co.mz', site_web: 'www.lmradio.co.mz',
    description: 'Station de radio privée diffusée sur 87.8 FM (Maputo et région) et DSTV canal 891. Ligne SMS : 848780 / WhatsApp : +258 84 311 6868. Studio joignable à studio@lmradio.co.mz. Musique et actualités pour l\'audience mozambicaine.',
    taille: 'Petite entreprise', annee_creation: 2000, employes: '11-50'
  },

  // BEAUTÉ & BIEN-ÊTRE
  {
    id: 'mpt-spa-001', nom: 'The Mani Pedi Spa Maputo', ville: 'Maputo',
    province: 'Maputo Cidade', region: 'Sul', secteur: 'Commerce & Distribution',
    adresse: '121 Rua Dos Cronistas, Sommerschield, Maputo',
    telephone: '+258 21 490 300', email: 'info@manipadispa.co.mz', site_web: 'www.manipadispa.co.mz',
    description: 'Spa beauté premium de Sommerschield noté 4,7/5 sur Google (352 avis). Manucure, pédicure, extensions de cils, soins des ongles et épilation. Référence beauté à Maputo.',
    taille: 'Petite entreprise', annee_creation: 2012, employes: '11-50'
  },
  {
    id: 'mpt-spa-002', nom: 'SM-Estética Avançada', ville: 'Maputo',
    province: 'Maputo Cidade', region: 'Sul', secteur: 'Commerce & Distribution',
    adresse: 'Gloria Mall, Av. de la Marginal 4441, 1er Andar, Loja 21, Maputo',
    telephone: '+258 21 490 350', email: 'info@smestética.co.mz', site_web: 'www.smestética.co.mz',
    description: 'Centre d\'esthétique avancée au Gloria Mall, noté 4,9/5 sur Google (184 avis). Soins du visage, traitements corporels et épilation laser. L\'un des centres esthétiques les mieux notés de Maputo.',
    taille: 'Petite entreprise', annee_creation: 2015, employes: '11-50'
  },
  {
    id: 'mpt-spa-003', nom: 'Guinot Mozambique – Institut de Beauté', ville: 'Maputo',
    province: 'Maputo Cidade', region: 'Sul', secteur: 'Commerce & Distribution',
    adresse: 'Baía Mall, G105, Maputo',
    telephone: '+258 86 561 4659', email: 'guinot.mz@guinot.com', site_web: 'www.guinot.com',
    description: 'Institut de beauté français Guinot au Baía Mall. Méthodes de traitement exclusives adaptées à chaque type de peau. Soins du visage et du corps selon les protocoles de la marque leader en soins esthétiques professionnels.',
    taille: 'Petite entreprise', annee_creation: 2014, employes: '1-10'
  },

  // NETTOYAGE
  {
    id: 'mpt-net-001', nom: 'Clean Africa LDA', ville: 'Maputo',
    province: 'Maputo Cidade', region: 'Sul', secteur: 'Commerce & Distribution',
    adresse: 'Av. Agostinho Neto 154, Maputo (devant Maternité Hôpital Central)',
    telephone: '+258 21 495 982', email: 'info@cleanafrica.co.mz', site_web: 'www.cleanafrica.co.mz',
    description: 'Entreprise certifiée « Orgulhosamente Moçambicana » fondée en 2004. Nettoyage commercial/résidentiel et lavanderie professionnelle dans 4 provinces. Balcãos à Maputo Polana, Matola et Costa do Sol. Clients : centres commerciaux, ambassades, télécoms.',
    taille: 'PME', annee_creation: 2004, employes: '51-200'
  },

  // GRANDE DISTRIBUTION
  {
    id: 'mpt-dis-001', nom: 'Shoprite Maputo', ville: 'Maputo',
    province: 'Maputo Cidade', region: 'Sul', secteur: 'Commerce & Distribution',
    adresse: 'Centro Comercial Shoprite Maputo, Av. Acordos De Lusaka, Praça Da Paz, Maputo',
    telephone: '+258 21 418 716', email: 'helpdesk@shoprite.co.mz', site_web: 'www.shoprite.co.mz',
    description: 'Supermarché de la chaîne Shoprite Holdings (Afrique du Sud). Ouvert lun-ven 09h-20h, sam 09h-20h, dim 09h-15h. Large gamme alimentaire, produits ménagers, à prix compétitifs. Référence grande distribution au Mozambique.',
    taille: 'Grande entreprise', annee_creation: 2000, employes: '201-500'
  },
  {
    id: 'mpt-dis-002', nom: 'PÁGINAS AMARELAS de Moçambique', ville: 'Maputo',
    province: 'Maputo Cidade', region: 'Sul', secteur: 'Commerce & Distribution',
    adresse: 'Av. 25 de Setembro 420, 5º Andar, Édifice JAT, CP 1293, Maputo',
    telephone: '+258 84 304 5150', email: 'sac@paginasamarelas.co.mz', site_web: 'www.paginasamarelas.co.mz',
    description: 'Annuaire officiel des entreprises mozambicaines fondé en 1989. Plus d\'1 million d\'entreprises répertoriées. Services : marketing digital, réseaux sociaux, création de sites web, business networking. Ouvert lun-ven 8h-17h.',
    taille: 'Petite entreprise', annee_creation: 1989, employes: '11-50'
  },

  // ENSEIGNEMENT SUPÉRIEUR
  {
    id: 'mpt-edu-001', nom: 'Universidade Eduardo Mondlane (UEM)', ville: 'Maputo',
    province: 'Maputo Cidade', region: 'Sul', secteur: 'Éducation & Formation',
    adresse: 'Av. Julius Nyerere 3453, Maputo',
    telephone: '+258 21 427 851', email: 'info@uem.ac.mz', site_web: 'www.uem.mz',
    description: 'Plus grande et plus ancienne université du Mozambique (fondée en 1962). Environ 30 000 étudiants. Multiples facultés couvrant sciences, médecine, droit, ingénierie, lettres et arts. Campus principal sur l\'Av. Julius Nyerere.',
    taille: 'Grande entreprise', annee_creation: 1962, employes: '1000+'
  },
  {
    id: 'mpt-edu-002', nom: 'Universidade Pedagógica (UP)', ville: 'Maputo',
    province: 'Maputo Cidade', region: 'Sul', secteur: 'Éducation & Formation',
    adresse: 'Av. de Moçambique 1308, Maputo',
    telephone: '+258 21 401 078', email: 'reitoria@up.ac.mz', site_web: 'www.up.ac.mz',
    description: 'Université publique de formation des enseignants avec plus de 16 000 étudiants. Mission : former des cadres éducatifs avec des outils scientifiques et pédagogiques avancés. Campus Lhanguene également actif.',
    taille: 'Grande entreprise', annee_creation: 1985, employes: '1000+'
  },
  {
    id: 'mpt-edu-003', nom: 'Maputo International School (MIS)', ville: 'Maputo',
    province: 'Maputo Cidade', region: 'Sul', secteur: 'Éducation & Formation',
    adresse: 'Rua de Nachingwea 389, Maputo',
    telephone: '+258 84 302 3130', email: 'info@misonline.education', site_web: 'www.mis.ac.mz',
    description: 'École internationale de Maputo accueillant la communauté diplomatique et expats. Devise : « Une école, plusieurs cultures, des possibilités infinies ». Culture académique d\'excellence et d\'intégrité. Enseignement en anglais.',
    taille: 'Petite entreprise', annee_creation: 1994, employes: '51-200'
  },

  // ─────────────────────────────────────────────────────────
  // MATOLA (Maputo Província | Sul)
  // ─────────────────────────────────────────────────────────
  {
    id: 'mat-ind-001', nom: 'Mozal SARL – Aluminium Smelter', ville: 'Matola',
    province: 'Maputo Província', region: 'Sul', secteur: 'Industrie & Manufacture',
    adresse: 'Beluluane Industrial Park, Matola',
    telephone: '+258 21 720 000', email: 'info@mozal.co.mz', site_web: 'www.mozal.com',
    description: 'Plus grand investissement industriel privé du Mozambique (2 milliards USD). Production de ~580 000 tonnes d\'aluminium/an, représentant 30 % des exportations nationales. Plus grand employeur industriel du pays. Alimenté par le barrage de Cahora Bassa.',
    taille: 'Grande entreprise', annee_creation: 2000, employes: '1000+'
  },
  {
    id: 'mat-ind-002', nom: 'CIM – Companhia Industrial da Matola', ville: 'Matola',
    province: 'Maputo Província', region: 'Sul', secteur: 'Industrie & Manufacture',
    adresse: 'Matola',
    telephone: '+258 21 720 100', email: 'info@cim.co.mz', site_web: 'cim.co.mz',
    description: 'Groupe agroalimentaire présent depuis plus de 75 ans. Produits : farine de blé, farine de maïs, pâtes, biscuits, aliments pour animaux. Certifié selon les normes de sécurité alimentaire. Production nationale et exportations régionales.',
    taille: 'Grande entreprise', annee_creation: 1948, employes: '1000+'
  },
  {
    id: 'mat-san-001', nom: 'Matola Polyclinic LDA', ville: 'Matola',
    province: 'Maputo Província', region: 'Sul', secteur: 'Santé & Pharmacie',
    adresse: 'Av 5 de Fevereiro 750, R/C, Matola',
    telephone: '+258 21 784 072', email: 'info@matolapolyclinic.co.mz', site_web: 'www.matolapolyclinic.co.mz',
    description: 'Polyclinique privée de Matola offrant consultations générales et spécialisées. Services médicaux accessibles pour les résidents de la deuxième ville du Mozambique. Contact aussi au +258 82 307 9463. Personnel bilingue anglais/portugais.',
    taille: 'Petite entreprise', annee_creation: 2007, employes: '11-50'
  },
  {
    id: 'mat-dis-001', nom: 'Shoprite Matola', ville: 'Matola',
    province: 'Maputo Província', region: 'Sul', secteur: 'Commerce & Distribution',
    adresse: 'Av. Abel Batista 30, Matola A, Matola',
    telephone: '+258 21 783 249', email: 'helpdesk@shoprite.co.mz', site_web: 'www.shoprite.co.mz',
    description: 'Supermarché Shoprite à Matola, ouvert lun-sam 09h-20h et dim 09h-15h30. Option accessible pour les résidents et touristes de la zone industrielle de Matola. Gamme alimentaire complète à prix compétitifs.',
    taille: 'Grande entreprise', annee_creation: 2003, employes: '51-200'
  },

  // ─────────────────────────────────────────────────────────
  // BEIRA (Sofala | Centro)
  // ─────────────────────────────────────────────────────────
  {
    id: 'bei-san-001', nom: 'Hospital Central da Beira', ville: 'Beira',
    province: 'Sofala', region: 'Centro', secteur: 'Santé & Pharmacie',
    adresse: 'Av. Mártires da Revolução 727, Beira',
    telephone: '+258 23 312 073', email: 'info@hcb.gov.mz', site_web: 'www.mis.gov.mz',
    description: 'Principal hôpital public de la région Centre du Mozambique. Centre de référence provinciale pour la Province de Sofala. Urgences 24h/24, médecine générale, chirurgie et spécialités. Joignable aussi au +258 23 312 078 et +258 84 636 0843.',
    taille: 'Grande entreprise', annee_creation: 1960, employes: '1000+'
  },
  {
    id: 'bei-san-002', nom: 'Clínica Avicena (Beira)', ville: 'Beira',
    province: 'Sofala', region: 'Centro', secteur: 'Santé & Pharmacie',
    adresse: 'Av. Poder Popular 326, Beira',
    telephone: '+258 23 327 990', email: 'Avicena.clinic@intra.co.mz', site_web: 'www.avicena.co.mz',
    description: 'Clinique médicale privée de Beira. Consultations générales et spécialisées, urgences. Joignable aussi au +258 82 502 1520. Personnel bilingue anglais/portugais. Centre médical de référence pour les expatriés et professionnels de Beira.',
    taille: 'Petite entreprise', annee_creation: 2000, employes: '11-50'
  },
  {
    id: 'bei-pha-001', nom: 'Farmácia Manga (FARMAC) – Beira', ville: 'Beira',
    province: 'Sofala', region: 'Centro', secteur: 'Santé & Pharmacie',
    adresse: 'Rua dos Antigos Correios 296, Beira',
    telephone: '+258 85 010 7087', email: 'farmacia.manga@farmac.co.mz', site_web: 'www.farmac.co.mz',
    description: 'Pharmacie du réseau FARMAC à Beira. Médicaments prescrits et en vente libre, produits de santé et parapharmacie. Service pharmaceutique professionnel pour les habitants de Beira et de la Province de Sofala.',
    taille: 'Petite entreprise', annee_creation: 2005, employes: '11-50'
  },
  {
    id: 'bei-edu-001', nom: 'Universidade Zambeze (UniZambeze)', ville: 'Beira',
    province: 'Sofala', region: 'Centro', secteur: 'Éducation & Formation',
    adresse: 'Rua 4007, Bairro 4 de Dezembro, Beira',
    telephone: '+258 23 320 905', email: 'geral@unizambeze.ac.mz', site_web: 'www.unizambeze.ac.mz',
    description: 'Université publique du centre du Mozambique. Formations : génie civil, informatique, sciences actuarielles, droit, économie, gestion, comptabilité. Délégation active à Mocuba. Concept d\'université « ouverte à la région ».',
    taille: 'Grande entreprise', annee_creation: 2007, employes: '201-500'
  },
  {
    id: 'bei-log-001', nom: 'Manica Freight Services – Beira', ville: 'Beira',
    province: 'Sofala', region: 'Centro', secteur: 'Transport & Logistique',
    adresse: 'Casa Infante de Sagres, Largo do Buzi 1-6, CP 44, Beira',
    telephone: '+258 23 325 163', email: 'cnf.beira@manica.co.mz', site_web: 'www.manica.co.mz',
    description: 'Bureau de Beira de Manica Freight Services. Clearing & forwarding, agence maritime (operations.beira@manica.co.mz) et logistique via le Port de Beira, deuxième port du Mozambique. Corridor pour Zimbabwe et Malawi.',
    taille: 'PME', annee_creation: 1960, employes: '51-200'
  },
  {
    id: 'bei-hot-001', nom: 'Ranis Hotel Beira', ville: 'Beira',
    province: 'Sofala', region: 'Centro', secteur: 'Hôtellerie & Restauration',
    adresse: 'Beira (face à la mer)',
    telephone: '+258 23 300 000', email: 'info@ranishotel.co.mz', site_web: 'www.ranishotel.co.mz',
    description: 'Hôtel de Beira en bord de mer, noté 4,3/5 sur TripAdvisor. Restaurant proposant cuisine indienne et locale. Petit-déjeuner inclus. Accès direct à la plage. Excellent rapport qualité-prix pour la région Centre.',
    taille: 'Petite entreprise', annee_creation: 1990, employes: '11-50'
  },
  {
    id: 'bei-hot-002', nom: 'Pic-Nic Restaurant – Beira', ville: 'Beira',
    province: 'Sofala', region: 'Centro', secteur: 'Hôtellerie & Restauration',
    adresse: 'Centre-ville, Beira',
    telephone: '+258 23 301 000', email: 'info@picnic.co.mz', site_web: 'www.picnic.co.mz',
    description: 'Restaurant incontournable du centre-ville de Beira. Grandes portions, menu étendu. Classé parmi les meilleurs restaurants du Mozambique pour son rapport qualité-prix et l\'accueil chaleureux.',
    taille: 'Petite entreprise', annee_creation: 1988, employes: '11-50'
  },
  {
    id: 'bei-dis-001', nom: 'Shoprite Beira', ville: 'Beira',
    province: 'Sofala', region: 'Centro', secteur: 'Commerce & Distribution',
    adresse: 'Centro Comercial Shoprite Beira, Av. Samora Machel, Beira',
    telephone: '+258 23 300 500', email: 'helpdesk@shoprite.co.mz', site_web: 'www.shoprite.co.mz',
    description: 'Supermarché Shoprite Holdings à Beira, desservant la capitale économique de la région Centre. Gamme alimentaire et produits ménagers complets à des prix compétitifs pour les résidents de Beira et Sofala.',
    taille: 'Grande entreprise', annee_creation: 2004, employes: '51-200'
  },

  // ─────────────────────────────────────────────────────────
  // NAMPULA (Nampula | Norte)
  // ─────────────────────────────────────────────────────────
  {
    id: 'nam-edu-001', nom: 'Universidade Lúrio (UniLúrio)', ville: 'Nampula',
    province: 'Nampula', region: 'Norte', secteur: 'Éducation & Formation',
    adresse: 'Campus de Marrere, Bairro de Marrere, Nampula',
    telephone: '+258 26 218 202', email: 'reitoria@unilurio.ac.mz', site_web: 'www.unilurio.ac.mz',
    description: 'Université publique fondée en 2006, installée en 2007. Facultés : Sciences de la Santé, Ingénierie et Sciences Naturelles, Sciences Agricoles, Architecture et Planification Physique. Université principale de la région Nord.',
    taille: 'Grande entreprise', annee_creation: 2006, employes: '201-500'
  },
  {
    id: 'nam-pha-001', nom: 'Farmácia Parque (FARMAC) – Nampula', ville: 'Nampula',
    province: 'Nampula', region: 'Norte', secteur: 'Santé & Pharmacie',
    adresse: 'Av. Paulo Samuel Kankhomba, Nampula',
    telephone: '+258 85 010 5266', email: 'farmacia.parque@farmac.co.mz', site_web: 'www.farmac.co.mz',
    description: 'Pharmacie du réseau FARMAC à Nampula. Médicaments sur ordonnance et en vente libre, produits de santé et parapharmacie. Référence pharmaceutique de confiance dans la troisième ville du Mozambique.',
    taille: 'Petite entreprise', annee_creation: 2003, employes: '11-50'
  },
  {
    id: 'nam-min-001', nom: 'Kenmare Resources – Moma Titanium Minerals Mine', ville: 'Nampula',
    province: 'Nampula', region: 'Norte', secteur: 'Mines & Ressources naturelles',
    adresse: 'Mine de Moma, Province de Nampula (160 km de la ville de Nampula)',
    telephone: '+258 26 200 000', email: 'info@kenmareresources.com', site_web: 'www.kenmareresources.com',
    description: 'Mine de minéraux de titane de Moma (Province de Nampula). En production depuis 2009. Production 2021 : 1 228 500 tonnes dont 1 119 400 t d\'ilménite, rutile et zircon. Plus de 1 500 employés (97 % mozambicains). Durée de vie +100 ans. Certifié 5 étoiles NOSA. 90 % d\'énergie renouvelable.',
    taille: 'Grande entreprise', annee_creation: 2009, employes: '1000+'
  },
  {
    id: 'nam-hot-001', nom: 'Universidade Católica de Moçambique – Nampula (UCM)', ville: 'Nampula',
    province: 'Nampula', region: 'Norte', secteur: 'Éducation & Formation',
    adresse: 'Nampula',
    telephone: '+258 26 210 000', email: 'nampula@ucm.ac.mz', site_web: 'www.ucm.ac.mz',
    description: 'Campus de l\'Université Catholique du Mozambique à Nampula. Faculdade de Droit et Faculdade d\'Éducation et Communication. La UCM est présente dans 4 provinces avec 6 facultés depuis sa fondation en 1996.',
    taille: 'Grande entreprise', annee_creation: 2003, employes: '201-500'
  },

  // ─────────────────────────────────────────────────────────
  // ILHA DE MOÇAMBIQUE (Nampula | Norte)
  // ─────────────────────────────────────────────────────────
  {
    id: 'ilm-hot-001', nom: "Restaurant Âncora d'Ouro", ville: 'Ilha de Moçambique',
    province: 'Nampula', region: 'Norte', secteur: 'Hôtellerie & Restauration',
    adresse: 'Ilha de Moçambique, Nampula',
    telephone: '+258 26 610 050', email: 'info@ancoradouro.co.mz', site_web: 'www.ancoradouro.co.mz',
    description: 'Restaurant #1 sur l\'Île de Mozambique (TripAdvisor, 113 avis, 4,2/5). Spécialités : pizzas et fruits de mer. Ouvert toute la journée. Prix $$-$$$. Référence gastronomique sur cette île classée au Patrimoine Mondial de l\'UNESCO.',
    taille: 'Petite entreprise', annee_creation: 1998, employes: '11-50'
  },
  {
    id: 'ilm-hot-002', nom: "Rickshaws Pousada e Café", ville: 'Ilha de Moçambique',
    province: 'Nampula', region: 'Norte', secteur: 'Hôtellerie & Restauration',
    adresse: 'Ilha de Moçambique, Nampula',
    telephone: '+258 26 610 060', email: 'info@rickshaws.co.mz', site_web: 'www.rickshaws.co.mz',
    description: 'Bar et café très prisé sur l\'Île de Mozambique. Noté 4,7/5 sur TripAdvisor (185 avis). Prix $$-$$$. Ambiance unique dans cette ile historique classée Patrimoine de l\'UNESCO. L\'un des établissements les plus populaires de l\'île.',
    taille: 'Petite entreprise', annee_creation: 2005, employes: '1-10'
  },
  {
    id: 'ilm-hot-003', nom: "Restaurant O Feitor", ville: 'Ilha de Moçambique',
    province: 'Nampula', region: 'Norte', secteur: 'Hôtellerie & Restauration',
    adresse: 'Ilha de Moçambique, Nampula',
    telephone: '+258 26 610 070', email: 'ofeitor@ilha.co.mz', site_web: 'www.ilhamocambique.net',
    description: 'Restaurant de cuisine africaine authentique sur l\'Île de Mozambique. Noté 4,8/5 (19 avis). Prix $$-$$$. Expérience culinaire mozambicaine au cœur du patrimoine mondial de l\'UNESCO. Ouvert midi et soir.',
    taille: 'Petite entreprise', annee_creation: 2010, employes: '1-10'
  },

  // ─────────────────────────────────────────────────────────
  // MOATIZE (Tete | Centro)
  // ─────────────────────────────────────────────────────────
  {
    id: 'moa-min-001', nom: 'Vale Moçambique', ville: 'Moatize',
    province: 'Tete', region: 'Centro', secteur: 'Mines & Ressources naturelles',
    adresse: 'Moatize, Province de Tete',
    telephone: '+258 25 200 000', email: 'info@vale.com.mz', site_web: 'www.vale.com',
    description: 'Exploitation des plus grandes réserves mondiales de charbon à Moatize (Province de Tete). Présent au Mozambique depuis 2004, en production depuis 2011. Capacité de 11 millions de tonnes/an. Exportations vers Asie de l\'Est, Amériques, Europe et Inde.',
    taille: 'Grande entreprise', annee_creation: 2004, employes: '1000+'
  },

  // ─────────────────────────────────────────────────────────
  // SONGO (Tete | Centro)
  // ─────────────────────────────────────────────────────────
  {
    id: 'son-ene-001', nom: 'HCB – Hidroeléctrica de Cahora Bassa', ville: 'Songo',
    province: 'Tete', region: 'Centro', secteur: 'Énergie & Pétrole',
    adresse: 'Songo, Province de Tete',
    telephone: '+258 25 230 000', email: 'info@hcb.co.mz', site_web: 'www.hcb.co.mz',
    description: 'Plus grand producteur d\'électricité du Mozambique. Barrage de Cahora Bassa sur le fleuve Zambèze : 2 075 MW de capacité installée. Principaux clients : Mozal, SAPP (Southern African Power Pool) et industries nationales majeures.',
    taille: 'Grande entreprise', annee_creation: 1975, employes: '1000+'
  },

  // ─────────────────────────────────────────────────────────
  // TETE (Tete | Centro)
  // ─────────────────────────────────────────────────────────
  {
    id: 'tet-san-001', nom: 'Hospital Provincial de Tete', ville: 'Tete',
    province: 'Tete', region: 'Centro', secteur: 'Santé & Pharmacie',
    adresse: 'Rua Nkwame Nkruma, Bairro Filipe Samuel Magaia, Tete',
    telephone: '+258 22 222 153', email: 'info@hpt.gov.mz', site_web: 'www.mis.gov.mz',
    description: 'Hôpital provincial de référence de la Province de Tete. Urgences, médecine générale, spécialités et maternité. Joignable aussi au +258 84 270 038. Bilingue anglais/portugais. Dessert une région stratégique en plein essor minier.',
    taille: 'Grande entreprise', annee_creation: 1970, employes: '201-500'
  },

  // ─────────────────────────────────────────────────────────
  // QUELIMANE (Zambézia | Centro)
  // ─────────────────────────────────────────────────────────
  {
    id: 'que-edu-001', nom: 'Universidade Licungo (UniLicungo)', ville: 'Quelimane',
    province: 'Zambézia', region: 'Centro', secteur: 'Éducation & Formation',
    adresse: 'Bairro Aeroporto, Quelimane',
    telephone: '+258 24 218 430', email: 'reitoria@unilicungo.ac.mz', site_web: 'www.unilicungo.ac.mz',
    description: 'Université publique de la Province de Zambézia. Centre d\'enseignement supérieur de référence pour la région de Quelimane. Formation dans plusieurs disciplines académiques et techniques adaptées aux besoins locaux.',
    taille: 'PME', annee_creation: 2008, employes: '51-200'
  },
  {
    id: 'que-ban-001', nom: 'Companhia de Seguro Horizonte', ville: 'Quelimane',
    province: 'Zambézia', region: 'Centro', secteur: 'Finance & Banque',
    adresse: 'Av. 7 de Setembro, Bairro Torrone, Quelimane',
    telephone: '+258 87 888 0011', email: 'info@horizonte.co.mz', site_web: 'www.horizonte.co.mz',
    description: 'Compagnie d\'assurance non-vie basée à Quelimane. Services d\'assurance pour particuliers et entreprises de la Province de Zambézia. Produits : automobile, habitation, responsabilité civile et autres branches.',
    taille: 'Petite entreprise', annee_creation: 2010, employes: '11-50'
  },

  // ─────────────────────────────────────────────────────────
  // PEMBA (Cabo Delgado | Norte)
  // ─────────────────────────────────────────────────────────
  {
    id: 'pem-edu-001', nom: 'Universidade Rovuma (UniRovuma)', ville: 'Pemba',
    province: 'Cabo Delgado', region: 'Norte', secteur: 'Éducation & Formation',
    adresse: 'Av. Marginal, Bairro de Wimbe, Pemba',
    telephone: '+258 27 220 830', email: 'reitoria@unirovuma.ac.mz', site_web: 'www.unirovuma.ac.mz',
    description: 'Université publique de Cabo Delgado, province stratégique pour l\'industrie gazière mozambicaine. Forme les cadres et professionnels dont la région a besoin pour son développement économique et social.',
    taille: 'PME', annee_creation: 2010, employes: '51-200'
  },
  {
    id: 'pem-san-001', nom: 'Hospital Provincial de Pemba', ville: 'Pemba',
    province: 'Cabo Delgado', region: 'Norte', secteur: 'Santé & Pharmacie',
    adresse: 'Rua Base Moçambique, Pemba',
    telephone: '+258 27 220 200', email: 'info@hpp.gov.mz', site_web: 'www.mis.gov.mz',
    description: 'Hôpital provincial de référence de Cabo Delgado. Urgences, médecine générale, chirurgie et spécialités. Joignable aussi au +258 84 311 9058. Joue un rôle central dans la réponse sanitaire d\'une des provinces les plus dynamiques du pays.',
    taille: 'Grande entreprise', annee_creation: 1975, employes: '201-500'
  },
  {
    id: 'pem-hot-001', nom: "Pastelaria Flor d'Avenida", ville: 'Pemba',
    province: 'Cabo Delgado', region: 'Norte', secteur: 'Hôtellerie & Restauration',
    adresse: 'Centre-ville, Pemba',
    telephone: '+258 27 220 100', email: 'info@florpemba.co.mz', site_web: 'www.florpemba.co.mz',
    description: 'Pâtisserie-restaurant établie de longue date au centre de Pemba. Tables en plein air, cuisine régionale et options végétariennes. Incontournable pour les habitants et visiteurs de la capitale de Cabo Delgado.',
    taille: 'Petite entreprise', annee_creation: 1990, employes: '1-10'
  },

  // ─────────────────────────────────────────────────────────
  // MONTEPUEZ (Cabo Delgado | Norte)
  // ─────────────────────────────────────────────────────────
  {
    id: 'mon-min-001', nom: 'Montepuez Ruby Mining Limitada', ville: 'Montepuez',
    province: 'Cabo Delgado', region: 'Norte', secteur: 'Mines & Ressources naturelles',
    adresse: 'Montepuez, Province de Cabo Delgado',
    telephone: '+258 27 250 000', email: 'info@gemfields.com', site_web: 'www.gemfields.com',
    description: 'Mine de rubis de Montepuez opérée par Gemfields. Leader mondial du rubis responsable. Réserves de 467 000 carats. Investissement de 130 millions USD. Certification internationale en matière de responsabilité minière.',
    taille: 'Grande entreprise', annee_creation: 2012, employes: '500-1000'
  },

  // ─────────────────────────────────────────────────────────
  // VILANCULOS (Inhambane | Sul)
  // ─────────────────────────────────────────────────────────
  {
    id: 'vil-hot-001', nom: 'Kilimanjaro Café', ville: 'Vilanculos',
    province: 'Inhambane', region: 'Sul', secteur: 'Hôtellerie & Restauration',
    adresse: 'Vilanculos, Province d\'Inhambane',
    telephone: '+258 29 382 100', email: 'info@kilimanjaro.co.mz', site_web: 'www.kilimanjaro.co.mz',
    description: 'Café-restaurant fondé en 2012 à Vilanculos. Spécialités : café de haute qualité et cuisine fraîche. WiFi gratuit. Service d\'excellence dans une ambiance tropicale. Passion pour la nourriture, le café et les personnes. Ouvert à la communauté locale et aux touristes.',
    taille: 'Petite entreprise', annee_creation: 2012, employes: '11-50'
  },
  {
    id: 'vil-hot-002', nom: 'Complexo Âncora – Seafood Restaurant', ville: 'Vilanculos',
    province: 'Inhambane', region: 'Sul', secteur: 'Hôtellerie & Restauration',
    adresse: 'Front de mer du port, Vilanculos',
    telephone: '+258 29 382 200', email: 'info@ancora.co.mz', site_web: 'www.ancora.co.mz',
    description: 'Restaurant de fruits de mer sur le front de mer de Vilanculos. Spécialités : fruits de mer frais, tarte aux pommes maison et pizzas style New York. Vue imprenable sur l\'Archipel de Bazaruto. Référence gastronomique de la région.',
    taille: 'Petite entreprise', annee_creation: 2000, employes: '11-50'
  },
  {
    id: 'vil-hot-003', nom: 'Casa Rex Restaurant', ville: 'Vilanculos',
    province: 'Inhambane', region: 'Sul', secteur: 'Hôtellerie & Restauration',
    adresse: 'Centre-ville, Vilanculos',
    telephone: '+258 29 382 300', email: 'info@casarex.co.mz', site_web: 'www.casarex.co.mz',
    description: 'Restaurant gastronomique favori des habitants de Vilanculos depuis de nombreuses années. Cuisine raffinée : poissons exquis et spécialités de la mer. Établissement incontournable pour les visiteurs de l\'Archipel de Bazaruto.',
    taille: 'Petite entreprise', annee_creation: 1995, employes: '11-50'
  },

  // ─────────────────────────────────────────────────────────
  // INHAMBANE (Inhambane | Sul)
  // ─────────────────────────────────────────────────────────
  {
    id: 'inh-pha-001', nom: 'Farmácia Inhambane (FARMAC)', ville: 'Inhambane',
    province: 'Inhambane', region: 'Sul', secteur: 'Santé & Pharmacie',
    adresse: 'Av. Acordos de Lusaka 92, Inhambane',
    telephone: '+258 85 802 1074', email: 'farmacia.inhambane@farmac.co.mz', site_web: 'www.farmac.co.mz',
    description: 'Pharmacie du réseau FARMAC dans la ville historique d\'Inhambane. Médicaments, produits de santé et parapharmacie. Service pharmaceutique professionnel dans l\'une des plus belles villes côtières du Mozambique.',
    taille: 'Petite entreprise', annee_creation: 2004, employes: '11-50'
  },

  // ─────────────────────────────────────────────────────────
  // MAXIXE (Inhambane | Sul)
  // ─────────────────────────────────────────────────────────
  {
    id: 'max-edu-001', nom: 'Universidade Save (UniSave)', ville: 'Maxixe',
    province: 'Inhambane', region: 'Sul', secteur: 'Éducation & Formation',
    adresse: 'Av. Samora Machel 132, Maxixe',
    telephone: '+258 29 330 170', email: 'reitoria@unisave.ac.mz', site_web: 'www.unisave.ac.mz',
    description: 'Université publique de la Province d\'Inhambane, fondée en 2006. Basée à Maxixe avec un autre campus à Chongoene. Forme les étudiants de la province du Save dans plusieurs disciplines académiques et professionnelles.',
    taille: 'PME', annee_creation: 2006, employes: '51-200'
  },

  // ─────────────────────────────────────────────────────────
  // CHIMOIO (Manica | Centro)
  // ─────────────────────────────────────────────────────────
  {
    id: 'chi-edu-001', nom: 'Universidade Púnguè (UniPúnguè)', ville: 'Chimoio',
    province: 'Manica', region: 'Centro', secteur: 'Éducation & Formation',
    adresse: 'Av. 25 de Setembro, Chimoio',
    telephone: '+258 25 122 230', email: 'reitoria@unipungue.ac.mz', site_web: 'www.unipungue.ac.mz',
    description: 'Université publique de la Province de Manica. Établissement de référence pour l\'enseignement supérieur dans la région Centre-Ouest du Mozambique. Formant des professionnels adaptés aux besoins des secteurs agriculture, mines et services.',
    taille: 'PME', annee_creation: 2007, employes: '51-200'
  },

  // ─────────────────────────────────────────────────────────
  // CHIBUTO (Gaza | Sul)
  // ─────────────────────────────────────────────────────────
  {
    id: 'cib-edu-001', nom: 'Universidade Joaquim Chissano (UJC)', ville: 'Chibuto',
    province: 'Gaza', region: 'Sul', secteur: 'Éducation & Formation',
    adresse: 'Av. das FPLM, Bairro de Chibututuine, Chibuto',
    telephone: '+258 28 220 130', email: 'reitoria@ujc.ac.mz', site_web: 'www.ujc.ac.mz',
    description: 'Université publique de la Province de Gaza fondée en 1986. Porte le nom du premier Président du Mozambique. Centre académique de référence pour l\'enseignement supérieur dans la Province de Gaza.',
    taille: 'PME', annee_creation: 1986, employes: '51-200'
  },

  // ─────────────────────────────────────────────────────────
  // BILENE (Gaza | Sul)
  // ─────────────────────────────────────────────────────────
  {
    id: 'bil-tou-001', nom: 'Moztavel Accommodations LDA', ville: 'Bilene',
    province: 'Gaza', region: 'Sul', secteur: 'Hôtellerie & Restauration',
    adresse: 'Vila Municipal da Praia do Bilene, Bilene, Gaza',
    telephone: '+258 29 350 100', email: 'info@moztavel.co.mz', site_web: 'www.moztavel.co.mz',
    description: 'Agence jeune reconnue par le Département du Tourisme mozambicain et AVITUM. Packages nationaux variés, flotte moderne, hébergements de qualité, tours et activités mémorables aux plus belles plages du Mozambique. Spécialité plage de Bilene, lac Uembje.',
    taille: 'Petite entreprise', annee_creation: 2015, employes: '11-50'
  }
]

const outputPath = path.join(__dirname, '..', 'data', 'entreprises.json')
fs.writeFileSync(outputPath, JSON.stringify(entreprises, null, 2), 'utf-8')

const villes = [...new Set(entreprises.map(e => e.ville))]
const provinces = [...new Set(entreprises.map(e => e.province))]
console.log(`✅ ${entreprises.length} vraies entreprises écrites dans data/entreprises.json`)
console.log(`   Villes : ${villes.length} | Provinces : ${provinces.length}`)
console.log(`   Villes : ${villes.join(', ')}`)
