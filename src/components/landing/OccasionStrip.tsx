'use client'

import { useLanguage } from '@/lib/language-context'
import { cn } from '@/lib/utils'
import { Laddu, Marigold, Paan, Rose } from './dala-items'

const PIECES = [Marigold, Rose, Paan, Laddu]

export default function OccasionStrip() {
  const { t } = useLanguage()

  return (
    <div className="group overflow-hidden bg-plum py-5 text-white">
      <div className="flex w-max animate-strip group-hover:[animation-play-state:paused] motion-reduce:w-auto motion-reduce:animate-none">
        {[false, true].map((isCopy) => (
          <ul
            key={String(isCopy)}
            aria-hidden={isCopy}
            className={cn('flex shrink-0 items-center motion-reduce:shrink motion-reduce:flex-wrap motion-reduce:justify-center', isCopy && 'motion-reduce:hidden')}
          >
            {t.occasions.map((name, i) => {
              const Piece = PIECES[i % PIECES.length]
              return (
                <li key={name} className="flex items-center gap-7 pl-7 font-festive text-2xl font-semibold leading-normal sm:text-3xl">
                  {name}
                  <svg viewBox="-36 -36 72 72" className="size-8" aria-hidden="true"><Piece /></svg>
                </li>
              )
            })}
          </ul>
        ))}
      </div>
    </div>
  )
}
