'use client'

import Link from 'next/link'
import { buttonClass } from '@/components/ui/Button'
import { ANIMATED_TEMPLATES } from '@/lib/dummy-data'
import { getPreviewEvent } from '@/lib/template-utils'
import { useLanguage } from '@/lib/language-context'
import InviteThumb from './InviteThumb'

export default function EmptyState() {
  const { t, lang } = useLanguage()
  return (
    <div className="flex flex-col items-center px-4 py-12 text-center">
      <InviteThumb event={getPreviewEvent(ANIMATED_TEMPLATES[0], lang)} play="loop" className="w-40 rounded-3xl" />
      <h2 className="mt-6 font-festive text-2xl font-bold">{t.dash.emptyTitle}</h2>
      <p className="mb-6 mt-1 max-w-sm text-ink-muted">{t.dash.emptyText}</p>
      <Link href="/dashboard/create" className={buttonClass()}>{t.dash.emptyButton}</Link>
    </div>
  )
}
