'use client'

import { useState, type ComponentType } from 'react'
import { Check } from 'lucide-react'
import { SITE_URL } from '@/lib/site'
import { useLanguage } from '@/lib/language-context'
import { cn } from '@/lib/utils'
import { Laddu, Marigold, Paan, Rose, YellowMarigold } from './dala-items'
import PhoneFrame from './PhoneFrame'

const TILES: [string, ComponentType][] = [
  ['bg-marigold', Marigold],
  ['bg-paan', Rose],
  ['bg-rani', Paan],
  ['bg-peacock', Laddu],
]

function Picture({ Piece, className }: { Piece: ComponentType; className?: string }) {
  return <svg viewBox="-36 -36 72 72" className={className}><Piece /></svg>
}

function ChooseScreen() {
  const { t } = useLanguage()
  return (
    <div className="p-6 pt-12">
      <p className="font-festive text-2xl font-bold">{t.steps.screen.choose}</p>
      <div className="mt-5 grid grid-cols-2 gap-3">
        {TILES.map(([color, Piece], i) => (
          <div key={color} className={cn('grid h-44 place-items-center rounded-2xl', color, i === 0 && 'ring-4 ring-plum ring-offset-3')}>
            <Picture Piece={Piece} className="w-20" />
          </div>
        ))}
      </div>
    </div>
  )
}

function DetailsScreen() {
  const { t } = useLanguage()
  const { couple, and, trays } = t.hero
  const rows = [
    [t.steps.screen.names, `${couple[0]} ${and} ${couple[1]}`],
    [t.steps.screen.date, trays.holud.date],
    [t.steps.screen.venue, trays.holud.venue],
  ]
  return (
    <div className="grid gap-5 p-6 pt-12">
      <p className="font-festive text-2xl font-bold">{trays.holud.name}</p>
      {rows.map(([label, value]) => (
        <div key={label}>
          <p className="mb-1.5 text-plum-muted">{label}</p>
          <p className="rounded-xl border-2 border-plum/15 px-4 py-3 font-medium">{value}</p>
        </div>
      ))}
    </div>
  )
}

function PublishScreen() {
  const { t } = useLanguage()
  const { couple, and, trays } = t.hero
  return (
    <div className="flex h-full flex-col items-center justify-center gap-4 bg-marigold p-6 text-center">
      <div className="flex items-end">
        <Picture Piece={YellowMarigold} className="w-16" />
        <Picture Piece={Marigold} className="w-24" />
        <Picture Piece={YellowMarigold} className="w-16" />
      </div>
      <p className="font-festive text-4xl font-bold leading-tight">{couple[0]} {and} {couple[1]}</p>
      <p className="text-lg">{trays.holud.name}<br />{trays.holud.date}</p>
      <p className="mt-6 flex items-center gap-2 rounded-full bg-white px-5 py-2.5 font-semibold">
        <Check className="size-5 text-paan" /> {t.steps.screen.published}
      </p>
    </div>
  )
}

function SendScreen() {
  const { t } = useLanguage()
  const { couple, and } = t.hero
  return (
    <div className="flex h-full flex-col justify-end gap-3 bg-[#E7F3EC] p-5 pb-10">
      <div className="ml-6 rounded-2xl rounded-br-sm bg-white p-2.5">
        <div className="flex items-center gap-3 rounded-xl bg-marigold p-3">
          <Picture Piece={Marigold} className="w-12 shrink-0" />
          <p className="font-festive text-lg font-bold leading-snug">{couple[0]} {and} {couple[1]}</p>
        </div>
        <p className="px-1.5 pt-2.5">{t.steps.screen.message}</p>
        <p className="break-all px-1.5 pb-1 text-sm text-peacock underline">{SITE_URL.replace('https://', '')}/i/nadia-rafiq</p>
      </div>
      <p className="mr-20 rounded-2xl rounded-bl-sm bg-paan px-4 py-3 text-white">{t.steps.screen.reply}</p>
    </div>
  )
}

const SCREENS = [ChooseScreen, DetailsScreen, PublishScreen, SendScreen]

export default function HowItWorks() {
  const { t, num } = useLanguage()
  const [step, setStep] = useState(0)
  const Screen = SCREENS[step]

  return (
    <section id="how-it-works" className="scroll-mt-24 bg-white px-5 py-20 font-reading text-plum sm:px-8 lg:py-24">
      <div className="mx-auto grid max-w-6xl items-center gap-14 lg:grid-cols-[1.2fr_1fr]">
        <div>
          <h2 className="font-festive text-4xl font-bold leading-tight sm:text-5xl">{t.steps.title}</h2>
          <ol className="mt-8 grid gap-2">
            {t.steps.items.map((item, i) => (
              <li key={item.title}>
                <button
                  type="button"
                  aria-pressed={step === i}
                  onClick={() => setStep(i)}
                  className={cn(
                    'flex w-full cursor-pointer items-start gap-5 rounded-3xl p-5 text-left transition-colors',
                    step === i ? 'bg-marigold' : 'hover:bg-marigold/15',
                  )}
                >
                  <span className="w-8 shrink-0 font-festive text-5xl font-extrabold leading-none">{num(i + 1)}</span>
                  <span>
                    <span className="block font-festive text-2xl font-bold leading-snug">{item.title}</span>
                    <span className="mt-1 block text-lg leading-relaxed">{item.text}</span>
                  </span>
                </button>
              </li>
            ))}
          </ol>
        </div>

        <div aria-hidden="true">
          <PhoneFrame><Screen /></PhoneFrame>
        </div>
      </div>
    </section>
  )
}
