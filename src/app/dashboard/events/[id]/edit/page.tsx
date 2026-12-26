'use client'

import { use, useEffect, useState } from 'react'
import Link from 'next/link'
import { useRouter } from 'next/navigation'
import { ArrowLeft, Check, Trash2 } from 'lucide-react'
import { toast } from 'sonner'
import CoverUpload from '@/components/create/CoverUpload'
import { CeremonyList } from '@/components/create/DetailsForm'
import { LivePreview } from '@/components/create/LivePreview'
import { MediaFields } from '@/components/create/MediaFields'
import { StickyPreviewMobile } from '@/components/create/StickyPreviewMobile'
import { ColorChoice } from '@/components/create/TemplateGallery'
import { WordingFields } from '@/components/create/WordingFields'
import { LanguageChoice, NameFields, SectionToggles, TEXTAREA } from '@/components/create/fields'
import InviteThumb from '@/components/dashboard/InviteThumb'
import Button from '@/components/ui/Button'
import Input from '@/components/ui/Input'
import Modal from '@/components/ui/Modal'
import { DawatEvent, EventType, TEMPLATES, VISIBLE_TEMPLATES } from '@/lib/dummy-data'
import { canDelete, deleteEvent, getAllEvents, getEventById, saveEvent } from '@/lib/events-store'
import { ceremonyName } from '@/lib/i18n/invite'
import { useLanguage } from '@/lib/language-context'
import { getInviteLabel } from '@/lib/site'
import { getPreviewEvent, getTemplateName } from '@/lib/template-utils'
import { TEMPLATE_CONFIGS } from '@/lib/templates-data'
import { cn } from '@/lib/utils'
import { cleanVideos } from '@/lib/video-store'

const TABS = ['info', 'ceremonies', 'design', 'content', 'settings'] as const
type Tab = (typeof TABS)[number]

export default function EditEventPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = use(params)
  const { t, lang } = useLanguage()
  const router = useRouter()
  const [event, setEvent] = useState<DawatEvent | null>(null)
  const [tab, setTab] = useState<Tab>('info')
  const [confirmDelete, setConfirmDelete] = useState(false)

  useEffect(() => {
    setEvent(getEventById(id) ?? null)
  }, [id])

  if (!event) return null

  const language = event.language ?? 'bn'
  const design = TEMPLATES.find((d) => d.id === event.template)
  const config = TEMPLATE_CONFIGS.find((c) => c.id === event.template)
  const sections = config?.supportedSections ?? []
  // Hidden designs can't be picked, but one already in use stays in the list.
  const designs = TEMPLATES.filter((d) => VISIBLE_TEMPLATES.includes(d) || d.id === event.template)

  function update(patch: Partial<DawatEvent>) {
    setEvent((prev) => prev && { ...prev, ...patch })
  }

  function handleSave() {
    if (!event) return
    const next = { ...event, slug: event.slug.replace(/^-+|-+$/g, '') }
    if (!next.title.trim() || !next.eventDate) {
      setTab('info')
      toast.error(t.create.required)
    } else if (!next.slug) {
      setTab('settings')
      toast.error(t.edit.linkError)
    } else if (getAllEvents().some((e) => e.slug === next.slug && e.id !== next.id)) {
      setTab('settings')
      toast.error(t.edit.linkTaken)
    } else if (saveEvent(next)) {
      setEvent(next)
      toast.success(t.edit.saved)
    } else {
      toast.error(t.create.saveError)
    }
  }

  function handleDelete() {
    deleteEvent(id)
    cleanVideos().catch(() => {}) // tried again when the next video is saved
    toast.success(t.edit.deleted)
    router.push('/dashboard')
  }

  return (
    <div className="p-5 lg:p-8">
      <Link href={`/dashboard/events/${id}`} className="mb-2 inline-flex min-h-11 items-center gap-2 text-ink-muted hover:text-ink">
        <ArrowLeft className="size-4" aria-hidden="true" />
        {event.title}
      </Link>
      <h1 className="sr-only">{`${t.dash.edit}: ${event.title}`}</h1>
      <StickyPreviewMobile event={event} />

      <div className="mt-5 grid grid-cols-1 items-start gap-10 lg:mt-0 lg:grid-cols-[minmax(0,40rem)_332px]">
        <div>
          <div role="tablist" className="mb-6 flex overflow-x-auto sm:gap-1 rounded-2xl border border-border bg-surface p-1 [&::-webkit-scrollbar]:hidden">
            {TABS.map((key) => (
              <button
                key={key}
                type="button"
                role="tab"
                aria-selected={tab === key}
                onClick={() => setTab(key)}
                className={cn(
                  'h-11 flex-1 cursor-pointer whitespace-nowrap rounded-xl px-2 font-medium sm:px-4 transition-colors',
                  tab === key ? 'bg-ink text-white' : 'text-ink-muted hover:text-ink',
                )}
              >
                {t.edit.tabs[key]}
              </button>
            ))}
          </div>

          <div role="tabpanel" className="space-y-6">
            {tab === 'info' && (
              <>
                {design?.animated && (
                  <LanguageChoice
                    value={language}
                    onChange={(next) => update({ language: next, subEvents: event.subEvents.map((e) => ({ ...e, name: ceremonyName(e.name, next) })) })}
                  />
                )}
                <Input id="title" label={t.create.title} value={event.title} maxLength={100} onChange={(e) => update({ title: e.target.value })} required />
                <NameFields value={event} fields={config?.supportedFields ?? []} onChange={update} />
                <Input id="date" label={t.create.date} type="date" value={event.eventDate} onChange={(e) => update({ eventDate: e.target.value })} required />
                <div>
                  <label htmlFor="desc" className="mb-1.5 block font-medium">{t.create.description}</label>
                  <textarea
                    id="desc"
                    rows={4}
                    maxLength={500}
                    value={event.description ?? ''}
                    placeholder={t.create.descriptionExample}
                    onChange={(e) => update({ description: e.target.value })}
                    className={TEXTAREA}
                  />
                </div>
                {design?.animated && <WordingFields value={event} onChange={(wording) => update({ wording })} />}
              </>
            )}

            {tab === 'ceremonies' && <CeremonyList value={event.subEvents} language={language} onChange={(subEvents) => update({ subEvents })} />}

            {tab === 'design' && (
              <>
                <div className="flex items-center gap-4">
                  <p className="font-medium">{t.templates.color}</p>
                  <ColorChoice template={event.template} value={event.colorScheme ?? 1} onChange={(colorScheme) => update({ colorScheme })} />
                </div>
                <div className="grid grid-cols-[repeat(auto-fill,120px)] gap-x-4 gap-y-5">
                  {designs.map((d) => {
                    const isSelected = event.template === d.id
                    return (
                      <div key={d.id} className="relative">
                        <InviteThumb event={getPreviewEvent(d, lang)} className={cn('rounded-2xl', isSelected && 'ring-4 ring-accent ring-offset-2')} />
                        {isSelected && (
                          <span className="absolute left-2 top-2 grid size-7 place-items-center rounded-full bg-accent text-white">
                            <Check className="size-4" aria-hidden="true" />
                          </span>
                        )}
                        <p className="mt-2 font-medium leading-snug">{getTemplateName(d, lang)}</p>
                        <button
                          type="button"
                          aria-label={getTemplateName(d, lang)}
                          aria-pressed={isSelected}
                          onClick={() => !isSelected && update({ template: d.id, type: d.category as EventType, colorScheme: 1 })}
                          className="absolute inset-0 cursor-pointer rounded-2xl"
                        />
                      </div>
                    )
                  })}
                </div>
              </>
            )}

            {tab === 'content' && (
              <>
                {design && !design.animated && (
                  <div>
                    <p className="mb-1.5 font-medium">{t.create.cover}</p>
                    <CoverUpload value={event.coverImage} fallback={design.defaultCover ?? null} onChange={(coverImage) => update({ coverImage })} />
                  </div>
                )}
                <MediaFields
                  template={event.template}
                  sections={sections}
                  value={{ coverImage: event.coverImage, galleryImages: event.templateContent?.galleryImages ?? [], video: event.templateContent?.video }}
                  onChange={({ coverImage = event.coverImage, ...content }) => update({ coverImage, templateContent: { ...event.templateContent, ...content } })}
                />
                <SectionToggles
                  sections={sections}
                  value={event.templateContent?.sections ?? {}}
                  onChange={(section, visible) =>
                    update({ templateContent: { ...event.templateContent, sections: { ...event.templateContent?.sections, [section]: visible } } })
                  }
                />
              </>
            )}

            {tab === 'settings' && (
              <>
                <Input
                  id="slug"
                  label={t.edit.link}
                  value={event.slug}
                  onChange={(e) => update({ slug: e.target.value.toLowerCase().replace(/[^a-z0-9]+/g, '-') })}
                  helper={t.edit.linkHelp(getInviteLabel(event.slug))}
                />
                {canDelete(id) && (
                  <Button variant="outline" onClick={() => setConfirmDelete(true)} className="text-danger hover:border-danger">
                    <Trash2 className="size-4" aria-hidden="true" />
                    {t.edit.delete}
                  </Button>
                )}
              </>
            )}
          </div>

          <div className="mt-8 flex justify-end border-t border-border pt-5">
            <Button onClick={handleSave} className="w-full sm:w-auto">{t.edit.save}</Button>
          </div>
        </div>

        <LivePreview event={event} className="sticky top-8 hidden lg:block" />
      </div>

      <Modal open={confirmDelete} onClose={() => setConfirmDelete(false)} title={t.edit.delete}>
        <p className="mb-5">{t.edit.deleteText}</p>
        <div className="flex gap-3">
          <Button variant="outline" className="flex-1" onClick={() => setConfirmDelete(false)}>{t.edit.deleteNo}</Button>
          <Button variant="danger" className="flex-1" onClick={handleDelete}>{t.edit.deleteYes}</Button>
        </div>
      </Modal>
    </div>
  )
}
