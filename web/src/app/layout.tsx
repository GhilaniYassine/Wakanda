import type { Metadata, Viewport } from 'next'
import type { ReactNode } from 'react'
import '../design/tokens.css'
import '@fontsource-variable/fraunces'
import '@fontsource-variable/outfit'
import '../styles.css'
import '../immersive.css'

export const metadata: Metadata = {
  title: 'Musée de la Dernière Minute',
  description: "Vos souvenirs de 2046 s'effacent. Un couloir de 2006 à 2046, pour La Nuit de l'Info 2026.",
  icons: { icon: '/favicon.svg' },
}
export const viewport: Viewport = { colorScheme: 'dark' }

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="fr">
      <body>{children}</body>
    </html>
  )
}
