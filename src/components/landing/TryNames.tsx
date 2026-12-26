'use client'

import { useState } from 'react'
import Link from 'next/link'
import { ANIMATED_TEMPLATES } from '@/lib/dummy-data'
import { TemplateRenderer, getPreviewEvent } from '@/lib/template-utils'
import { useLanguage } from '@/lib/language-context'
import { AlponaBorder } from './Alpona'
import PhoneFrame from './PhoneFrame'

const DESIGN = ANIMATED_TEMPLATES.find((t) => t.id === 'nouka')!

export default function TryNames() {
  const { t, lang } = useLanguage()
  const [bride, setBride] = useState('')
  const [groom, setGroom] = useState('')

  const [sampleBride, sampleGroom] = t.hero.couple
  const partner1 = bride.trim() || sampleBride
  const partner2 = groom.trim() || sampleGroom
  const event = { ...getPreviewEvent(DESIGN, lang), coupleNames: { partner1, partner2 } }

  const fields = [
    { id: 'bride', label: t.tryNames.bride, value: bride, onChange: setBride, placeholder: sampleBride },
    { id: 'groom', label: t.tryNames.groom, value: groom, onChange: setGroom, placeholder: sampleGroom },
  ]

  return (
    <section className="overflow-hidden bg-alta font-reading text-white">
      <AlponaBorder />
      <div className="mx-auto grid max-w-6xl items-center gap-14 px-5 py-16 sm:px-8 lg:grid-cols-2 lg:py-20">
        <div>
          <h2 className="font-festive text-4xl font-bold leading-tight sm:text-5xl">{t.tryNames.title}</h2>
          <p className="mt-4 max-w-md text-lg leading-relaxed">{t.tryNames.text}</p>

          <div className="mt-8 grid max-w-md gap-5">
            {fields.map((field) => (
              <div key={field.id}>
                <label htmlFor={field.id} className="mb-2 block font-medium">{field.label}</label>
                <input
                  id={field.id}
                  value={field.value}
                  onChange={(e) => field.onChange(e.target.value)}
                  placeholder={field.placeholder}
                  maxLength={24}
                  autoComplete="off"
                  className="h-14 w-full rounded-2xl bg-white px-5 font-festive text-xl text-plum outline-none placeholder:text-plum-muted/70 focus-visible:ring-4 focus-visible:ring-marigold"
                />
              </div>
            ))}
          </div>

          <Link
            href="/register"
            className="mt-8 inline-flex h-14 items-center rounded-full bg-marigold px-8 text-lg font-semibold text-plum transition-colors hover:bg-white focus-visible:outline-4 focus-visible:outline-offset-4 focus-visible:outline-white"
          >
            {t.tryNames.start}
          </Link>
        </div>

        <PhoneFrame>
          <div role="img" aria-label={`${t.tryNames.phone}: ${partner1}, ${partner2}`} className="[--stage-h:620px]">
            <div inert>
              <TemplateRenderer event={event} play="loop" />
            </div>
          </div>
        </PhoneFrame>
      </div>
      <AlponaBorder className="rotate-180" />
    </section>
  )
}
