import type { Metadata } from 'next'
import Hero from '@/components/landing/Hero'
import OccasionStrip from '@/components/landing/OccasionStrip'
import TemplatesPreview from '@/components/landing/TemplatesPreview'
import TryNames from '@/components/landing/TryNames'
import HowItWorks from '@/components/landing/HowItWorks'
import Pricing from '@/components/landing/Pricing'
import Footer from '@/components/landing/Footer'
import { SITE_URL } from '@/lib/site'
import { bn } from '@/lib/i18n/bn'
import { en } from '@/lib/i18n/en'
import { getLang } from '@/lib/i18n/server'

export async function generateMetadata(): Promise<Metadata> {
  const { title, description } = ((await getLang()) === 'en' ? en : bn).meta
  return { title: { absolute: title }, description, alternates: { canonical: '/' } }
}

const jsonLd = {
  '@context': 'https://schema.org',
  '@type': 'SoftwareApplication',
  name: 'Dawatio',
  applicationCategory: 'UtilitiesApplication',
  operatingSystem: 'Web',
  description: 'Create beautiful digital invitation websites for weddings, birthdays, and every celebration — in minutes.',
  url: SITE_URL,
  offers: [
    { '@type': 'Offer', name: 'Free', price: '0', priceCurrency: 'BDT' },
    { '@type': 'Offer', name: 'Basic', price: '299', priceCurrency: 'BDT' },
    { '@type': 'Offer', name: 'Wedding', price: '599', priceCurrency: 'BDT' },
    { '@type': 'Offer', name: 'Premium', price: '999', priceCurrency: 'BDT' },
  ],
}

export default function HomePage() {
  return (
    // Lets the hero colour run behind the menu
    <main className='-mt-[120px]'>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <Hero />
      <OccasionStrip />
      <TemplatesPreview />
      <TryNames />
      <HowItWorks />
      <Pricing />
      <Footer />
    </main>
  )
}
