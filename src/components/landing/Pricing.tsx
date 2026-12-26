'use client'

import { Check, Minus } from 'lucide-react'
import Link from 'next/link'
import { useLanguage } from '@/lib/language-context'
import { cn } from '@/lib/utils'

const PRICES = [0, 299, 599, 999]
const HIGHLIGHT = 2

export default function Pricing() {
  const { t, num } = useLanguage()

  return (
    <section id="pricing" className="bg-white px-5 pb-24 pt-20 font-reading text-plum sm:px-8">
      <div className="mx-auto max-w-6xl">
        <h2 className="font-festive text-4xl font-bold leading-tight sm:text-5xl">{t.pricing.title}</h2>
        <p className="mt-3 text-lg leading-relaxed text-plum-muted">{t.pricing.text}</p>

        <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {t.pricing.plans.map((plan, i) => {
            const isHighlight = i === HIGHLIGHT
            return (
              <div
                key={plan}
                className={cn('flex flex-col rounded-[2rem] border-2 p-6', isHighlight ? 'border-marigold bg-marigold' : 'border-plum/15')}
              >
                <h3 className="flex min-h-8 items-center justify-between gap-2 font-festive text-2xl font-bold leading-tight">
                  {plan}
                  {isHighlight && (
                    <span className="rounded-full bg-white px-3 py-1 font-reading text-sm font-semibold">{t.pricing.highlight}</span>
                  )}
                </h3>
                <p className="mt-2 font-festive text-5xl font-extrabold leading-tight">৳{num(PRICES[i])}</p>

                <ul className="mt-6 grid gap-3.5">
                  {t.pricing.rows.map((row) => {
                    const value = row.values[i]
                    return (
                      <li key={row.label} className="flex gap-3 leading-snug">
                        {value === false
                          ? <Minus className="mt-0.5 size-5 shrink-0 opacity-60" />
                          : <Check className="mt-0.5 size-5 shrink-0" />}
                        <span className={cn(value === false && !isHighlight && 'text-plum-muted')}>
                          {row.label}
                          {typeof value === 'string' && <strong className="block font-semibold">{value}</strong>}
                          {value === false && <span className="sr-only">: {t.pricing.notIncluded}</span>}
                        </span>
                      </li>
                    )
                  })}
                </ul>

                <div className="mt-auto pt-8">
                  <Link
                    href="/register"
                    className={cn(
                      'flex h-12 items-center justify-center rounded-full font-semibold transition-colors',
                      isHighlight ? 'bg-plum text-white hover:bg-alta' : 'border-2 border-plum/20 hover:border-plum',
                    )}
                  >
                    {t.pricing.start}
                  </Link>
                </div>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
