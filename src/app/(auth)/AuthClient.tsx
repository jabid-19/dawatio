'use client'

import type { ReactNode } from 'react'
import Link from 'next/link'
import { Alpona } from '@/components/landing/Alpona'
import PhoneFrame from '@/components/landing/PhoneFrame'
import LanguageSwitch from '@/components/ui/LanguageSwitch'
import { ANIMATED_TEMPLATES } from '@/lib/dummy-data'
import { TemplateRenderer, getPreviewEvent } from '@/lib/template-utils'
import { useLanguage } from '@/lib/language-context'

const DESIGN = ANIMATED_TEMPLATES.find((d) => d.id === 'holud') ?? ANIMATED_TEMPLATES[0]

export default function AuthClient({ children }: { children: ReactNode }) {
  const { t, lang } = useLanguage()
  return (
    <div className="grid min-h-dvh bg-white font-reading text-ink lg:grid-cols-2">
      <div className="flex flex-col px-5 py-6 sm:px-10">
        <div className="flex items-center justify-between">
          <Link href="/" aria-label={t.dash.home}>
            <img src="/logo.png" alt="Dawatio" className="size-16" />
          </Link>
          <LanguageSwitch className="hover:bg-cream" />
        </div>
        <main className="mx-auto flex w-full max-w-[420px] flex-1 flex-col justify-center py-10">{children}</main>
      </div>

      <div className="relative hidden flex-col items-center justify-center gap-8 overflow-hidden bg-marigold px-10 py-12 lg:flex">
        <Alpona className="absolute left-1/2 top-1/2 w-[1150px] max-w-none -translate-x-1/2 -translate-y-1/2 text-white" />
        <PhoneFrame className="relative h-[560px] max-w-[320px]">
          <div inert className="[--stage-h:540px]">
            <TemplateRenderer event={getPreviewEvent(DESIGN, lang)} play="loop" />
          </div>
        </PhoneFrame>
        <p className="relative rounded-full bg-plum px-6 py-3 font-festive text-2xl font-bold text-white">{t.auth.panel}</p>
      </div>
    </div>
  )
}
