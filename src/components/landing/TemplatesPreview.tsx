'use client'

import { useState } from 'react'
import { Play } from 'lucide-react'
import Link from 'next/link'
import { ANIMATED_TEMPLATES, VISIBLE_TEMPLATES, Template, DawatEvent } from '@/lib/dummy-data'
import { designText } from '@/lib/i18n/invite'
import { TEMPLATE_CONFIGS } from '@/lib/templates-data'
import { TemplateRenderer, getPreviewEvent, getTemplateName } from '@/lib/template-utils'
import { TemplatePreviewSheet } from '@/components/create/TemplatePreviewSheet'
import { useLanguage } from '@/lib/language-context'
import { cn } from '@/lib/utils'

type PreviewState = { template: Template; event: DawatEvent } | null
type Category = Exclude<Template['category'], 'all'>

const GROUNDS: Record<Category, string> = {
  wedding: 'bg-alta',
  birthday: 'bg-peacock',
  engagement: 'bg-rani',
  festive: 'bg-paan',
  corporate: 'bg-plum',
  other: 'bg-marigold',
}

const CATEGORIES = [...new Set(ANIMATED_TEMPLATES.map((t) => t.category))] as Category[]
const OLDER = VISIBLE_TEMPLATES.filter((t) => !t.animated)

const GRID = 'mt-10 gap-x-6 gap-y-12 max-sm:-mx-5 max-sm:flex max-sm:snap-x max-sm:snap-mandatory max-sm:gap-5 max-sm:overflow-x-auto max-sm:px-5 max-sm:pb-2 sm:grid sm:grid-cols-2 lg:grid-cols-4'

function DesignCard({ template, onSee }: { template: Template; onSee: (event: DawatEvent, scheme: number) => void }) {
  const { t, lang } = useLanguage()
  const [scheme, setScheme] = useState(1)
  const category = template.category as Category
  const schemes = TEMPLATE_CONFIGS.find((c) => c.id === template.id)?.colorSchemes ?? []
  const event = { ...getPreviewEvent(template, lang), colorScheme: scheme }
  const name = getTemplateName(template, lang)

  return (
    <article className="flex flex-col max-sm:w-[78vw] max-sm:shrink-0 max-sm:snap-center">
      <div className={cn('group relative aspect-[5/9] overflow-hidden rounded-[1.75rem]', GROUNDS[category])}>
        {template.animated ? (
          <div inert className="[--stage-h:180cqw]">
            <TemplateRenderer event={event} play="loop" />
          </div>
        ) : (
          <div className="absolute inset-x-5 top-7 h-full overflow-hidden rounded-t-[1.5rem] bg-white shadow-[0_0_0_6px_var(--color-plum)]">
            <div inert className="w-[360px] origin-top-left scale-[0.68] motion-reduce:**:animate-none! [&_.min-h-screen]:min-h-[640px]">
              <TemplateRenderer event={event} disableEffects />
            </div>
          </div>
        )}
        <button
          type="button"
          onClick={() => onSee(event, scheme)}
          aria-label={`${t.templates.see}: ${name}`}
          className="absolute inset-0 cursor-pointer rounded-[1.75rem] focus-visible:outline-4 focus-visible:-outline-offset-8 focus-visible:outline-white"
        >
          <span className="absolute bottom-4 right-4 grid size-12 place-items-center rounded-full bg-white text-plum shadow-(--shadow-float) transition-colors group-hover:bg-marigold">
            <Play className="ml-0.5 size-5 fill-current" />
          </span>
        </button>
      </div>

      <h3 className="mt-4 font-festive text-2xl font-bold leading-tight text-plum">{name}</h3>
      {template.animated && <p className="mt-1 text-pretty leading-snug text-plum">{designText[template.id][lang].opening}</p>}
      <div className="mt-auto flex min-h-12 items-center justify-between gap-2 pt-1">
        <p className="text-plum-muted">
          {t.templates.categories[category]}, {template.isPremium ? t.templates.premium : t.templates.free}
        </p>
        {schemes.length > 0 && (
          <div className="-mr-1.5 flex">
            {schemes.map((s) => (
              <button
                key={s.id}
                type="button"
                aria-label={`${t.templates.color}: ${s.label}`}
                aria-pressed={scheme === s.id}
                onClick={() => setScheme(s.id)}
                className="grid size-9 cursor-pointer place-items-center rounded-full focus-visible:outline-3 focus-visible:outline-plum"
              >
                <span
                  className={cn('size-6 rounded-full border border-plum/20', scheme === s.id && 'ring-2 ring-plum ring-offset-2')}
                  style={{ background: `linear-gradient(135deg, ${s.bg} 50%, ${template.animated ? s.secondary : s.primary} 50%)` }}
                />
              </button>
            ))}
          </div>
        )}
      </div>

      <div className="mt-2 flex gap-3">
        <button
          type="button"
          onClick={() => onSee(event, scheme)}
          className="h-12 flex-1 cursor-pointer rounded-full border-2 border-plum/20 font-semibold text-plum transition-colors hover:border-plum"
        >
          {t.templates.see}
        </button>
        <Link
          href="/register"
          className="flex h-12 flex-1 items-center justify-center rounded-full bg-plum font-semibold text-white transition-colors hover:bg-alta"
        >
          {t.templates.use}
        </Link>
      </div>
    </article>
  )
}

// The home page shows the animated designs. The designs page (full) adds the earlier ones below.
export default function TemplatesPreview({ full = false }: { full?: boolean }) {
  const { t, num } = useLanguage()
  const [preview, setPreview] = useState<PreviewState>(null)
  const [selectedScheme, setSelectedScheme] = useState(1)
  const [category, setCategory] = useState<Category | 'all'>('all')

  const inCategory = (d: Template) => category === 'all' || d.category === category
  const older = full ? OLDER.filter(inCategory) : []
  const Title = full ? 'h1' : 'h2'

  function openPreview(template: Template, event: DawatEvent, scheme: number) {
    setSelectedScheme(scheme)
    setPreview({ template, event })
  }

  const card = (template: Template) => (
    <DesignCard key={template.id} template={template} onSee={(event, scheme) => openPreview(template, event, scheme)} />
  )

  return (
    <section id="designs" className="scroll-mt-10 bg-white px-5 py-20 font-reading sm:px-8 lg:py-24">
      <div className="mx-auto max-w-6xl">
        <Title className="font-festive text-4xl font-bold leading-tight text-plum sm:text-5xl">{t.templates.title}</Title>
        <p className="mt-3 text-lg leading-relaxed text-plum-muted">{t.templates.text(num(ANIMATED_TEMPLATES.length))}</p>

        <div role="group" aria-label={t.templates.filter} className="mt-8 flex flex-wrap gap-2.5">
          {(['all', ...CATEGORIES] as const).map((id) => (
            <button
              key={id}
              type="button"
              aria-pressed={category === id}
              onClick={() => setCategory(id)}
              className={cn(
                'h-12 cursor-pointer rounded-full border-2 px-5 font-semibold transition-colors',
                category === id ? 'border-plum bg-plum text-white' : 'border-plum/20 text-plum hover:border-plum',
              )}
            >
              {id === 'all' ? t.templates.all : t.templates.categories[id]}
            </button>
          ))}
        </div>

        <div className={GRID}>{ANIMATED_TEMPLATES.filter(inCategory).map(card)}</div>

        {older.length > 0 && (
          <>
            <h2 className="mt-20 font-festive text-3xl font-bold leading-tight text-plum">{t.templates.olderTitle}</h2>
            <p className="mt-2 text-lg text-plum-muted">{t.templates.olderText}</p>
            <div className={GRID}>{older.map(card)}</div>
          </>
        )}

        {!full && (
          <Link
            href="/templates"
            className="mt-10 inline-block text-lg font-semibold text-plum underline decoration-2 underline-offset-8 hover:decoration-4"
          >
            {t.templates.seeAll}
          </Link>
        )}
      </div>

      <TemplatePreviewSheet
        preview={preview}
        onClose={() => setPreview(null)}
        selectedScheme={selectedScheme}
        onSchemeChange={setSelectedScheme}
      />
    </section>
  )
}
