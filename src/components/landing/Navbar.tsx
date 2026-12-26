'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { motion, useScroll, useTransform, useSpring, useMotionTemplate, AnimatePresence } from 'motion/react'
import { useState } from 'react'
import { Menu, X } from 'lucide-react'
import { useLanguage } from '@/lib/language-context'
import { cn } from '@/lib/utils'

const LINK = 'flex h-10 items-center whitespace-nowrap rounded-full px-3 transition-colors hover:bg-plum/8'

export default function Navbar() {
  const pathname = usePathname()
  const { scrollY } = useScroll()
  const [menuOpen, setMenuOpen] = useState(false)
  const { t, lang, setLang } = useLanguage()

  const links = [
    { label: t.nav.templates, href: '/templates' },
    { label: t.nav.pricing, href: '/pricing' },
  ]

  const spring = { stiffness: 180, damping: 28, mass: 0.6 }

  const rawLogoTop  = useTransform(scrollY, [0, 90], [-20,  6])
  const rawLogoSize = useTransform(scrollY, [0, 90], [ 95, 40])
  const rawMaxWidth = useTransform(scrollY, [0, 90], [780, 660])
  const rawBgAlpha  = useTransform(scrollY, [0, 90], [0.9, 0.97])

  const logoTop  = useSpring(rawLogoTop,  spring)
  const logoSize = useSpring(rawLogoSize, spring)
  const maxWidth = useSpring(rawMaxWidth, spring)
  const bgAlpha  = useSpring(rawBgAlpha,  spring)
  const background = useMotionTemplate`rgba(255,255,255,${bgAlpha})`

  return (
    <div className="pointer-events-none fixed inset-x-0 top-8 z-40 flex flex-col items-center px-4 font-reading font-medium text-plum">
      <motion.nav
        className="pointer-events-auto relative flex h-14 w-full items-center rounded-full px-2.5 shadow-[0_0_0_1px_rgba(59,15,46,0.08),0_6px_20px_rgba(59,15,46,0.12)] backdrop-blur-xl"
        style={{ background, maxWidth }}
      >
        {/* Phone: logo on the left */}
        <Link href="/" className="shrink-0 sm:hidden">
          <img src="/logo.png" alt="Dawatio" className="size-10 rounded-full" />
        </Link>

        <div className="hidden flex-1 items-center gap-1 sm:flex">
          {links.map(({ label, href }) => (
            <Link key={href} href={href} aria-current={pathname === href ? 'page' : undefined} className={cn(LINK, pathname === href && 'bg-plum/8')}>
              {label}
            </Link>
          ))}
        </div>

        {/* Wider screens: logo in the middle, shrinks on scroll */}
        <motion.div className="absolute left-1/2 hidden -translate-x-1/2 sm:block" style={{ top: logoTop }}>
          <Link href="/" className="block">
            <motion.img src="/logo.png" alt="Dawatio" className="rounded-full bg-white" style={{ width: logoSize, height: logoSize }} />
          </Link>
        </motion.div>

        <div className="flex flex-1 items-center justify-end gap-1">
          <button
            type="button"
            lang={lang === 'bn' ? 'en' : 'bn'}
            onClick={() => setLang(lang === 'bn' ? 'en' : 'bn')}
            className={cn(LINK, 'cursor-pointer')}
          >
            {lang === 'bn' ? 'English' : 'বাংলা'}
          </button>
          <Link href="/login" className={cn(LINK, 'hidden sm:flex')}>{t.nav.login}</Link>
          <Link
            href="/register"
            className="flex h-10 items-center whitespace-nowrap rounded-full bg-alta px-4 font-semibold text-white transition-colors hover:bg-plum"
          >
            {t.nav.start}
          </Link>
          <button
            type="button"
            className="grid size-10 shrink-0 cursor-pointer place-items-center rounded-full sm:hidden"
            onClick={() => setMenuOpen((open) => !open)}
            aria-expanded={menuOpen}
            aria-label={t.nav.menu}
          >
            {menuOpen ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>
      </motion.nav>

      <AnimatePresence>
        {menuOpen && (
          <motion.div
            className="pointer-events-auto mt-2 w-full rounded-3xl bg-white py-2 text-lg sm:hidden"
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.2 }}
          >
            {[...links, { label: t.nav.login, href: '/login' }].map(({ label, href }) => (
              <Link key={href} href={href} onClick={() => setMenuOpen(false)} className="block px-6 py-3">
                {label}
              </Link>
            ))}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}
