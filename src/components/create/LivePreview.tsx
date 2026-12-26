'use client'

import PhoneFrame from '@/components/landing/PhoneFrame'
import { DawatEvent, EventType, SubEvent } from '@/lib/dummy-data'
import { useLanguage } from '@/lib/language-context'
import { TemplateRenderer } from '@/lib/template-utils'
import { TEMPLATE_CONFIGS } from '@/lib/templates-data'

export interface CreateFormState {
  type: EventType | null
  title: string
  date: string
  description: string
  template: string
  colorScheme: number
  coverImage: string | null
  ceremonies: SubEvent[]
  galleryImages: string[]
  video?: string
  sections: Partial<Record<string, boolean>>
  coupleNames?: { partner1: string; partner2: string }
  coupleParents?: { partner1: string; partner2: string }
  personName?: string
  companyName?: string
  hostName?: string
  message?: string
  language?: DawatEvent['language']
  wording?: DawatEvent['wording']
}

const isoDay = (ms: number) => new Date(ms).toISOString().split('T')[0]

export function formToEvent(form: CreateFormState): DawatEvent {
  // Names typed for another design stay in the form, but are left out here.
  const fields = TEMPLATE_CONFIGS.find((c) => c.id === form.template)?.supportedFields ?? []
  const only = <T,>(field: (typeof fields)[number], value: T) => (fields.includes(field) ? value : undefined)
  const today = isoDay(Date.now())

  return {
    id: 'preview',
    title: form.title,
    type: form.type ?? 'other',
    slug: 'preview',
    status: 'published',
    plan: 'free',
    createdAt: today,
    eventDate: form.date || today,
    expiresAt: isoDay(Date.now() + 30 * 86400000),
    coverImage: form.coverImage,
    subEvents: form.ceremonies,
    rsvpCount: 0,
    guestCount: 0,
    template: form.template,
    colorScheme: form.colorScheme,
    description: form.description,
    templateContent: { galleryImages: form.galleryImages, video: form.video, sections: form.sections },
    coupleNames: only('coupleNames', form.coupleNames),
    coupleParents: only('coupleNames', form.coupleParents),
    personName: only('personName', form.personName),
    companyName: only('companyName', form.companyName),
    hostName: only('hostName', form.hostName),
    message: only('message', form.message),
    language: form.language,
    wording: form.wording,
  }
}

// The whole invitation in a phone, already open. It follows the form as people type.
export function LivePreview({ event, className }: { event: DawatEvent; className?: string }) {
  const { t } = useLanguage()
  return (
    <div className={className}>
      <PhoneFrame className="h-[660px]">
        <div className="h-full overflow-y-auto [--stage-h:640px] [&::-webkit-scrollbar]:hidden">
          {/* View only, so its links can't lead away from the form */}
          <div inert>
            <TemplateRenderer event={{ ...event, title: event.title || t.create.untitled }} disableEffects />
          </div>
        </div>
      </PhoneFrame>
      <p className="mt-6 text-center text-ink-muted">{t.create.preview}</p>
    </div>
  )
}
