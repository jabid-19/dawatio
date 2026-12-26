'use client'

import Link from 'next/link'
import Image from 'next/image'
import { useLanguage } from '@/lib/language-context'
import { AlponaBorder } from './Alpona'

export default function Footer() {
  const { t, lang } = useLanguage()
  const year = new Date().getFullYear().toLocaleString(lang === 'bn' ? 'bn-BD' : 'en-US', { useGrouping: false })

  const columns = [
    {
      title: t.footer.product,
      links: [
        { label: t.footer.how, href: '/#how-it-works' },
        { label: t.nav.templates, href: '/templates' },
        { label: t.nav.pricing, href: '/pricing' },
      ],
    },
    {
      title: t.footer.account,
      links: [
        { label: t.nav.login, href: '/login' },
        { label: t.footer.register, href: '/register' },
      ],
    },
  ]

  return (
    <footer className="bg-plum font-reading text-white">
      <AlponaBorder className="text-marigold" />
      <div className="mx-auto max-w-6xl px-5 pb-10 pt-14 sm:px-8">
        <div className="grid gap-12 md:grid-cols-[2fr_1fr_1fr]">
          <div>
            <Image src="/logo.png" alt="Dawatio" width={72} height={72} />
            <p className="mt-5 max-w-sm text-lg leading-relaxed">{t.footer.text}</p>
          </div>
          {columns.map((column) => (
            <div key={column.title}>
              <h2 className="font-festive text-xl font-bold text-marigold">{column.title}</h2>
              <ul className="mt-3">
                {column.links.map(({ label, href }) => (
                  <li key={href}>
                    <Link href={href} className="inline-block py-1.5 underline-offset-4 hover:underline">{label}</Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
        <p className="mt-12 border-t border-white/20 pt-6 text-white/80">&copy; {year} Dawatio. {t.footer.made}</p>
      </div>
    </footer>
  )
}
