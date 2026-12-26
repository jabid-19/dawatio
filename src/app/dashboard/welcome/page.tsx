'use client'

import { useEffect } from 'react'
import { useRouter } from 'next/navigation'
import Link from 'next/link'
import InviteThumb from '@/components/dashboard/InviteThumb'
import Button from '@/components/ui/Button'
import { useRequireAuth } from '@/lib/auth-context'
import { ANIMATED_TEMPLATES } from '@/lib/dummy-data'
import { useLanguage } from '@/lib/language-context'
import { getPreviewEvent } from '@/lib/template-utils'

export default function WelcomePage() {
  const { user, isLoading } = useRequireAuth()
  const router = useRouter()
  const { t, lang, num } = useLanguage()
  const text = t.dash.welcome

  useEffect(() => {
    if (!isLoading && user) {
      const seen = localStorage.getItem('dawat_welcomed')
      if (seen === 'true') {
        router.replace('/dashboard')
      }
    }
  }, [user, isLoading, router])

  function handleContinue() {
    localStorage.setItem('dawat_welcomed', 'true')
    router.push('/dashboard/create')
  }

  if (isLoading || !user) return null

  return (
    <div className="mx-auto flex min-h-[calc(100dvh-9rem)] max-w-md flex-col justify-center px-5 py-10 text-center md:min-h-dvh">
      <InviteThumb event={getPreviewEvent(ANIMATED_TEMPLATES[0], lang)} play="loop" className="mx-auto w-40 rounded-3xl" />
      <h1 className="mt-6 font-festive text-4xl font-bold leading-normal">{text.title(user.name.split(' ')[0])}</h1>
      <p className="text-lg text-ink-muted">{text.text}</p>

      <ol className="my-7 divide-y divide-border rounded-3xl border border-border bg-surface text-left">
        {text.steps.map((step, i) => (
          <li key={step} className="flex items-center gap-4 px-5 py-3.5 font-medium">
            <span className="grid size-9 shrink-0 place-items-center rounded-full bg-marigold font-festive text-lg font-bold">{num(i + 1)}</span>
            {step}
          </li>
        ))}
      </ol>

      <Button size="lg" onClick={handleContinue}>
        {t.dash.emptyButton}
      </Button>
      <Link
        href="/dashboard"
        onClick={() => localStorage.setItem('dawat_welcomed', 'true')}
        className="mt-2 flex min-h-11 items-center justify-center text-ink-muted underline underline-offset-4 hover:text-ink"
      >
        {text.later}
      </Link>
    </div>
  )
}
