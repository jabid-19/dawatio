'use client'

import { Languages } from 'lucide-react'
import { useLanguage } from '@/lib/language-context'
import { cn } from '@/lib/utils'

// Shows the other language, and switches the site to it.
export default function LanguageSwitch({ className, iconOnly = false }: { className?: string; iconOnly?: boolean }) {
  const { lang, setLang } = useLanguage()
  const next = lang === 'bn' ? 'en' : 'bn'
  const label = next === 'en' ? 'English' : 'বাংলা'
  return (
    <button
      type="button"
      lang={next}
      aria-label={label}
      title={iconOnly ? label : undefined}
      onClick={() => setLang(next)}
      className={cn('flex h-11 cursor-pointer items-center gap-3 rounded-xl px-3 font-medium transition-colors', className)}
    >
      <Languages className="size-5 shrink-0" aria-hidden="true" />
      {!iconOnly && label}
    </button>
  )
}
