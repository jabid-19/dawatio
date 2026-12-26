'use client'

import { use, useEffect, useState } from 'react'
import { notFound } from 'next/navigation'
import { addRsvp, getEventBySlug } from '@/lib/events-store'
import { DawatEvent } from '@/lib/dummy-data'
import { getGuestFromUrl } from '@/lib/site'
import TemplateRenderer from '@/components/templates/TemplateRenderer'

export default function InvitePage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = use(params)
  const [event, setEvent] = useState<DawatEvent | null | undefined>(undefined)
  const [guest, setGuest] = useState('')

  useEffect(() => {
    const e = getEventBySlug(slug)
    setEvent(e ?? null)

    const readGuest = () => setGuest(getGuestFromUrl())
    readGuest()
    window.addEventListener('hashchange', readGuest)
    return () => window.removeEventListener('hashchange', readGuest)
  }, [slug])

  if (event === undefined) return null
  if (event === null) notFound()

  return <TemplateRenderer key={guest} event={event!} guest={guest} onRsvpSubmit={(data) => addRsvp(event!.id, data)} />
}
