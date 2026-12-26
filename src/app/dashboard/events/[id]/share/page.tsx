'use client'

import { use, useEffect, useState } from 'react'
import Link from 'next/link'
import { ArrowLeft } from 'lucide-react'
import { QRCodeSVG } from 'qrcode.react'
import ShareLink, { LinkButtons } from '@/components/dashboard/ShareLink'
import PhoneFrame from '@/components/landing/PhoneFrame'
import { isAnimated } from '@/components/templates/animated/AnimatedInvite'
import Input from '@/components/ui/Input'
import type { DawatEvent } from '@/lib/dummy-data'
import { getEventById } from '@/lib/events-store'
import { useLanguage } from '@/lib/language-context'
import { MAX_GUEST_NAME, getInviteUrl } from '@/lib/site'
import { TemplateRenderer } from '@/lib/template-utils'

export default function SharePage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = use(params)
  const { t } = useLanguage()
  const [event, setEvent] = useState<DawatEvent | null>(null)
  const [name, setName] = useState('')
  const guest = name.trim()
  const text = t.dash.sharePage

  useEffect(() => {
    setEvent(getEventById(id) ?? null)
  }, [id])

  if (!event) return null

  return (
    <div className="max-w-5xl p-5 lg:p-8">
      <Link href={`/dashboard/events/${id}`} className="mb-4 inline-flex min-h-11 items-center gap-2 text-ink-muted hover:text-ink">
        <ArrowLeft className="size-4" aria-hidden="true" />
        {event.title}
      </Link>
      <h1 className="font-festive text-3xl font-bold">{text.title}</h1>

      <div className="mt-6 grid items-start gap-8 lg:grid-cols-[1fr_332px]">
        <div className="space-y-5">
          <section className="rounded-3xl border border-border bg-surface p-5">
            <h2 className="mb-3 font-festive text-xl font-bold">{text.link}</h2>
            <ShareLink event={event} />
          </section>
          {isAnimated(event.template) && (
            <section className="space-y-4 rounded-3xl border border-border bg-surface p-5">
              <div>
                <h2 className="font-festive text-xl font-bold">{text.guest}</h2>
                <p className="text-ink-muted">{text.guestText}</p>
              </div>
              <Input id="guest" label={text.guestName} value={name} maxLength={MAX_GUEST_NAME} placeholder={text.guestExample} autoComplete="off" onChange={(e) => setName(e.target.value)} />
              {guest && <LinkButtons event={event} guest={guest} />}
            </section>
          )}
          <section className="flex flex-wrap items-center gap-5 rounded-3xl border border-border bg-surface p-5">
            <QRCodeSVG value={getInviteUrl(event.slug)} size={150} fgColor="#3B0F2E" />
            <div className="min-w-40 flex-1">
              <h2 className="font-festive text-xl font-bold">{text.qr}</h2>
              <p className="text-ink-muted">{text.qrText}</p>
            </div>
          </section>
        </div>

        <section>
          <PhoneFrame>
            <div className="h-full overflow-y-auto [--stage-h:620px]">
              <TemplateRenderer event={event} guest={guest} />
            </div>
          </PhoneFrame>
          <h2 className="mt-6 text-center font-medium text-ink-muted">{text.preview}</h2>
        </section>
      </div>
    </div>
  )
}
