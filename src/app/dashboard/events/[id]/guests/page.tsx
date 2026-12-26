'use client'

import { use, useEffect, useState } from 'react'
import Link from 'next/link'
import { ArrowLeft } from 'lucide-react'
import ReplyList from '@/components/dashboard/ReplyList'
import DemoNote from '@/components/ui/DemoNote'
import type { DawatEvent } from '@/lib/dummy-data'
import { countPeople, getEventById, getRsvps } from '@/lib/events-store'
import { useLanguage } from '@/lib/language-context'
import { cn } from '@/lib/utils'

type Filter = 'all' | 'yes' | 'no'

export default function GuestsPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = use(params)
  const { t, num } = useLanguage()
  const [event, setEvent] = useState<DawatEvent | null>(null)
  const [filter, setFilter] = useState<Filter>('all')

  useEffect(() => {
    setEvent(getEventById(id) ?? null)
  }, [id])

  if (!event) return null

  const all = getRsvps(id)
  const replies = { all, yes: all.filter((r) => r.attending), no: all.filter((r) => !r.attending) }
  const labels = { all: t.dash.guests.all, yes: t.dash.stats.yes, no: t.dash.stats.no }

  return (
    <div className="max-w-3xl p-5 lg:p-8">
      <Link href={`/dashboard/events/${id}`} className="mb-4 inline-flex min-h-11 items-center gap-2 text-ink-muted hover:text-ink">
        <ArrowLeft className="size-4" aria-hidden="true" />
        {event.title}
      </Link>
      <h1 className="font-festive text-3xl font-bold">{t.dash.guests.title}</h1>
      {all.length > 0 && <p className="text-lg text-ink-muted">{t.dash.people(num(countPeople(all)))}</p>}

      <div className="mb-5 mt-5 flex flex-wrap gap-2.5">
        {(['all', 'yes', 'no'] as const).map((key) => (
          <button
            key={key}
            type="button"
            aria-pressed={filter === key}
            onClick={() => setFilter(key)}
            className={cn(
              'h-12 cursor-pointer rounded-full border-2 px-5 font-semibold transition-colors',
              filter === key ? 'border-ink bg-ink text-white' : 'border-border bg-surface hover:border-ink',
            )}
          >
            {labels[key]} {num(replies[key].length)}
          </button>
        ))}
      </div>

      <ReplyList event={event} replies={replies[filter]} />
      <DemoNote className="mt-5">{t.dash.demoReplies}</DemoNote>
    </div>
  )
}
