'use client'

import dynamic from 'next/dynamic'
import { I18nProvider } from '../i18n/I18n'
import { ServicesProvider } from '../services/Services'

// The museum reads the URL fragment and media queries on its first render, so it is client only.
const App = dynamic(() => import('../App').then((m) => m.App), { ssr: false })

export function ClientMuseum() {
  return (
    <I18nProvider>
      <ServicesProvider>
        <App />
      </ServicesProvider>
    </I18nProvider>
  )
}
