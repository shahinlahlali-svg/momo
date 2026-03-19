import type { Metadata } from 'next'
import { Playfair_Display, Raleway } from 'next/font/google'
import { Analytics } from '@vercel/analytics/next'
import './globals.css'

const playfair = Playfair_Display({ subsets: ["latin"], variable: "--font-sans" });
const raleway = Raleway({ subsets: ["latin"], variable: "--font-body" });

export const metadata: Metadata = {
  title: 'Le Cap de l\'Eau — Restaurant de Poissons & Fruits de Mer',
  description: 'Restaurant de poissons et fruits de mer à Sevran. Nouveau concept: choisissez vos poissons et crustacés à 29,90€/kg, cuisson à la plancha ou en friture. Tagines, couscous, paellas.',
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="fr">
      <body className={`${playfair.variable} ${raleway.variable} font-sans antialiased`}>
        {children}
        <Analytics />
      </body>
    </html>
  )
}
