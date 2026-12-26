'use client'

import Button from '@/components/ui/Button'
import { useLanguage } from '@/lib/language-context'
import type { TemplateConfig } from '@/lib/templates-data'
import { SectionToggles } from './fields'
import type { CreateFormState } from './LivePreview'
import { MediaFields } from './MediaFields'

interface CustomizeFormProps {
  form: CreateFormState
  templateConfig: TemplateConfig | undefined
  onChange: (form: CreateFormState) => void
  onBack: () => void
  onSubmit: () => void
  submitting: boolean
}

export function CustomizeForm({ form, templateConfig, onChange, onBack, onSubmit, submitting }: CustomizeFormProps) {
  const { t } = useLanguage()
  const sections = templateConfig?.supportedSections ?? []

  return (
    <div className="space-y-8">
      <MediaFields template={form.template} sections={sections} value={form} onChange={(patch) => onChange({ ...form, ...patch })} />

      <SectionToggles
        sections={sections}
        value={form.sections}
        onChange={(section, visible) => onChange({ ...form, sections: { ...form.sections, [section]: visible } })}
      />

      <div className="flex gap-3">
        <Button variant="outline" onClick={onBack}>{t.create.back}</Button>
        <Button className="flex-1" onClick={onSubmit} loading={submitting}>{t.create.create}</Button>
      </div>
    </div>
  )
}
