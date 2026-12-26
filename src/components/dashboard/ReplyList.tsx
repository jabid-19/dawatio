'use client'

import Badge from '@/components/ui/Badge'
import type { DawatEvent, RSVP } from '@/lib/dummy-data'
import { countPeople } from '@/lib/events-store'
import { ceremonyName, longDate } from '@/lib/i18n/invite'
import { useLanguage } from '@/lib/language-context'

export default function ReplyList({ event, replies }: { event: DawatEvent; replies: RSVP[] }) {
  const { t, lang, num } = useLanguage()

  if (replies.length === 0) {
    return <p className="rounded-3xl border border-border bg-surface px-5 py-8 text-center text-ink-muted">{t.dash.guests.empty}</p>
  }

  return (
    <ul className="divide-y divide-border rounded-3xl border border-border bg-surface">
      {replies.map((reply) => {
        const ceremonies = event.subEvents.filter((e) => reply.subEventIds.includes(e.id)).map((e) => ceremonyName(e.name, lang))
        return (
          <li key={reply.id} className="flex items-start justify-between gap-4 px-5 py-4">
            <div className="min-w-0">
              <p className="font-semibold">{reply.name}</p>
              {ceremonies.length > 0 && <p>{ceremonies.join(', ')}</p>}
              {reply.message && <p className="break-words">“{reply.message}”</p>}
              <p className="text-sm text-ink-muted">{[reply.phone, longDate(reply.respondedAt, lang)].filter(Boolean).join(', ')}</p>
            </div>
            <Badge variant={reply.attending ? 'success' : 'muted'} className="shrink-0 text-sm">
              {reply.attending ? t.dash.people(num(countPeople([reply]))) : t.dash.stats.no}
            </Badge>
          </li>
        )
      })}
    </ul>
  )
}
