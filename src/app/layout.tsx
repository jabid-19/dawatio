import type { Metadata } from 'next'
import { preload } from 'react-dom'
import { Toaster } from 'sonner'
import { AuthProvider } from '@/lib/auth-context'
import { LanguageProvider } from '@/lib/language-context'
import { getLang } from '@/lib/i18n/server'
import { SITE_URL } from '@/lib/site'
import './fonts.css'
import './globals.css'

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: 'Dawatio — Invite with elegance',
    template: '%s | Dawatio',
  },
  description: 'Create beautiful digital invitation websites for weddings, birthdays, and every celebration — in minutes.',
  alternates: {
    canonical: '/',
  },
  openGraph: {
    type: 'website',
    siteName: 'Dawatio',
    title: 'Dawatio — Invite with elegance',
    description: 'Create beautiful digital invitation websites for weddings, birthdays, and every celebration — in minutes.',
    images: [{ url: '/og-image.png', width: 1200, height: 630, alt: 'Dawatio — Digital Invitation Studio' }],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Dawatio — Invite with elegance',
    description: 'Create beautiful digital invitation websites for weddings, birthdays, and every celebration — in minutes.',
    images: ['/og-image.png'],
  },
}

// The two fonts nearly every page starts with
const FIRST_FONTS = ['anek-bangla', 'hind-siliguri-400']

export default async function RootLayout({ children }: { children: React.ReactNode }) {
  const lang = await getLang()
  for (const font of FIRST_FONTS) {
    preload(`/fonts/${font}-${lang === 'bn' ? 'bengali' : 'latin'}.woff2`, { as: 'font', type: 'font/woff2', crossOrigin: 'anonymous' })
  }

  return (
    <html lang={lang}>
      <body>
        <LanguageProvider initialLang={lang}>
          <AuthProvider>
            {children}
            <Toaster
              position="bottom-right"
              toastOptions={{
                style: { fontFamily: 'var(--font-dm-sans, sans-serif)' },
              }}
            />
          </AuthProvider>
        </LanguageProvider>
      </body>
    </html>
  )
}
