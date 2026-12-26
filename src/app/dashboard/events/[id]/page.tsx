'use client'

import { use, useEffect, useState } from 'react'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import { ArrowLeft, Eye, Pencil, Send } from 'lucide-react'
import InviteThumb from '@/components/dashboard/InviteThumb'
import ReplyList from '@/components/dashboard/ReplyList'
import { daysLabel } from '@/components/dashboard/EventCard'
import { buttonClass } from '@/components/ui/Button'
import { DawatEvent, PLAN_ORDER } from '@/lib/dummy-data'
import { countPeople, getEventById, getRsvps } from '@/lib/events-store'
import { ceremonyName, inviteTime, longDate } from '@/lib/i18n/invite'
import { useLanguage } from '@/lib/language-context'

export default function EventDetailPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = use(params)
  const { t, lang, num } = useLanguage()
  const [event, setEvent] = useState<DawatEvent | null | undefined>(undefined)

  useEffect(() => {
    setEvent(getEventById(id) ?? null)
  }, [id])

  if (event === undefined) return null
  if (event === null) notFound()

  const href = `/dashboard/events/${id}`
  const replies = getRsvps(id)
  const stats = [
    { label: t.dash.stats.replies, value: replies.length },
    { label: t.dash.stats.people, value: countPeople(replies) },
    { label: t.dash.stats.no, value: replies.filter((r) => !r.attending).length },
  ]

  return (
    <div className="max-w-4xl p-5 lg:p-8">
      <Link href="/dashboard" className="mb-4 inline-flex min-h-11 items-center gap-2 text-ink-muted hover:text-ink">
        <ArrowLeft className="size-4" aria-hidden="true" />
        {t.dash.nav.events}
      </Link>

      <div className="flex flex-col gap-6 sm:flex-row">
        <InviteThumb event={event} className="w-40 rounded-3xl" />
        <div className="flex min-w-0 flex-col items-start">
          <p className="text-ink-muted">
            {t.templates.categories[event.type]}, {t.dash.plan(t.pricing.plans[PLAN_ORDER[event.plan]])}
          </p>
          <h1 className="font-festive text-3xl font-bold leading-normal sm:text-4xl sm:leading-normal">{event.title}</h1>
          <p className="mt-1 text-lg">
            {longDate(event.eventDate, lang)}, <span className="font-semibold text-accent">{daysLabel(event.eventDate, t, num)}</span>
          </p>
          <div className="mt-6 flex flex-wrap gap-3 sm:mt-auto">
            <Link href={`${href}/share`} className={buttonClass()}><Send className="size-4" aria-hidden="true" />{t.dash.sharePage.title}</Link>
            <Link href={`${href}/edit`} className={buttonClass({ variant: 'outline' })}><Pencil className="size-4" aria-hidden="true" />{t.dash.edit}</Link>
            <Link href={`/i/${event.slug}`} target="_blank" className={buttonClass({ variant: 'outline' })}><Eye className="size-4" aria-hidden="true" />{t.dash.view}</Link>
          </div>
        </div>
      </div>

      <dl className="mt-8 grid grid-cols-3 divide-x divide-border rounded-3xl border border-border bg-surface text-center">
        {stats.map(({ label, value }) => (
          <div key={label} className="flex flex-col-reverse px-2 py-4">
            <dt className="text-ink-muted">{label}</dt>
            <dd className="font-festive text-3xl font-bold">{num(value)}</dd>
          </div>
        ))}
      </dl>

      <h2 className="mb-3 mt-10 font-festive text-2xl font-bold">{t.dash.schedule}</h2>
      <ul className="divide-y divide-border rounded-3xl border border-border bg-surface">
        {event.subEvents.map((item) => {
          const people = countPeople(replies.filter((r) => r.subEventIds.includes(item.id)))
          return (
            <li key={item.id} className="flex items-start justify-between gap-4 px-5 py-4">
              <div className="min-w-0">
                <p className="font-festive text-lg font-bold">{ceremonyName(item.name, lang)}</p>
                <p>{longDate(item.date || event.eventDate, lang)}, {inviteTime(item.time, lang)}</p>
                {item.venue && <p className="text-ink-muted">{item.venue}</p>}
              </div>
              {people > 0 && <p className="shrink-0 font-semibold">{t.dash.people(num(people))}</p>}
            </li>
          )
        })}
      </ul>

      <div className="mb-3 mt-10 flex items-center justify-between gap-4">
        <h2 className="font-festive text-2xl font-bold">{t.dash.latest}</h2>
        {replies.length > 3 && (
          <Link href={`${href}/guests`} className="flex min-h-11 items-center font-semibold text-accent underline underline-offset-4">{t.dash.seeAll}</Link>
        )}
      </div>
      <ReplyList event={event} replies={replies.slice(0, 3)} />
    </div>
  )
}
