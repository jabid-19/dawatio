'use client'

import { useState } from 'react'
import { Check, Copy, MessageCircle } from 'lucide-react'
import { toast } from 'sonner'
import Button, { buttonClass } from '@/components/ui/Button'
import DemoNote from '@/components/ui/DemoNote'
import type { DawatEvent } from '@/lib/dummy-data'
import { inviteWords } from '@/lib/i18n/invite'
import { useLanguage } from '@/lib/language-context'
import { getInviteLabel, getInviteUrl } from '@/lib/site'

// Copy and WhatsApp buttons, for everyone or for one guest by name.
export function LinkButtons({ event, guest }: { event: DawatEvent; guest?: string }) {
  const { t } = useLanguage()
  const text = t.dash.sharePage
  const [copied, setCopied] = useState(false)
  const words = inviteWords({ ...event, language: event.language ?? 'en' })
  const url = getInviteUrl(event.slug, guest)
  const message = [words.greeting, guest && `${words.dear} ${guest},`, event.title, `${words.share} ${url}`].filter(Boolean).join('\n')

  async function handleCopy() {
    try {
      await navigator.clipboard.writeText(url)
      setCopied(true)
      setTimeout(() => setCopied(false), 2000)
    } catch {
      toast.error(text.copyError)
    }
  }

  return (
    <div className="grid gap-3 sm:grid-cols-2">
      <Button variant="outline" onClick={handleCopy}>
        {copied ? <Check className="size-4" /> : <Copy className="size-4" />}
        {copied ? text.copied : text.copy}
      </Button>
      <a href={`https://wa.me/?text=${encodeURIComponent(message)}`} target="_blank" rel="noopener noreferrer" className={buttonClass()}>
        <MessageCircle className="size-4" />
        {text.whatsapp}
      </a>
    </div>
  )
}

// The invitation link with its buttons.
export default function ShareLink({ event }: { event: DawatEvent }) {
  const { t } = useLanguage()
  return (
    <div className="space-y-3">
      <p className="truncate rounded-xl border border-border bg-cream px-4 py-3 font-mono text-sm text-ink">{getInviteLabel(event.slug)}</p>
      <LinkButtons event={event} />
      <DemoNote>{t.dash.demoLink}</DemoNote>
    </div>
  )
}
