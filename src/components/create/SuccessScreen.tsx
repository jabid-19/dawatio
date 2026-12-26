'use client'

import Link from 'next/link'
import { Eye } from 'lucide-react'
import InviteThumb from '@/components/dashboard/InviteThumb'
import ShareLink from '@/components/dashboard/ShareLink'
import { buttonClass } from '@/components/ui/Button'
import type { DawatEvent } from '@/lib/dummy-data'
import { useLanguage } from '@/lib/language-context'

export function SuccessScreen({ event }: { event: DawatEvent }) {
  const { t } = useLanguage()
  return (
    <div className="mx-auto max-w-lg px-5 py-8 text-center">
      <InviteThumb event={event} play="loop" className="mx-auto w-44 rounded-3xl shadow-(--shadow-float)" />
      <h1 className="mt-6 font-festive text-4xl font-bold leading-normal">{t.create.doneTitle}</h1>
      <p className="mb-6 text-lg text-ink-muted">{t.create.doneText}</p>
      <div className="rounded-3xl border border-border bg-surface p-5 text-left">
        <ShareLink event={event} />
      </div>
      <div className="mt-5 grid gap-3 sm:grid-cols-2">
        <Link href={`/i/${event.slug}`} target="_blank" className={buttonClass({ variant: 'outline' })}>
          <Eye className="size-4" aria-hidden="true" />
          {t.dash.viewInvite}
        </Link>
        <Link href="/dashboard" className={buttonClass({ variant: 'outline' })}>{t.dash.nav.events}</Link>
      </div>
    </div>
  )
}
