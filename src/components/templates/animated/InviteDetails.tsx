'use client'

import { useEffect, useRef, type ReactNode } from 'react'
import { motion } from 'motion/react'
import { MapPin } from 'lucide-react'
import type { DawatEvent } from '@/lib/dummy-data'
import type { RSVPFormData } from '@/lib/templates-data'
import type { Lang } from '@/lib/i18n/bn'
import { AlponaBorder } from '@/components/landing/Alpona'
import { ceremonyName, inviteDate, inviteTime, inviteWords, isArabic } from '@/lib/i18n/invite'
import { fadeUpAnim, viewport } from '@/lib/motion'
import { cn } from '@/lib/utils'
import { useVideoUrl } from '@/lib/video-store'
import CountdownTimer from '../shared/CountdownTimer'
import DawatBranding from '../shared/DawatBranding'
import Gallery from '../shared/Gallery'
import RSVPForm from '../shared/RSVPForm'

function Section({ title, children }: { title: string; children: ReactNode }) {
  return (
    <motion.section initial="initial" whileInView="animate" viewport={viewport} variants={fadeUpAnim} className="px-6 py-10">
      {title && <h2 className="mb-5 text-balance text-center font-festive text-3xl font-bold leading-tight text-(--c-primary)">{title}</h2>}
      {children}
    </motion.section>
  )
}

// Plays without sound while it is on screen. Guests can turn the sound on.
function InviteVideo({ src }: { src: string }) {
  const ref = useRef<HTMLVideoElement>(null)

  useEffect(() => {
    const video = ref.current
    if (!video || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) video.play().catch(() => {}) // the play button is still there
        else video.pause()
      },
      { threshold: 0.5 },
    )
    observer.observe(video)
    return () => observer.disconnect()
  }, [src])

  return <video ref={ref} src={src} muted loop playsInline controls className="max-h-[80svh] w-full rounded-3xl bg-black" />
}

interface InviteDetailsProps {
  event: DawatEvent
  lang: Lang
  guest?: string
  onRsvpSubmit: (data: RSVPFormData) => void
}

export default function InviteDetails({ event, lang, guest, onRsvpSubmit }: InviteDetailsProps) {
  const text = inviteWords(event)
  const show = (key: 'about' | 'countdown' | 'schedule' | 'gallery' | 'rsvp') => event.templateContent?.sections?.[key] !== false
  const photos = event.templateContent?.galleryImages ?? []
  const videoUrl = useVideoUrl(event.templateContent?.video)
  const parents = (['partner1', 'partner2'] as const).filter((p) => event.coupleNames?.[p] && event.coupleParents?.[p]?.trim())
  const host = event.hostName && event.hostName !== event.title ? event.hostName : null

  return (
    <div className="bg-(--c-surface) text-(--c-text)">
      <div className="bg-(--c-primary) text-(--c-surface)">
        <AlponaBorder />
      </div>

      {event.coverImage && (
        <motion.div initial="initial" whileInView="animate" viewport={viewport} variants={fadeUpAnim} className="px-6 pt-10">
          <img src={event.coverImage} alt={event.title} className="w-full rounded-3xl border-4 border-(--c-secondary)" />
        </motion.div>
      )}

      {show('about') && (guest || event.description || parents.length > 0 || host) && (
        <Section title={text.about}>
          {guest && <p className="mb-3 text-center font-festive text-xl font-bold">{text.dear} {guest},</p>}
          {event.description && <p className="text-pretty text-center text-lg leading-relaxed">{event.description}</p>}
          {parents.length > 0 && (
            <dl className={cn('mt-6 grid gap-4 text-center', parents.length === 2 && 'grid-cols-2')}>
              {parents.map((p) => (
                <div key={p}>
                  <dt className="font-festive text-2xl font-bold leading-snug text-(--c-primary)">{event.coupleNames![p]}</dt>
                  <dd>
                    <span className="block text-(--c-muted)">{text.parents}</span>
                    <span className="block text-balance font-medium">{event.coupleParents![p]}</span>
                  </dd>
                </div>
              ))}
            </dl>
          )}
          {host && (
            <p className="mt-6 text-center">
              <span className="block text-(--c-muted)">{text.host}</span>
              <span className="font-festive text-xl font-bold">{host}</span>
            </p>
          )}
        </Section>
      )}

      {show('countdown') && (
        <Section title={text.countdown}>
          <CountdownTimer
            targetDate={event.eventDate}
            lang={lang}
            className="grid-cols-4! gap-2! font-festive"
            colors={{ box: 'var(--c-primary)', number: 'var(--c-surface)', label: 'var(--c-surface)' }}
          />
        </Section>
      )}

      {show('schedule') && event.subEvents.length > 0 && (
        <Section title={text.schedule}>
          <ul className="grid gap-4">
            {event.subEvents.map((item) => {
              const date = inviteDate(item.date || event.eventDate, lang)
              return (
                <li key={item.id} className="flex gap-4 rounded-3xl bg-white p-4">
                  {date && (
                    <div className="grid h-fit w-20 shrink-0 overflow-hidden rounded-2xl text-center">
                      <span className="bg-(--c-primary) py-1 text-sm font-medium text-(--c-surface)">{date.month}</span>
                      <span className="bg-(--c-secondary) py-1.5 font-festive text-4xl font-bold leading-none text-(--c-text)">{date.day}</span>
                    </div>
                  )}
                  <div className="min-w-0">
                    <h3 className="font-festive text-xl font-bold leading-snug">{ceremonyName(item.name, lang)}</h3>
                    <p>{[date?.weekday, item.time && inviteTime(item.time, lang)].filter(Boolean).join(', ')}</p>
                    {item.venue && (
                      <>
                        <p className="text-(--c-muted)">{item.venue}</p>
                        <a
                          href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(item.venue)}`}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="mt-1 inline-flex min-h-11 items-center gap-1.5 font-semibold text-(--c-primary) underline underline-offset-4"
                        >
                          <MapPin className="size-4" aria-hidden="true" />
                          {text.map}
                        </a>
                      </>
                    )}
                  </div>
                </li>
              )
            })}
          </ul>
        </Section>
      )}

      {show('gallery') && photos.length > 0 && (
        <Section title={text.gallery}>
          <Gallery images={photos} columns={2} />
        </Section>
      )}

      {videoUrl && (
        <Section title={text.video}>
          <InviteVideo src={videoUrl} />
        </Section>
      )}

      {show('rsvp') && (
        <Section title={text.rsvp}>
          <div className="rounded-3xl bg-white p-5">
            <RSVPForm
              subEvents={event.subEvents.map((e) => {
                const date = inviteDate(e.date || event.eventDate, lang)
                return { ...e, name: ceremonyName(e.name, lang), date: date ? `${date.day} ${date.month}` : '' }
              })}
              lang={lang}
              words={text}
              guest={guest}
              onSubmit={onRsvpSubmit}
              colors={{ button: 'var(--c-primary)', buttonText: 'var(--c-surface)', label: 'var(--c-text)', checkboxAccent: 'var(--c-primary)', successText: 'var(--c-text)' }}
            />
          </div>
        </Section>
      )}

      {text.closing && (
        <motion.p
          initial="initial"
          whileInView="animate"
          viewport={viewport}
          variants={fadeUpAnim}
          {...(isArabic(text.closing) && { lang: 'ar', dir: 'rtl' })}
          className={cn('text-balance px-8 pb-12 pt-2 text-center text-2xl font-bold leading-relaxed text-(--c-primary)', isArabic(text.closing) ? 'font-(family-name:--font-amiri)' : 'font-festive')}
        >
          {text.closing}
        </motion.p>
      )}

      <div className="bg-(--c-primary) text-(--c-surface)">
        <AlponaBorder className="rotate-180" />
        <DawatBranding show={event.plan === 'free'} lang={lang} />
      </div>
    </div>
  )
}
