'use client'

import { useEffect, useRef, useState, type ComponentType, type CSSProperties } from 'react'
import { ChevronDown } from 'lucide-react'
import type { DawatEvent } from '@/lib/dummy-data'
import type { ColorScheme, RSVPFormData } from '@/lib/templates-data'
import { Alpona } from '@/components/landing/Alpona'
import { inviteDate, inviteWords } from '@/lib/i18n/invite'
import { cn } from '@/lib/utils'
import { STAGE_UNIT, type SceneProps, type Words } from './stage'
import InviteDetails from './InviteDetails'
import { useAutoScroll } from './useAutoScroll'
import SalamScene from './scenes/SalamScene'
import HoludScene from './scenes/HoludScene'
import NoukaScene from './scenes/NoukaScene'
import NikahScene from './scenes/NikahScene'
import BoubhatScene from './scenes/BoubhatScene'
import PaanScene from './scenes/PaanScene'
import NagordolaScene from './scenes/NagordolaScene'
import ChandRaatScene from './scenes/ChandRaatScene'
import KashphulScene from './scenes/KashphulScene'
import KanthaScene from './scenes/KanthaScene'
import UdbodhonScene from './scenes/UdbodhonScene'

const GALADA = 'var(--font-galada)'
const ATMA = 'var(--font-atma)'
const TIRO = 'var(--font-tiro-bangla)'

// Each scene and the font its names are written in
const SCENES: Record<string, { Scene: ComponentType<SceneProps>; font: string }> = {
  salam: { Scene: SalamScene, font: TIRO },
  holud: { Scene: HoludScene, font: ATMA },
  nouka: { Scene: NoukaScene, font: GALADA },
  nikah: { Scene: NikahScene, font: TIRO },
  boubhat: { Scene: BoubhatScene, font: GALADA },
  paan: { Scene: PaanScene, font: GALADA },
  nagordola: { Scene: NagordolaScene, font: ATMA },
  chandraat: { Scene: ChandRaatScene, font: TIRO },
  kashphul: { Scene: KashphulScene, font: GALADA },
  kantha: { Scene: KanthaScene, font: ATMA },
  udbodhon: { Scene: UdbodhonScene, font: 'var(--font-anek-bangla)' },
}

export const isAnimated = (template: string) => template in SCENES

// tap: a guest opens it. loop: plays by itself on design cards. still: already open, no movement.
// cover: like still, but only the first screen, for small pictures.
export type PlayMode = 'tap' | 'loop' | 'still' | 'cover'

function getWords(event: DawatEvent): Words {
  const lang = event.language ?? 'bn'
  const { greeting, arabic, label, and, line, tap } = inviteWords(event)
  const names = event.coupleNames
  const isPair = Boolean(names?.partner1 && names.partner2)
  const date = inviteDate(event.eventDate, lang)
  const main = event.subEvents.find((e) => e.date === event.eventDate) ?? event.subEvents[0]
  return {
    greeting,
    arabic,
    label,
    first: isPair ? names!.partner1 : event.personName || event.companyName || event.title,
    second: isPair ? names!.partner2 : undefined,
    and,
    line: event.message || line,
    date: date ? `${date.weekday}, ${date.day} ${date.month} ${date.year}` : '',
    venue: main?.venue ?? '',
    tap,
  }
}

interface AnimatedInviteProps {
  event: DawatEvent
  colors?: ColorScheme
  mode?: PlayMode
  guest?: string
  onRsvpSubmit: (data: RSVPFormData) => void
}

export default function AnimatedInvite({ event, colors, mode = 'tap', guest, onRsvpSubmit }: AnimatedInviteProps) {
  const { Scene, font } = SCENES[event.template]
  const lang = event.language ?? 'bn'
  const text = inviteWords(event)
  const root = useRef<HTMLDivElement>(null)
  const isStill = mode === 'still' || mode === 'cover'
  const [open, setOpen] = useState(isStill)
  const [round, setRound] = useState(0)
  useAutoScroll(root, open && mode === 'tap')

  useEffect(() => {
    const stage = root.current
    if (mode !== 'loop' || !stage) return
    let timers: number[] = []

    function play() {
      setRound((r) => r + 1)
      setOpen(false)
      timers = [window.setTimeout(() => setOpen(true), 1500), window.setTimeout(play, 9500)]
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        timers.forEach(clearTimeout)
        if (!entry.isIntersecting) return
        if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) setOpen(true)
        else play()
      },
      { threshold: 0.4 },
    )
    observer.observe(stage)
    return () => {
      observer.disconnect()
      timers.forEach(clearTimeout)
    }
  }, [mode])

  const theme = {
    '--invite-font': font,
    '--c-bg': colors?.bg,
    '--c-surface': colors?.surface,
    '--c-primary': colors?.primary,
    '--c-secondary': colors?.secondary,
    '--c-text': colors?.text,
    '--c-muted': colors?.muted,
  } as CSSProperties

  return (
    <div lang={lang} className={cn('invite @container relative overflow-clip font-reading', isStill && 'invite-still')} style={{ ...theme, background: 'color-mix(in oklab, var(--c-bg) 82%, black)' }}>
      {/* Computers have room around the invitation */}
      <div className="absolute inset-x-0 top-0 hidden h-svh justify-center overflow-hidden text-white/15 @3xl:flex">
        <Alpona className="aspect-square h-[150%] shrink-0 self-center" />
      </div>

      <div className="relative mx-auto max-w-[480px] overflow-clip shadow-(--shadow-modal) @3xl:max-w-[min(480px,calc(var(--stage-h,100svh)*0.6))]">
        {/* The minimum height keeps short phones from cropping the scene */}
        <div ref={root} className="relative h-(--stage-h,100svh) min-h-[min(165cqw,792px)] overflow-hidden @3xl:min-h-0" style={{ containerType: 'size' }}>
          <div key={round} className="absolute inset-0 select-none animate-invite-in" style={STAGE_UNIT}>
            <Scene open={open} words={getWords(event)} />
          </div>

          {!open && mode !== 'loop' && (
            <button type="button" onClick={() => setOpen(true)} aria-label={guest ? `${text.dear} ${guest}, ${text.tap}` : text.tap} className="absolute inset-0 cursor-pointer focus-visible:outline-4 focus-visible:-outline-offset-8 focus-visible:outline-white" />
          )}
          {/* Like a name written on an envelope */}
          {!open && mode === 'tap' && guest && (
            <p
              className={cn(
                'pointer-events-none absolute inset-x-4 bottom-3 mx-auto w-fit text-balance rounded-2xl bg-(--c-surface) py-1.5 text-center font-festive font-bold leading-snug text-(--c-primary) shadow-(--shadow-float)',
                guest.length > 20 ? 'px-3 text-[15px]' : 'px-5 text-lg', // long names stay on one line
              )}
            >
              {text.dear} {guest}
            </p>
          )}
          {open && mode === 'tap' && (
            <span className="pointer-events-none absolute inset-x-0 bottom-3 flex justify-center">
              <span className="flex animate-bounce items-center gap-1 rounded-full bg-black/45 px-3.5 py-1.5 text-sm font-medium text-white">
                {text.scroll} <ChevronDown className="size-4" aria-hidden="true" />
              </span>
            </span>
          )}
        </div>

        {open && (mode === 'tap' || mode === 'still') && <InviteDetails event={event} lang={lang} guest={guest} onRsvpSubmit={onRsvpSubmit} />}
      </div>
    </div>
  )
}
