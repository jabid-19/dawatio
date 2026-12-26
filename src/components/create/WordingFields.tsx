'use client'

import { ChevronDown, RotateCcw } from 'lucide-react'
import Input from '@/components/ui/Input'
import type { DawatEvent } from '@/lib/dummy-data'
import { CAN_HIDE, WORD_GROUPS, defaultWords, isArabic, suggestions, type WordGroup, type WordKey, type Wording } from '@/lib/i18n/invite'
import { useLanguage } from '@/lib/language-context'
import { cn } from '@/lib/utils'

const MAX_LENGTH = { short: 60, long: 160 }
const LONG: readonly WordKey[] = ['closing', 'thanks', 'share']

interface WordingFieldsProps {
  value: Pick<DawatEvent, 'template' | 'language' | 'wording'>
  onChange: (wording: Wording) => void
}

// Every box starts with our own wording, so people change what they see instead of filling in blanks.
export function WordingFields({ value: { template, language = 'bn', wording = {} }, onChange }: WordingFieldsProps) {
  const { t } = useLanguage()
  const defaults: Wording = defaultWords(template, language)
  const hints: Wording = { and: t.create.betweenNames, dear: t.create.beforeGuest } // too short to explain themselves

  function setWord(key: WordKey, text: string) {
    const next = { ...wording, [key]: text }
    if (text === defaults[key]) delete next[key]
    onChange(next)
  }

  function wordInput(key: WordKey, label?: string) {
    const original = defaults[key] ?? ''
    const text = wording[key] ?? original
    return (
      <div key={key} className="relative">
        <Input
          id={`word-${key}`}
          label={label}
          aria-label={label ? undefined : original}
          lang={isArabic(text) ? 'ar' : language}
          dir="auto"
          value={text}
          maxLength={LONG.includes(key) ? MAX_LENGTH.long : MAX_LENGTH.short}
          placeholder={CAN_HIDE.includes(key) ? t.create.wordHidden : original}
          onChange={(e) => setWord(key, e.target.value)}
          className={cn(key in wording && 'pr-13', isArabic(text) && 'font-(family-name:--font-amiri) text-xl')}
        />
        {key in wording && (
          <button
            type="button"
            onClick={() => setWord(key, original)}
            aria-label={t.create.wordReset(original)}
            title={t.create.wordReset(original)}
            className="absolute bottom-0.5 right-0.5 grid size-11 cursor-pointer place-items-center rounded-xl text-ink-muted hover:text-ink"
          >
            <RotateCcw className="size-4" aria-hidden="true" />
          </button>
        )}
      </div>
    )
  }

  function withSuggestions(key: 'greeting' | 'arabic' | 'closing') {
    const current = wording[key] ?? defaults[key]
    return (
      <div>
        {wordInput(key, t.create[key])}
        <div className="mt-2 flex flex-wrap gap-2">
          {suggestions[language][key].map((text) => (
            <button
              key={text}
              type="button"
              lang={isArabic(text) ? 'ar' : language}
              aria-pressed={current === text}
              onClick={() => setWord(key, text)}
              className={cn(
                'min-h-11 cursor-pointer rounded-2xl border px-3.5 py-1.5 text-left leading-snug transition-colors',
                isArabic(text) && 'font-(family-name:--font-amiri) text-xl',
                current === text ? 'border-accent bg-accent text-white' : 'border-border bg-surface text-ink hover:border-accent',
              )}
            >
              {text}
            </button>
          ))}
        </div>
      </div>
    )
  }

  return (
    <section className="space-y-5">
      <div>
        <h2 className="font-festive text-2xl font-bold">{t.create.words}</h2>
        <p className="text-ink-muted">{t.create.wordsText}</p>
      </div>

      {withSuggestions('greeting')}
      {defaults.arabic && withSuggestions('arabic')}
      {withSuggestions('closing')}

      <div>
        <h3 className="mb-1.5 font-medium text-ink">{t.create.otherWords}</h3>
        <div className="divide-y divide-border rounded-2xl border border-border bg-surface">
          {(Object.keys(WORD_GROUPS) as WordGroup[]).map((group) => (
            <details key={group} className="group">
              <summary className="flex min-h-14 cursor-pointer list-none items-center justify-between px-4 [&::-webkit-details-marker]:hidden">
                {t.create.wordGroups[group]}
                <ChevronDown className="size-5 text-ink-muted transition-transform group-open:rotate-180" aria-hidden="true" />
              </summary>
              <div className="grid items-end gap-3 px-4 pb-4 sm:grid-cols-2">{WORD_GROUPS[group].map((key) => wordInput(key, hints[key]))}</div>
            </details>
          ))}
        </div>
      </div>
    </section>
  )
}
