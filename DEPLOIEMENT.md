# Guide de Déploiement — Annuaire Mozambique

## Prérequis

- **Node.js** 18.17 ou supérieur
- **pnpm** 8 ou supérieur (`npm install -g pnpm`)
- Aucune variable d'environnement requise (toutes les données sont statiques)

---

## Développement local

```bash
# Installer les dépendances
pnpm install

# Lancer le serveur de développement (port 3000 ou 3001)
pnpm dev
```

Accéder à : http://localhost:3000

---

## Build de production

```bash
pnpm build
```

Résultat attendu : `✓ Generating static pages (386/386)` — zéro erreur.

Le dossier `.next/` contient le build optimisé prêt à déployer.

---

## Mettre à jour les données

Les entreprises sont stockées dans `data/entreprises.json` (généré automatiquement).

Pour ajouter des entreprises :
1. Créer ou modifier un fichier dans `data/cities/` (format JSON, voir exemples existants)
2. Lancer la fusion : `node scripts/merge.js`
3. Rebuilder : `pnpm build`

Chaque entreprise doit inclure les champs :
```json
{
  "id": "ville-secteur-001",
  "nom": "...",
  "ville": "...",
  "province": "Maputo Cidade",
  "region": "Sul",
  "secteur": "...",
  "adresse": "...",
  "telephone": "+258 ...",
  "email": "...@...",
  "site_web": "www....",
  "description": "...",
  "taille": "PME",
  "annee_creation": 2010,
  "employes": "50-200"
}
```

Valeurs valides pour `region` : `"Sul"` | `"Centro"` | `"Norte"`

---

## Déploiement sur Vercel (recommandé)

```bash
# Installer la CLI Vercel
npm install -g vercel

# Depuis la racine du projet
vercel

# Production
vercel --prod
```

Ou importer le dépôt directement sur https://vercel.com/new.

Aucune configuration supplémentaire nécessaire — Vercel détecte automatiquement Next.js.

---

## Déploiement sur Netlify

1. Connecter le dépôt sur https://app.netlify.com
2. Build command : `pnpm build`
3. Publish directory : `.next`
4. Activer le plugin **@netlify/plugin-nextjs** (proposé automatiquement)

---

## Export statique (optionnel)

Si un hébergement statique pur est requis (sans serveur Node), ajouter dans `next.config.mjs` :

```js
const nextConfig = {
  output: 'export',
}
```

Puis `pnpm build` — les fichiers HTML statiques seront dans le dossier `out/`.

> Note : L'export statique désactive `sitemap.xml` dynamique et les routes API.

---

## Structure des URLs

| URL | Description |
|-----|-------------|
| `/` | Page d'accueil |
| `/recherche` | Recherche avec filtres région/ville/secteur |
| `/regions` | Liste des 3 régions |
| `/regions/Sul` | Région Sud |
| `/regions/Centro` | Région Centre |
| `/regions/Norte` | Région Nord |
| `/provinces` | Liste des 11 provinces |
| `/provinces/Maputo%20Cidade` | Page province (URL-encodée) |
| `/villes/Maputo` | Entreprises par ville |
| `/entreprises/[id]` | Fiche entreprise |
| `/carte` | Carte interactive du Mozambique |
| `/statistiques` | Statistiques générales |
| `/sitemap.xml` | Sitemap SEO (386 URLs) |

---

## Statistiques du projet

- **339 entreprises** répertoriées
- **21 villes** couvertes
- **11 provinces** (dont Maputo Cidade et Maputo Província séparées)
- **3 régions** : Sul, Centro, Norte
- **386 pages** générées statiquement
- **0 variable d'environnement** requise
