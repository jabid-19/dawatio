import type { CSSProperties } from 'react'
import { Falling, Layer, Names, OpenWords, Piece, TapHint, at, go, letters, u, type SceneProps } from '../stage'

const LIGHT = '#FFE9AE'
const DARK = '#A4691A'
const GOLD = 'var(--c-secondary)'
const PETALS = ['#E4572E', '#1FA79A']
const KHATAM = 'M0-40L11.7-28.3H28.3V-11.7L40 0L28.3 11.7V28.3H11.7L0 40L-11.7 28.3H-28.3V11.7L-40 0L-28.3-11.7V-28.3H-11.7Z'
const INK: CSSProperties = { backgroundImage: `linear-gradient(${LIGHT}, ${GOLD} 45%, ${DARK} 72%, ${LIGHT})` }

const CENTRE = { x: 200, y: 178 }
const SCALE = 1.12 // of the big medallion
const REVEAL = 1.1 // when the pen touches the paper
const LINE = 1.1 // seconds for each line it writes

const ring = (count: number) => Array.from({ length: count }, (_, i) => (360 / count) * i)

// The sunburst that opens old illuminated books: rays, petals and a dark centre for the writing.
function Rays() {
  return ring(32).map((turn, i) => (
    <g key={turn} transform={`rotate(${turn})`}>
      <path d={i % 2 ? 'M0-120V-132' : 'M0-120V-138'} stroke={GOLD} strokeWidth="1.6" />
      {i % 2 ? <circle cy="-134" r="2.2" fill={LIGHT} /> : <path d="M0-148L3.4-141L0-134L-3.4-141Z" fill={GOLD} />}
    </g>
  ))
}

function Petals() {
  return ring(16).map((turn, i) => (
    <g key={turn} transform={`rotate(${turn})`}>
      <path d="M-19-90C-25-108-9-114 0-131C9-114 25-108 19-90Z" fill={GOLD} />
      <path d="M-13-92C-17-105-6-110 0-121C6-110 17-105 13-92Z" fill={PETALS[i % 2]} />
      <path d="M-5-94C-7-101-3-104 0-110C3-104 7-101 5-94Z" fill={LIGHT} />
    </g>
  ))
}

function Disc() {
  return (
    <>
      <circle r="98" fill={GOLD} />
      <circle r="98" fill="none" stroke={DARK} strokeWidth="1.5" />
      <circle r="93.5" fill="none" stroke={LIGHT} strokeWidth="4" pathLength="72" strokeDasharray="0 1" strokeLinecap="round" />
      <circle r="89" fill="color-mix(in oklab, var(--c-bg) 72%, black)" />
      <circle r="84" fill="none" stroke={GOLD} strokeWidth="1.2" />
    </>
  )
}

// Two lines of about the same length, so they fill the round space.
function toLines(text: string) {
  const words = text.trim().split(/\s+/)
  const cuts = words.map((_, i) => [words.slice(0, i + 1).join(' '), words.slice(i + 1).join(' ')])
  const longest = (lines: string[]) => Math.max(...lines.map(letters))
  return cuts.reduce((best, cut) => (longest(cut) < longest(best) ? cut : best)).filter(Boolean)
}

function Calligraphy({ text, open }: { text: string; open: boolean }) {
  const lines = toLines(text)
  const longest = Math.max(...lines.map(letters))
  const size = Math.min(59, 500 / longest)
  const hasMarks = /\p{M}/u.test(text) // they sit above the letters and need room there
  return (
    <div lang="ar" dir="rtl" className="flex flex-col items-center font-(family-name:--font-amiri) font-bold" style={{ fontSize: u(size), paddingTop: hasMarks ? '0.36em' : undefined }}>
      {lines.map((line, i) => {
        const delay = REVEAL + i * LINE
        return (
          <div key={i} className="relative" style={{ marginBlock: '-0.34em' }}>
            <p
              className="whitespace-nowrap bg-clip-text px-[0.15em] text-transparent"
              style={{ ...INK, lineHeight: 1.9, clipPath: `inset(0 0 0 ${open ? 0 : 100}%)`, transition: `clip-path ${LINE}s ease-in-out ${delay}s` }}
            >
              {line}
            </p>
            {open && (
              <div className="absolute inset-x-0 top-[62%] animate-invite-write opacity-0" style={{ '--reach': '50%', animationDelay: `${delay}s`, animationDuration: `${LINE}s` } as CSSProperties}>
                <svg viewBox="0 0 60 80" aria-hidden="true" className="absolute left-1/2 overflow-visible" style={{ width: u(46), bottom: 0 }}>
                  <path d="M0 80L6 62L46 4L58 12L18 70Z" fill="#8A4B1E" />
                  <path d="M46 4L58 12L54 18L42 10Z" fill={LIGHT} />
                  <path d="M0 80L6 62L18 70Z" fill={GOLD} />
                </svg>
              </div>
            )}
          </div>
        )
      })}
    </div>
  )
}

const CORNERS = [
  { x: 0, y: 0, size: 0.5 }, { x: 100, y: 0, size: 0.5 },
  { x: 0, y: 100, size: 0.72 }, { x: 100, y: 100, size: 0.72 },
]

export default function SalamScene({ open, words }: SceneProps) {
  return (
    <>
      <div className="absolute inset-0" style={{ background: 'radial-gradient(circle at 50% 24%, color-mix(in oklab, var(--c-bg) 82%, white), var(--c-bg) 58%, color-mix(in oklab, var(--c-bg) 78%, black))' }} />
      <Layer>
        <Piece>
          <g fill="none" stroke={GOLD} strokeOpacity="0.2">
            {Array.from({ length: 60 }, (_, i) => <path key={i} d={KHATAM} transform={at((i % 6) * 80, Math.floor(i / 6) * 80)} />)}
            {Array.from({ length: 60 }, (_, i) => <path key={i} d={KHATAM} transform={at((i % 6) * 80 + 40, Math.floor(i / 6) * 80 + 40, 0.42)} />)}
          </g>
        </Piece>
      </Layer>

      {/* A gold frame, with a quarter of the same sunburst in each corner */}
      <div className="absolute border-(--c-secondary)" style={{ inset: u(9), borderWidth: u(2) }} />
      <div className="absolute border-(--c-secondary)" style={{ inset: u(14), borderWidth: u(0.8) }} />
      {CORNERS.map(({ x, y, size }) => (
        <svg key={`${x}${y}`} viewBox="-1 -1 2 2" aria-hidden="true" className="absolute overflow-visible" style={{ left: `${x}%`, top: `${y}%`, width: u(2), height: u(2), margin: u(-1) }}>
          <g style={{ transformOrigin: '0 0', ...go(open, { transform: `scale(${size * 1.35}) rotate(-60deg)` }, { transform: `scale(${size})` }, 1.8) }}>
            <Rays /><Petals /><Disc />
            {ring(8).map((turn) => <path key={turn} transform={`rotate(${turn})`} d="M0-78C-14-62-8-46 0-34C8-46 14-62 0-78Z" fill={GOLD} />)}
          </g>
        </svg>
      ))}

      <Layer align="top">
        <div className="absolute inset-0" style={{ transformOrigin: `${CENTRE.x / 4}% ${CENTRE.y / 7.2}%`, ...go(open, { transform: `translateY(calc(50cqh - ${u(CENTRE.y)})) scale(1.16)` }, { transform: 'none' }, 1.3) }}>
          <Piece>
            <g transform={at(CENTRE.x, CENTRE.y, SCALE)}>
              <g style={go(open, { transform: 'scale(0.8) rotate(-45deg)', opacity: 0 }, { transform: 'none', opacity: 1 }, 1.5, 0.25)}><Rays /></g>
              <g style={go(open, { transform: 'scale(0.86) rotate(90deg)' }, { transform: 'none' }, 1.5, 0.1)}><Petals /></g>
              <Disc />
            </g>
          </Piece>
        </div>
        <div className="absolute inset-x-0 flex items-center justify-center" style={{ top: u(CENTRE.y - 89), height: u(178) }}>
          {words.arabic && <Calligraphy text={words.arabic} open={open} />}
        </div>
      </Layer>

      <OpenWords open={open} words={words} delay={2.4} size={46} className="text-[#FFF8E4]" nameClass="text-(--c-secondary)" style={{ top: u(352), width: u(290) }} />
      <Falling open={open} count={9}>
        {(i) => <span className="block rotate-45" style={{ width: u(4 + (i % 3) * 2), height: u(4 + (i % 3) * 2), background: i % 2 ? LIGHT : GOLD }} />}
      </Falling>

      <div className="absolute inset-0 flex flex-col items-center justify-center text-center text-[#FFF8E4]" style={{ gap: u(2), ...go(open, { opacity: 1 }, { opacity: 0 }, 0.3) }}>
        <p className="text-balance font-festive font-bold" style={{ fontSize: u(15), width: u(150), lineHeight: 1.35 }}>{words.label}</p>
        <div style={{ width: u(196) }}><Names words={words} size={34} className="text-(--c-secondary)" /></div>
        <TapHint words={words} className="bg-(--c-secondary) text-[#2A1B05]" style={{ marginTop: u(6), fontSize: u(14) }} />
      </div>
    </>
  )
}
