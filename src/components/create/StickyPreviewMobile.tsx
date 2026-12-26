'use client'

import { useState } from 'react'
import { motion, AnimatePresence } from 'motion/react'
import { ChevronRight, X } from 'lucide-react'
import InviteThumb from '@/components/dashboard/InviteThumb'
import type { DawatEvent } from '@/lib/dummy-data'
import { useLanguage } from '@/lib/language-context'
import { spring } from '@/lib/motion'
import { LivePreview } from './LivePreview'

// On phones the preview is a strip above the form that opens full screen.
export function StickyPreviewMobile({ event }: { event: DawatEvent }) {
  const { t } = useLanguage()
  const [open, setOpen] = useState(false)
  const title = event.title || t.create.untitled

  return (
    <>
      <div className="sticky top-14 z-20 -mx-5 flex items-center gap-3 border-b border-border bg-cream px-5 py-2.5 md:top-0 lg:hidden">
        <InviteThumb event={{ ...event, title }} scale={0.12} className="w-11 rounded-lg" />
        <div className="min-w-0 flex-1">
          <p className="truncate font-semibold">{title}</p>
          <p className="text-sm text-ink-muted">{t.create.openPreview}</p>
        </div>
        <ChevronRight className="size-5 shrink-0 text-ink-muted" aria-hidden="true" />
        <button type="button" onClick={() => setOpen(true)} aria-label={t.create.openPreview} className="absolute inset-0 cursor-pointer" />
      </div>

      <AnimatePresence>
        {open && (
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-label={t.create.preview}
            initial={{ y: '100%' }}
            animate={{ y: 0 }}
            exit={{ y: '100%' }}
            transition={spring}
            className="fixed inset-0 z-50 overflow-y-auto bg-cream px-5 pb-8 lg:hidden"
          >
            <button
              type="button"
              onClick={() => setOpen(false)}
              aria-label={t.templates.close}
              className="my-2 ml-auto grid size-12 cursor-pointer place-items-center rounded-full bg-surface"
            >
              <X className="size-5" />
            </button>
            <LivePreview event={event} />
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}
