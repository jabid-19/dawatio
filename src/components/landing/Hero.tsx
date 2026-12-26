'use client'

import { useEffect, useState } from 'react'
import Link from 'next/link'
import { useLanguage } from '@/lib/language-context'
import { cn } from '@/lib/utils'
import { Alpona } from './Alpona'
import Dala, { type Occasion } from './Dala'
import { Marigold, Paan, Rose } from './dala-items'

const ORDER: Occasion[] = ['holud', 'nikah', 'boubhat']
const PIECES = { holud: Marigold, nikah: Rose, boubhat: Paan }
const SCREENS = {
  holud: 'bg-marigold text-plum',
  nikah: 'bg-paan text-white',
  boubhat: 'bg-rani text-white',
}

const TRAY_TIME = 7000

export default function Hero() {
  const { t } = useLanguage()
  const [picked, setPicked] = useState<Occasion | null>(null)
  const [turn, setTurn] = useState(0)

  // Shows each tray once, returns to the first and stops. Choosing one stops it straight away.
  useEffect(() => {
    if (picked || turn === ORDER.length) return
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const timer = setTimeout(() => setTurn(turn + 1), TRAY_TIME)
    return () => clearTimeout(timer)
  }, [picked, turn])

  const occasion = picked ?? ORDER[turn % ORDER.length]
  const onMarigold = occasion === 'holud'

  return (
    <section className={cn('relative overflow-hidden font-reading transition-colors duration-700', SCREENS[occasion])}>
      <div className="mx-auto grid max-w-7xl items-center gap-10 px-5 pb-16 pt-32 sm:px-8 lg:min-h-svh lg:grid-cols-[1fr_1.1fr] lg:gap-6 lg:pb-12 lg:pt-28">
        <div className="relative z-10">
          <h1 className="max-w-[11ch] font-festive text-[clamp(3rem,6.4vw,5.5rem)] font-extrabold leading-[1.12]">
            {t.hero.title}
          </h1>
          <p className="mt-5 max-w-[42ch] text-lg leading-relaxed sm:text-xl sm:leading-relaxed lg:max-w-[36ch]">{t.hero.text}</p>

          <div className="mt-8 flex flex-wrap items-center gap-x-7 gap-y-4">
            <Link
              href="/register"
              className={cn(
                'inline-flex h-14 items-center rounded-full px-8 text-lg font-semibold transition-colors duration-300 focus-visible:outline-4 focus-visible:outline-offset-4 focus-visible:outline-current',
                onMarigold ? 'bg-plum text-white hover:bg-alta' : 'bg-white text-plum hover:bg-marigold',
              )}
            >
              {t.hero.start}
            </Link>
            <Link href="#designs" className="text-lg font-semibold underline decoration-2 underline-offset-8 hover:decoration-4">
              {t.hero.see}
            </Link>
          </div>

          <div role="group" aria-label={t.hero.choose} className="mt-10 flex flex-wrap gap-2 sm:gap-2.5">
            {ORDER.map((id) => {
              const Piece = PIECES[id]
              const isActive = occasion === id
              return (
                <button
                  key={id}
                  type="button"
                  aria-pressed={isActive}
                  onClick={() => setPicked(id)}
                  className={cn(
                    'flex h-12 cursor-pointer items-center gap-2 rounded-full border-2 pl-1.5 pr-3 font-semibold sm:pr-4 transition-colors focus-visible:outline-4 focus-visible:outline-offset-2 focus-visible:outline-current',
                    isActive ? 'border-white bg-white text-plum' : 'border-current/40 hover:border-current',
                  )}
                >
                  <svg viewBox="-36 -36 72 72" className="size-7 rounded-full bg-white p-0.5 sm:size-8" aria-hidden="true"><Piece /></svg>
                  {t.hero.trays[id].name}
                </button>
              )
            })}
          </div>
        </div>

        <div className="relative mx-auto aspect-square w-[min(100%,620px)] lg:translate-x-[8%]">
          {/* The pattern fades out where it would run under the text */}
          <div className="absolute left-1/2 top-1/2 w-[194%] -translate-x-1/2 -translate-y-1/2 [mask-image:linear-gradient(to_bottom,transparent_18%,black_27%)] lg:[mask-image:linear-gradient(to_right,transparent_11%,black_26%)]">
            <Alpona className="w-full animate-alpona text-white motion-reduce:animate-none" />
          </div>
          <Dala key={occasion} occasion={occasion} />
        </div>
      </div>
    </section>
  )
}
