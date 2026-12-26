'use client'

import { useState } from 'react'
import { motion, AnimatePresence } from 'motion/react'
import { ArrowRight, Check, Eye } from 'lucide-react'
import InviteThumb from '@/components/dashboard/InviteThumb'
import Button from '@/components/ui/Button'
import { VISIBLE_TEMPLATES, Template } from '@/lib/dummy-data'
import { designText } from '@/lib/i18n/invite'
import { useLanguage } from '@/lib/language-context'
import { getPreviewEvent, getTemplateName } from '@/lib/template-utils'
import { TEMPLATE_CONFIGS } from '@/lib/templates-data'
import { cn } from '@/lib/utils'
import { TemplatePreviewSheet } from './TemplatePreviewSheet'

type Category = Exclude<Template['category'], 'all'>

const CATEGORIES = [...new Set(VISIBLE_TEMPLATES.map((d) => d.category))] as Category[]

// The colours a design comes in. Also used on the edit page.
export function ColorChoice({ template, value, onChange }: { template: string; value: number; onChange: (scheme: number) => void }) {
  const { t } = useLanguage()
  const schemes = TEMPLATE_CONFIGS.find((c) => c.id === template)?.colorSchemes ?? []
  return (
    <div role="group" aria-label={t.templates.color} className="flex gap-1">
      {schemes.map((s) => (
        <button
          key={s.id}
          type="button"
          aria-label={`${t.templates.color}: ${s.label}`}
          aria-pressed={value === s.id}
          onClick={() => onChange(s.id)}
          className="grid size-11 cursor-pointer place-items-center rounded-full"
        >
          <span
            className={cn('size-8 rounded-full border border-ink/20', value === s.id && 'ring-2 ring-ink ring-offset-2')}
            style={{ background: `linear-gradient(135deg, ${s.bg} 50%, ${s.secondary} 50%)` }}
          />
        </button>
      ))}
    </div>
  )
}

interface TemplateGalleryProps {
  selected: string
  selectedScheme: number
  onSelect: (template: Template, scheme?: number) => void
  onSchemeChange: (scheme: number) => void
  onAdvance: () => void
}

export function TemplateGallery({ selected, selectedScheme, onSelect, onSchemeChange, onAdvance }: TemplateGalleryProps) {
  const { t, lang } = useLanguage()
  const [category, setCategory] = useState<Category | 'all'>('all')
  const [preview, setPreview] = useState<Template | null>(null)
  const [previewScheme, setPreviewScheme] = useState(1)
  const selectedDesign = VISIBLE_TEMPLATES.find((d) => d.id === selected)

  function openPreview(design: Template) {
    setPreviewScheme(design.id === selected ? selectedScheme : 1)
    setPreview(design)
  }

  return (
    <div className={cn(selectedDesign && 'pb-28')}>
      <p className="text-lg text-ink-muted">{t.create.pick}</p>

      <div role="group" aria-label={t.templates.filter} className="my-5 flex flex-wrap gap-2.5">
        {(['all', ...CATEGORIES] as const).map((id) => (
          <button
            key={id}
            type="button"
            aria-pressed={category === id}
            onClick={() => setCategory(id)}
            className={cn(
              'h-12 cursor-pointer rounded-full border-2 px-5 font-semibold transition-colors',
              category === id ? 'border-ink bg-ink text-white' : 'border-border bg-surface hover:border-ink',
            )}
          >
            {id === 'all' ? t.templates.all : t.templates.categories[id]}
          </button>
        ))}
      </div>

      <div className="grid grid-cols-2 gap-x-4 gap-y-7 sm:grid-cols-3 xl:grid-cols-5">
        {VISIBLE_TEMPLATES.filter((d) => category === 'all' || d.category === category).map((design) => {
          const isSelected = design.id === selected
          const name = getTemplateName(design, lang)
          return (
            <article key={design.id}>
              <div className={cn('relative overflow-hidden rounded-3xl', isSelected && 'ring-4 ring-accent ring-offset-2')}>
                <InviteThumb event={{ ...getPreviewEvent(design, lang), colorScheme: isSelected ? selectedScheme : 1 }} play="loop" scale={0.6} />
                <button
                  type="button"
                  aria-pressed={isSelected}
                  aria-label={`${t.templates.use}: ${name}`}
                  onClick={() => onSelect(design)}
                  className="absolute inset-0 cursor-pointer rounded-3xl focus-visible:outline-4 focus-visible:-outline-offset-8 focus-visible:outline-white"
                />
                {isSelected && (
                  <span className="pointer-events-none absolute left-3 top-3 grid size-9 place-items-center rounded-full bg-accent text-white">
                    <Check className="size-5" aria-hidden="true" />
                  </span>
                )}
                <button
                  type="button"
                  aria-label={`${t.templates.see}: ${name}`}
                  onClick={() => openPreview(design)}
                  className="absolute bottom-3 right-3 grid size-11 cursor-pointer place-items-center rounded-full bg-white text-ink shadow-(--shadow-float) hover:bg-marigold"
                >
                  <Eye className="size-5" aria-hidden="true" />
                </button>
              </div>
              <h2 className="mt-2.5 font-festive text-lg font-bold leading-snug">{name}</h2>
              <p className="text-ink-muted">
                {t.templates.categories[design.category as Category]}, {design.isPremium ? t.templates.premium : t.templates.free}
              </p>
              {design.animated && <p className="mt-0.5 hidden text-pretty leading-snug sm:block">{designText[design.id][lang].opening}</p>}
            </article>
          )
        })}
      </div>

      {/* Colour and next step, once a design is picked */}
      <AnimatePresence>
        {selectedDesign && (
          <motion.div
            initial={{ y: 80, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            exit={{ y: 80, opacity: 0 }}
            className="fixed inset-x-0 bottom-[calc(4rem+env(safe-area-inset-bottom))] z-20 flex flex-wrap items-center justify-between gap-x-4 gap-y-1 border-t border-border bg-surface px-5 py-3 md:bottom-0 md:left-(--menu-w) lg:px-8"
          >
            <div className="flex flex-wrap items-center gap-x-4">
              <p className="font-festive text-lg font-bold">{getTemplateName(selectedDesign, lang)}</p>
              <ColorChoice template={selected} value={selectedScheme} onChange={onSchemeChange} />
            </div>
            <Button onClick={onAdvance} className="w-full sm:w-auto">
              {t.create.next}
              <ArrowRight className="size-4" aria-hidden="true" />
            </Button>
          </motion.div>
        )}
      </AnimatePresence>

      <TemplatePreviewSheet
        preview={preview && { template: preview, event: getPreviewEvent(preview, lang) }}
        onClose={() => setPreview(null)}
        onSelect={() => preview && onSelect(preview, previewScheme)}
        selected={selected}
        selectedScheme={previewScheme}
        onSchemeChange={setPreviewScheme}
      />
    </div>
  )
}
