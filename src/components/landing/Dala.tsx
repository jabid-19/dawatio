'use client'

import type { ComponentType } from 'react'
import { useLanguage } from '@/lib/language-context'
import {
  Attar, Cardamom, Dates, Gamcha, Laddu, MangoLeaf, Marigold, Paan, PaanKhili,
  Rose, RoseLeaf, Rosogolla, Turmeric, TurmericPaste, YellowMarigold,
} from './dala-items'

export type Occasion = 'holud' | 'nikah' | 'boubhat'

interface Tray {
  color: string
  cloth: string
  ribbon: [string, string]
  outer: ComponentType[]
  inner: ComponentType[]
}

const TRAYS: Record<Occasion, Tray> = {
  holud: {
    color: '#C8102E',
    cloth: '#C8102E',
    ribbon: ['#D81B72', '#FFE9B8'],
    outer: [Marigold, YellowMarigold],
    inner: [Turmeric, MangoLeaf, TurmericPaste, MangoLeaf, Gamcha, MangoLeaf],
  },
  nikah: {
    color: '#0F7B4F',
    cloth: '#FBD3E1',
    ribbon: ['#F7A81B', '#FFFFFF'],
    outer: [Rose, RoseLeaf],
    inner: [Dates, Rose, Attar, Rose],
  },
  boubhat: {
    color: '#D81B72',
    cloth: '#F7A81B',
    ribbon: ['#0F7B4F', '#FFE9B8'],
    outer: [Paan, Cardamom],
    inner: [Rosogolla, PaanKhili, Laddu, PaanKhili],
  },
}

const SHADOW = { filter: 'drop-shadow(0 4px 0 rgba(59,15,46,0.22))' }

// Lays `count` pieces around a circle, one after another.
function PieceRing({ pieces, count, radius, scale, delay }: {
  pieces: ComponentType[]; count: number; radius: number; scale: number; delay: number
}) {
  return (
    <g style={SHADOW}>
      {Array.from({ length: count }, (_, i) => {
        const Piece = pieces[i % pieces.length]
        return (
          <g key={i} transform={`rotate(${(i * 360) / count}) translate(0 ${-radius}) scale(${scale})`}>
            <g
              className="origin-center animate-dala-item [transform-box:fill-box] motion-reduce:animate-none"
              style={{ animationDelay: `${delay + i * 35}ms` }}
            >
              <Piece />
            </g>
          </g>
        )
      })}
    </g>
  )
}

export default function Dala({ occasion }: { occasion: Occasion }) {
  const { t } = useLanguage()
  const tray = TRAYS[occasion]
  const text = t.hero.trays[occasion]
  const [bride, groom] = t.hero.couple
  const Emblem = tray.outer[0]

  return (
    <div className="absolute inset-0 animate-dala @container motion-reduce:animate-none">
      <svg
        viewBox="-330 -330 660 660"
        role="img"
        aria-label={text.alt}
        className="absolute inset-0 size-full overflow-visible"
      >
        <circle cy="16" r="318" fill="#3B0F2E" opacity="0.25" />
        <circle r="300" fill="none" stroke="#FFFFFF" strokeWidth="40" pathLength="48" strokeDasharray="0 1" strokeLinecap="round" />
        <circle r="304" fill={tray.ribbon[0]} />
        <circle r="287" fill="none" stroke={tray.ribbon[1]} strokeWidth="32" pathLength="72" strokeDasharray="0.5 0.5" />
        <circle r="270" fill="#3B0F2E" opacity="0.3" />
        <circle r="266" fill={tray.cloth} />
        <circle r="142" fill="none" stroke="#FFFFFF" strokeOpacity="0.7" strokeWidth="6" pathLength="40" strokeDasharray="0 1" strokeLinecap="round" />

        <PieceRing pieces={tray.outer} count={22} radius={233} scale={0.98} delay={900} />
        <PieceRing pieces={tray.inner} count={12} radius={174} scale={1.18} delay={1650} />
      </svg>

      <div className="absolute inset-0 grid place-items-center [perspective:1400px]">
        <div className="relative aspect-[3/4] w-[37%] animate-card-rise text-center text-plum [transform-style:preserve-3d] motion-reduce:animate-none">
          <div className="absolute inset-x-0 top-0 flex h-1/2 flex-col items-center justify-center gap-[1.5cqw] rounded-t-[1.6cqw] bg-white shadow-[0_1.4cqw_0_rgba(59,15,46,0.22)]">
            <svg viewBox="-36 -36 72 72" className="w-[8cqw]" aria-hidden="true"><Emblem /></svg>
            <p className="font-festive text-[5.6cqw] font-bold leading-tight" style={{ color: tray.color }}>{text.name}</p>
          </div>

          <div className="absolute inset-x-0 top-1/2 h-1/2 origin-top animate-card-unfold [transform-style:preserve-3d] motion-reduce:animate-none">
            <div className="absolute inset-0 flex flex-col items-center justify-center gap-[1cqw] rounded-b-[1.6cqw] border-t border-plum/10 bg-white shadow-[0_1.4cqw_0_rgba(59,15,46,0.22)] [backface-visibility:hidden]">
              <p className="font-festive text-[4.6cqw] font-semibold leading-tight">{bride} {t.hero.and} {groom}</p>
              <p className="text-[2.7cqw] leading-normal text-plum-muted">{text.date}<br />{text.venue}</p>
            </div>
            <div
              className="absolute inset-0 grid place-items-center rounded-t-[1.6cqw] text-white [backface-visibility:hidden] [transform:rotateX(180deg)_translateZ(1px)]"
              style={{ background: tray.color }}
              aria-hidden="true"
            >
              <span className="grid size-[84%] place-items-center rounded-[1cqw] border-2 border-dotted border-white/80 font-festive text-[6cqw] font-bold">
                {t.hero.cover}
              </span>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
