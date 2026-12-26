'use client'

import { useState, useCallback, useMemo } from 'react'
import { toast } from 'sonner'
import { addNewEvent, clearDraft, getEventBySlug } from '@/lib/events-store'
import { EventType, DawatEvent, Template, VISIBLE_TEMPLATES } from '@/lib/dummy-data'
import { TEMPLATE_CONFIGS } from '@/lib/templates-data'
import { defaultCeremonies } from '@/lib/i18n/invite'
import { useCreateDraft } from '@/lib/useCreateDraft'
import { useLanguage } from '@/lib/language-context'
import { TemplateGallery } from '@/components/create/TemplateGallery'
import { DetailsForm } from '@/components/create/DetailsForm'
import { CustomizeForm } from '@/components/create/CustomizeForm'
import { SuccessScreen } from '@/components/create/SuccessScreen'
import { LivePreview, formToEvent, type CreateFormState } from '@/components/create/LivePreview'
import { StickyPreviewMobile } from '@/components/create/StickyPreviewMobile'

const initialForm: CreateFormState = {
  type: null,
  title: '',
  date: '',
  description: '',
  template: '',
  colorScheme: 1,
  coverImage: null,
  ceremonies: [],
  galleryImages: [],
  sections: {},
}

export default function CreatePage() {
  const { t, lang, num } = useLanguage()
  const [step, setStep] = useState<1 | 2 | 3>(1)
  const [form, setForm] = useState<CreateFormState>(initialForm)
  const [submitting, setSubmitting] = useState(false)
  const [createdEvent, setCreatedEvent] = useState<DawatEvent | null>(null)

  const templateConfig = TEMPLATE_CONFIGS.find((c) => c.id === form.template)
  const totalSteps = templateConfig?.isComplex === false ? 2 : 3
  const event = useMemo(() => formToEvent(form), [form])

  const handleRestore = useCallback((draft: CreateFormState) => {
    const available = VISIBLE_TEMPLATES.some((d) => d.id === draft.template)
    if (!available && !draft.title) return // nothing worth keeping
    // An old draft may use a design we have since hidden.
    setForm(available ? draft : { ...draft, template: '', colorScheme: 1 })
    toast(t.create.draft, {
      action: {
        label: t.create.discard,
        onClick: () => {
          setForm(initialForm)
          setStep(1)
          clearDraft()
        },
      },
      duration: 8000,
    })
  }, [t])

  useCreateDraft(form, handleRestore, !createdEvent)

  function goTo(next: 1 | 2 | 3) {
    setStep(next)
    window.scrollTo(0, 0)
  }

  function selectDesign(template: Template, scheme = 1) {
    const language = form.language ?? lang
    // Keep what is already typed. Untouched ceremonies follow the new design.
    const typed = form.ceremonies.some((c) => c.date || c.venue)
    setForm({
      ...form,
      template: template.id,
      type: template.category as EventType,
      colorScheme: scheme,
      language,
      ceremonies: typed ? form.ceremonies : defaultCeremonies(template.id, language),
    })
  }

  function handleCreate() {
    setSubmitting(true)
    const id = Date.now().toString(36)
    // Bangla titles leave nothing to build a link from
    let slug = form.title.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, '') || `dawat-${id}`
    if (getEventBySlug(slug)) slug = `${slug}-${id}`

    const newEvent = { ...event, id: `evt_new_${id}`, slug }
    if (addNewEvent(newEvent)) {
      clearDraft()
      setCreatedEvent(newEvent)
      window.scrollTo(0, 0)
    } else {
      toast.error(t.create.saveError)
    }
    setSubmitting(false)
  }

  if (createdEvent) return <SuccessScreen event={createdEvent} />

  return (
    <div className="p-5 lg:p-8">
      <div className="mb-6">
        <div className="mb-3 flex items-center justify-between gap-4">
          <h1 className="font-festive text-3xl font-bold">{t.create.steps[step - 1]}</h1>
          <p className="shrink-0 text-ink-muted">{t.create.step(num(step), num(totalSteps))}</p>
        </div>
        <div className="h-1.5 overflow-hidden rounded-full bg-border">
          <div className="h-full rounded-full bg-marigold transition-[width] duration-300" style={{ width: `${(step / totalSteps) * 100}%` }} />
        </div>
      </div>

      {step === 1 ? (
        <TemplateGallery
          selected={form.template}
          selectedScheme={form.colorScheme}
          onSelect={selectDesign}
          onSchemeChange={(colorScheme) => setForm({ ...form, colorScheme })}
          onAdvance={() => goTo(2)}
        />
      ) : (
        <>
          <StickyPreviewMobile event={event} />
          <div className="mt-6 grid grid-cols-1 items-start gap-10 lg:mt-0 lg:grid-cols-[minmax(0,40rem)_332px]">
            {step === 2 ? (
              <DetailsForm
                form={form}
                templateConfig={templateConfig}
                onChange={setForm}
                onBack={() => goTo(1)}
                onNext={() => goTo(3)}
                onSubmit={handleCreate}
                submitting={submitting}
                isLastStep={totalSteps === 2}
              />
            ) : (
              <CustomizeForm
                form={form}
                templateConfig={templateConfig}
                onChange={setForm}
                onBack={() => goTo(2)}
                onSubmit={handleCreate}
                submitting={submitting}
              />
            )}
            <LivePreview event={event} className="sticky top-8 hidden lg:block" />
          </div>
        </>
      )}
    </div>
  )
}
