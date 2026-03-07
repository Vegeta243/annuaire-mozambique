import type { Metadata } from 'next'
import './globals.css'
import Header from '@/components/Header'
import Footer from '@/components/Footer'

export const metadata: Metadata = {
  title: {
    default: 'Annuaire Mozambique',
    template: '%s | Annuaire Mozambique',
  },
  description:
    '339+ entreprises dans 11 provinces du Mozambique — Maputo, Beira, Nampula, Pemba, Nacala, Quelimane et plus. Annuaire complet par région, province et ville.',
  keywords: [
    'mozambique', 'entreprises', 'annuaire', 'maputo', 'beira', 'nampula',
    'nacala', 'pemba', 'cabo delgado', 'provinces', 'régions', 'business',
    'sofala', 'tete', 'zambezia', 'quilimane', 'inhambane',
  ],
  openGraph: {
    title: 'Annuaire des Entreprises du Mozambique',
    description: '339+ entreprises répertoriées dans 11 provinces et 3 régions — Sul, Centro, Norte',
    locale: 'fr_FR',
    type: 'website',
  },
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="fr">
      <body className="antialiased bg-gray-50 text-gray-900">
        <Header />
        <main className="min-h-screen">{children}</main>
        <Footer />
      </body>
    </html>
  )
}
