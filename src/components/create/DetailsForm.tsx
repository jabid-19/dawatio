'use client'

import { Plus } from 'lucide-react'
import Input from '@/components/ui/Input'
import Button from '@/components/ui/Button'
import { TEMPLATES } from '@/lib/dummy-data'
import type { SubEvent } from '@/lib/dummy-data'
import type { Lang } from '@/lib/i18n/bn'
import { ceremonyName, defaultCeremonies } from '@/lib/i18n/invite'
import { useLanguage } from '@/lib/language-context'
import type { TemplateConfig } from '@/lib/templates-data'
import CeremonyCard from './CeremonyCard'
import CoverUpload from './CoverUpload'
import DateTimePicker from './DateTimePicker'
import { LanguageChoice, NameFields, TEXTAREA } from './fields'
import { WordingFields } from './WordingFields'
import type { CreateFormState } from './LivePreview'

const MAX_DESCRIPTION = 500

interface DetailsFormProps {
  form: CreateFormState
  templateConfig: TemplateConfig | undefined
  onChange: (form: CreateFormState) => void
  onBack: () => void
  onNext: () => void
  onSubmit: () => void
  submitting: boolean
  isLastStep: boolean
}

// The list of ceremonies, also used on the edit page.
export function CeremonyList({ value, language, onChange }: { value: SubEvent[]; language: Lang; onChange: (list: SubEvent[]) => void }) {
  const { t } = useLanguage()
  return (
    <div>
      {value.map((ceremony, index) => (
        <CeremonyCard
          key={ceremony.id}
          ceremony={ceremony}
          index={index}
          canRemove={value.length > 1}
          onChange={(updated) => onChange(value.map((c, i) => (i === index ? updated : c)))}
          onRemove={() => onChange(value.filter((_, i) => i !== index))}
        />
      ))}
      <Button variant="outline" type="button" onClick={() => onChange([...value, ...defaultCeremonies('', language)])}>
        <Plus className="size-4" aria-hidden="true" />
        {t.create.addCeremony}
      </Button>
    </div>
  )
}

export function DetailsForm({ form, templateConfig, onChange, onBack, onNext, onSubmit, submitting, isLastStep }: DetailsFormProps) {
  const { t, num } = useLanguage()
  const language = form.language ?? 'bn'
  const design = TEMPLATES.find((d) => d.id === form.template)
  const canAdvance = !!form.title.trim() && !!form.date

  function update(patch: Partial<CreateFormState>) {
    onChange({ ...form, ...patch })
  }

  return (
    <div className="space-y-6">
      {/* The animated designs are written in both languages */}
      {design?.animated && (
        <LanguageChoice
          value={language}
          onChange={(lang) => update({ language: lang, ceremonies: form.ceremonies.map((c) => ({ ...c, name: ceremonyName(c.name, lang) })) })}
        />
      )}

      <Input
        id="title"
        label={t.create.title}
        placeholder={t.create.titleExample}
        value={form.title}
        maxLength={100}
        onChange={(e) => update({ title: e.target.value })}
        required
      />

      <NameFields value={form} fields={templateConfig?.supportedFields ?? []} onChange={update} />

      {/* The animated designs draw their own cover */}
      {design && !design.animated && (
        <div>
          <p className="mb-1.5 font-medium">{t.create.cover} <span className="font-normal text-ink-muted">{t.create.optional}</span></p>
          <CoverUpload value={form.coverImage} fallback={design.defaultCover ?? null} onChange={(url) => update({ coverImage: url })} />
        </div>
      )}

      <DateTimePicker label={t.create.date} value={form.date} onChange={(date) => update({ date })} />

      <div>
        <h2 className="mb-3 font-festive text-2xl font-bold">{t.create.ceremonies}</h2>
        <CeremonyList value={form.ceremonies} language={language} onChange={(ceremonies) => update({ ceremonies })} />
      </div>

      <div>
        <label htmlFor="description" className="mb-1.5 block font-medium">
          {t.create.description} <span className="font-normal text-ink-muted">{t.create.optional}</span>
        </label>
        <textarea
          id="description"
          value={form.description}
          onChange={(e) => update({ description: e.target.value })}
          placeholder={t.create.descriptionExample}
          rows={4}
          maxLength={MAX_DESCRIPTION}
          className={TEXTAREA}
        />
        <p className="text-right text-sm text-ink-muted">{num(form.description.length)}/{num(MAX_DESCRIPTION)}</p>
      </div>

      {design?.animated && <WordingFields value={form} onChange={(wording) => update({ wording })} />}

      <div>
        {!canAdvance && <p className="mb-3 text-ink-muted">{t.create.required}</p>}
        <div className="flex gap-3">
          <Button variant="outline" onClick={onBack}>{t.create.back}</Button>
          <Button className="flex-1" onClick={isLastStep ? onSubmit : onNext} loading={isLastStep && submitting} disabled={!canAdvance}>
            {isLastStep ? t.create.create : t.create.next}
          </Button>
        </div>
        {!isLastStep && (
          <button
            type="button"
            onClick={onSubmit}
            disabled={!canAdvance || submitting}
            className="mt-2 min-h-11 w-full cursor-pointer text-ink-muted underline underline-offset-4 hover:text-ink disabled:cursor-not-allowed disabled:opacity-50"
          >
            {t.create.skip}
          </button>
        )}
      </div>
    </div>
  )
}
