import { MetadataRoute } from 'next'
import { entreprises, getVilles, getProvinces } from '@/lib/data'

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = 'https://annuaire-mozambique.com'

  const staticRoutes: MetadataRoute.Sitemap = [
    { url: baseUrl, lastModified: new Date(), changeFrequency: 'weekly', priority: 1 },
    { url: `${baseUrl}/recherche`, lastModified: new Date(), changeFrequency: 'weekly', priority: 0.8 },
    { url: `${baseUrl}/regions`, lastModified: new Date(), changeFrequency: 'monthly', priority: 0.8 },
    { url: `${baseUrl}/provinces`, lastModified: new Date(), changeFrequency: 'monthly', priority: 0.8 },
    { url: `${baseUrl}/carte`, lastModified: new Date(), changeFrequency: 'monthly', priority: 0.7 },
    { url: `${baseUrl}/statistiques`, lastModified: new Date(), changeFrequency: 'weekly', priority: 0.7 },
  ]

  const regionRoutes: MetadataRoute.Sitemap = ['Sul', 'Centro', 'Norte'].map(region => ({
    url: `${baseUrl}/regions/${region}`,
    lastModified: new Date(),
    changeFrequency: 'monthly' as const,
    priority: 0.85,
  }))

  const provinceRoutes: MetadataRoute.Sitemap = getProvinces().map(p => ({
    url: `${baseUrl}/provinces/${encodeURIComponent(p.nom)}`,
    lastModified: new Date(),
    changeFrequency: 'monthly' as const,
    priority: 0.8,
  }))

  const villeRoutes: MetadataRoute.Sitemap = getVilles().map(ville => ({
    url: `${baseUrl}/villes/${encodeURIComponent(ville)}`,
    lastModified: new Date(),
    changeFrequency: 'weekly' as const,
    priority: 0.9,
  }))

  const entrepriseRoutes: MetadataRoute.Sitemap = entreprises.map(e => ({
    url: `${baseUrl}/entreprises/${e.id}`,
    lastModified: new Date(),
    changeFrequency: 'monthly' as const,
    priority: 0.7,
  }))

  return [...staticRoutes, ...regionRoutes, ...provinceRoutes, ...villeRoutes, ...entrepriseRoutes]
}

