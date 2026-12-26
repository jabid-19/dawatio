import type { Metadata } from 'next'
import TemplatesPreview from '@/components/landing/TemplatesPreview'
import Footer from '@/components/landing/Footer'
import { bn } from '@/lib/i18n/bn'
import { en } from '@/lib/i18n/en'
import { getLang } from '@/lib/i18n/server'

export async function generateMetadata(): Promise<Metadata> {
  const t = (await getLang()) === 'bn' ? bn : en
  return {
    title: t.templates.pageTitle,
    description: t.templates.pageText,
    alternates: { canonical: '/templates' },
  }
}

export default function TemplatesPage() {
  return (
    <main>
      <TemplatesPreview full />
      <Footer />
    </main>
  )
}
