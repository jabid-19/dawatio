'use client'

import Link from 'next/link'
import { buttonClass } from '@/components/ui/Button'
import { useLanguage } from '@/lib/language-context'

export default function NotFound() {
  const { t } = useLanguage()
  return (
    <div className="flex min-h-dvh flex-col items-center justify-center bg-cream px-5 text-center font-reading text-ink">
      <h1 className="font-festive text-4xl font-bold leading-normal">{t.notFound.title}</h1>
      <p className="mb-6 mt-2 max-w-md text-lg text-ink-muted">{t.notFound.text}</p>
      <Link href="/register" className={buttonClass()}>{t.notFound.button}</Link>
    </div>
  )
}
