'use client'

import { createContext, useContext, useState, ReactNode } from 'react'
import { useRouter } from 'next/navigation'
import { bn, type Dictionary, type Lang } from './i18n/bn'
import { en } from './i18n/en'

interface LanguageContextValue {
  lang: Lang
  t: Dictionary
  setLang: (lang: Lang) => void
  num: (n: number) => string
}

const LanguageContext = createContext<LanguageContextValue | null>(null)

export function LanguageProvider({ initialLang, children }: { initialLang: Lang; children: ReactNode }) {
  const router = useRouter()
  const [lang, setLangState] = useState(initialLang)

  function setLang(next: Lang) {
    document.cookie = `lang=${next}; path=/; max-age=31536000; samesite=lax`
    setLangState(next)
    router.refresh() // updates <html lang> and the page title
  }

  const num = (n: number) => n.toLocaleString(lang === 'bn' ? 'bn-BD' : 'en-US')

  return (
    <LanguageContext.Provider value={{ lang, t: lang === 'bn' ? bn : en, setLang, num }}>
      {children}
    </LanguageContext.Provider>
  )
}

export function useLanguage() {
  const ctx = useContext(LanguageContext)
  if (!ctx) throw new Error('useLanguage must be used within LanguageProvider')
  return ctx
}
