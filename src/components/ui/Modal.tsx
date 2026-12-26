'use client'

import { motion, AnimatePresence } from 'motion/react'
import { X } from 'lucide-react'
import { ReactNode, useEffect } from 'react'
import { useLanguage } from '@/lib/language-context'
import { cn } from '@/lib/utils'

interface ModalProps {
  open: boolean
  onClose: () => void
  title?: string
  children: ReactNode
  className?: string
}

export default function Modal({ open, onClose, title, children, className }: ModalProps) {
  const { t } = useLanguage()

  useEffect(() => {
    if (open) {
      document.body.style.overflow = 'hidden'
    } else {
      document.body.style.overflow = ''
    }
    return () => { document.body.style.overflow = '' }
  }, [open])

  return (
    <AnimatePresence>
      {open && (
        <>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="fixed inset-0 bg-ink/40 z-40"
            onClick={onClose}
          />
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 8 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 8 }}
            transition={{ duration: 0.25, ease: [0, 0, 0.3, 1] }}
            className={cn(
              'fixed left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 z-50',
              'w-[calc(100%-2rem)] max-w-md bg-surface rounded-2xl p-6',
              'shadow-[var(--shadow-modal)]',
              className
            )}
            role="dialog"
            aria-modal="true"
          >
            <div className="flex items-start justify-between gap-4 mb-4">
              {title && <h2 className="font-festive font-bold text-2xl text-ink">{title}</h2>}
              <button
                onClick={onClose}
                className="ml-auto p-3 -m-2 rounded-full hover:bg-border transition-colors cursor-pointer"
                aria-label={t.templates.close}
              >
                <X className="w-4 h-4 text-ink-muted" />
              </button>
            </div>
            {children}
          </motion.div>
        </>
      )}
    </AnimatePresence>
  )
}
