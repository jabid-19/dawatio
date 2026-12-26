'use client'

import Link from 'next/link'
import { Eye, Pencil, Send } from 'lucide-react'
import type { DawatEvent } from '@/lib/dummy-data'
import { getRsvps } from '@/lib/events-store'
import type { Dictionary } from '@/lib/i18n/bn'
import { longDate } from '@/lib/i18n/invite'
import { useLanguage } from '@/lib/language-context'
import { daysUntil } from '@/lib/utils'
import InviteThumb from './InviteThumb'

export function daysLabel(date: string, t: Dictionary, num: (n: number) => string) {
  const days = daysUntil(date)
  return days > 0 ? t.dash.left(num(days)) : days === 0 ? t.dash.today : t.dash.passed
}

const ACTION = 'flex h-12 flex-1 items-center justify-center gap-2 font-medium text-ink-muted transition-colors hover:bg-cream hover:text-ink'

export default function EventCard({ event }: { event: DawatEvent }) {
  const { t, lang, num } = useLanguage()
  const href = `/dashboard/events/${event.id}`

  return (
    <article className="overflow-hidden rounded-3xl border border-border bg-surface transition-shadow hover:shadow-(--shadow-float)">
      <div className="flex gap-4 p-3">
        <div className="relative shrink-0">
          <InviteThumb event={event} className="w-[120px] rounded-2xl" />
          <Link href={href} tabIndex={-1} aria-hidden="true" className="absolute inset-0" />
        </div>
        <div className="flex min-w-0 flex-1 flex-col items-start py-1">
          <p className="text-ink-muted">{t.templates.categories[event.type]}</p>
          <h2 className="font-festive text-xl font-bold leading-normal">
            <Link href={href} className="hover:text-accent">{event.title}</Link>
          </h2>
          <p className="mt-1">{longDate(event.eventDate, lang)}</p>
          <p className="font-semibold text-accent">{daysLabel(event.eventDate, t, num)}</p>
          <Link href={`${href}/guests`} className="mt-auto flex min-h-11 items-center rounded-full bg-marigold/30 px-4 font-medium hover:bg-marigold/50">
            {t.dash.replies(num(getRsvps(event.id).length))}
          </Link>
        </div>
      </div>
      <div className="flex divide-x divide-border border-t border-border">
        <Link href={`${href}/edit`} className={ACTION}><Pencil className="size-4" aria-hidden="true" />{t.dash.edit}</Link>
        <Link href={`${href}/share`} className={ACTION}><Send className="size-4" aria-hidden="true" />{t.dash.share}</Link>
        <Link href={`/i/${event.slug}`} target="_blank" className={ACTION}><Eye className="size-4" aria-hidden="true" />{t.dash.view}</Link>
      </div>
    </article>
  )
}
