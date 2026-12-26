'use client'

import Input from '@/components/ui/Input'
import type { DawatEvent } from '@/lib/dummy-data'
import type { SectionKey } from '@/lib/schemas/event'
import type { TemplateConfig } from '@/lib/templates-data'
import type { Lang } from '@/lib/i18n/bn'
import { designText } from '@/lib/i18n/invite'
import { useLanguage } from '@/lib/language-context'
import { cn } from '@/lib/utils'

// Form parts used both when making and when editing an invitation.

export const TEXTAREA =
  'w-full resize-none rounded-xl border border-border bg-surface px-4 py-3 text-base text-ink placeholder:text-ink-light focus:outline-none focus-visible:border-accent focus-visible:ring-2 focus-visible:ring-accent'

const LANGUAGES = [{ id: 'bn', label: 'বাংলা' }, { id: 'en', label: 'English' }] as const

export function LanguageChoice({ value, onChange }: { value: Lang; onChange: (lang: Lang) => void }) {
  const { t } = useLanguage()
  return (
    <fieldset>
      <legend className="mb-1.5 font-medium text-ink">{t.create.language}</legend>
      <div className="inline-flex rounded-xl border border-border bg-surface p-1">
        {LANGUAGES.map(({ id, label }) => (
          <button
            key={id}
            type="button"
            lang={id}
            aria-pressed={value === id}
            onClick={() => onChange(id)}
            className={cn(
              'h-11 min-w-28 cursor-pointer rounded-lg px-4 font-medium transition-colors',
              value === id ? 'bg-accent text-white' : 'text-ink-muted hover:text-ink',
            )}
          >
            {label}
          </button>
        ))}
      </div>
    </fieldset>
  )
}

type NameValues = Pick<DawatEvent, 'coupleNames' | 'coupleParents' | 'personName' | 'companyName' | 'hostName' | 'message'>

interface NameFieldsProps {
  value: NameValues & Pick<DawatEvent, 'template' | 'language'>
  fields: TemplateConfig['supportedFields']
  onChange: (patch: NameValues) => void
}

// Each design asks only for the names it shows.
export function NameFields({ value, fields, onChange }: NameFieldsProps) {
  const { t } = useLanguage()
  const couple = value.coupleNames ?? { partner1: '', partner2: '' }
  const parents = value.coupleParents ?? { partner1: '', partner2: '' }

  return (
    <>
      {fields.includes('coupleNames') && (
        <div className="grid gap-5 sm:grid-cols-2">
          <Input id="partner1" label={t.tryNames.bride} value={couple.partner1} onChange={(e) => onChange({ coupleNames: { ...couple, partner1: e.target.value } })} />
          <Input id="partner2" label={t.tryNames.groom} value={couple.partner2} onChange={(e) => onChange({ coupleNames: { ...couple, partner2: e.target.value } })} />
        </div>
      )}
      {/* Only the animated designs show the parents */}
      {fields.includes('coupleNames') && designText[value.template] && (
        <div className="grid items-end gap-5 sm:grid-cols-2">
          <Input id="parents1" label={`${t.create.brideParents} ${t.create.optional}`} value={parents.partner1} placeholder={t.create.parentsExample} onChange={(e) => onChange({ coupleParents: { ...parents, partner1: e.target.value } })} />
          <Input id="parents2" label={`${t.create.groomParents} ${t.create.optional}`} value={parents.partner2} placeholder={t.create.parentsExample} onChange={(e) => onChange({ coupleParents: { ...parents, partner2: e.target.value } })} />
        </div>
      )}
      {fields.includes('personName') && (
        <Input id="personName" label={t.create.person} value={value.personName ?? ''} onChange={(e) => onChange({ personName: e.target.value })} />
      )}
      {fields.includes('companyName') && (
        <Input id="companyName" label={t.create.company} value={value.companyName ?? ''} onChange={(e) => onChange({ companyName: e.target.value })} />
      )}
      {fields.includes('hostName') && (
        <Input id="hostName" label={t.create.host} value={value.hostName ?? ''} placeholder={t.create.hostExample} onChange={(e) => onChange({ hostName: e.target.value })} />
      )}
      {fields.includes('message') && (
        <Input
          id="message"
          label={`${t.create.line} ${t.create.optional}`}
          value={value.message ?? ''}
          maxLength={120}
          placeholder={designText[value.template]?.[value.language ?? 'bn'].line}
          onChange={(e) => onChange({ message: e.target.value })}
        />
      )}
    </>
  )
}

interface SectionTogglesProps {
  sections: readonly SectionKey[]
  value: Partial<Record<string, boolean>>
  onChange: (section: SectionKey, visible: boolean) => void
}

export function SectionToggles({ sections, value, onChange }: SectionTogglesProps) {
  const { t } = useLanguage()
  return (
    <fieldset>
      <legend className="mb-1.5 font-medium text-ink">{t.create.show}</legend>
      <div className="divide-y divide-border rounded-2xl border border-border bg-surface">
        {sections.map((key) => {
          const on = value[key] !== false
          return (
            <button
              key={key}
              type="button"
              role="switch"
              aria-checked={on}
              onClick={() => onChange(key, !on)}
              className="flex min-h-14 w-full cursor-pointer items-center justify-between gap-4 px-4 text-left text-ink"
            >
              {t.create.sections[key]}
              <span className={cn('flex h-7 w-12 shrink-0 items-center rounded-full p-1 transition-colors', on ? 'bg-accent' : 'bg-ink-light/50')}>
                <span className={cn('size-5 rounded-full bg-white transition-transform', on && 'translate-x-5')} />
              </span>
            </button>
          )
        })}
      </div>
    </fieldset>
  )
}
