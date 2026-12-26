import type { CSSProperties, ReactNode } from 'react'
import { Pointer } from 'lucide-react'
import { Marigold, YellowMarigold } from '@/components/landing/dala-items'
import { isArabic } from '@/lib/i18n/invite'
import { cn } from '@/lib/utils'

// Every scene is drawn on a 400 × 720 sheet that always covers the screen.
// One sheet unit is var(--u), so artwork and words grow together on any phone.

export interface Words {
  greeting: string
  arabic?: string
  label: string
  first: string
  second?: string
  and: string
  line: string
  date: string
  venue: string
  tap: string
}

export interface SceneProps {
  open: boolean
  words: Words
}

export const STAGE_UNIT = { '--u': 'max(100cqw / 400, 100cqh / 720)' } as CSSProperties
export const u = (n: number) => `calc(var(--u) * ${n})`

const EASE = 'cubic-bezier(0.3, 0.9, 0.3, 1)'

// Style for something that moves from one place to another when the invitation opens.
export function go(open: boolean, closed: CSSProperties, opened: CSSProperties, seconds = 1, delay = 0, ease = EASE): CSSProperties {
  return {
    ...(open ? opened : closed),
    transition: `transform ${seconds}s ${ease} ${delay}s, opacity ${seconds}s ${ease} ${delay}s`,
  }
}

const ALIGN = { bottom: 'bottom-0', center: 'top-1/2 -translate-y-1/2', top: 'top-0' }

export function Layer({ align = 'bottom', className, style, children }: { align?: keyof typeof ALIGN; className?: string; style?: CSSProperties; children: ReactNode }) {
  return (
    <div className={cn('absolute left-1/2 -translate-x-1/2', ALIGN[align], className)} style={{ width: u(400), height: u(720), ...style }}>
      {children}
    </div>
  )
}

interface PieceProps {
  x?: number
  y?: number
  w?: number
  h?: number
  className?: string
  style?: CSSProperties
  children: ReactNode
}

// One piece of cut paper. Its own <svg>, so the phone can move it without redrawing the rest.
export function Piece({ x = 0, y = 0, w = 400, h = 720, className, style, children }: PieceProps) {
  return (
    <svg
      viewBox={`${x} ${y} ${w} ${h}`}
      aria-hidden="true"
      className={cn('pointer-events-none absolute overflow-visible', className)}
      style={{ left: `${x / 4}%`, top: `${y / 7.2}%`, width: `${w / 4}%`, height: `${h / 7.2}%`, ...style }}
    >
      {children}
    </svg>
  )
}

export const at = (x: number, y: number, scale = 1, turn = 0) => `translate(${x} ${y}) rotate(${turn}) scale(${scale})`
export const round = (n: number) => Math.round(n * 10) / 10

// ─── Shared decorations ───────────────────────────────────────────────────────

interface Curve { x1: number; y1: number; x2: number; y2: number; drop: number; count: number }

function points({ x1, y1, x2, y2, drop, count }: Curve) {
  return Array.from({ length: count }, (_, i) => {
    const t = i / (count - 1)
    return [round(x1 + (x2 - x1) * t), round(y1 + (y2 - y1) * t + 4 * drop * t * (1 - t))]
  })
}

export function Garland({ size = 0.34, ...curve }: Curve & { size?: number }) {
  return points(curve).map(([x, y], i) => (
    <g key={i} transform={at(x, y, size)}>{i % 2 ? <YellowMarigold /> : <Marigold />}</g>
  ))
}

const BULB_COLOURS = ['#FFD23F', '#FF5FA2', '#5BE3C0', '#FF9A3C', '#8FD3FF']

export function Bulbs({ open, delay = 0, ...curve }: Curve & { open: boolean; delay?: number }) {
  const spots = points(curve)
  return (
    <>
      <polyline points={spots.join(' ')} fill="none" stroke="#1B0A1E" strokeOpacity="0.5" strokeWidth="1.5" />
      {spots.map(([x, y], i) => (
        <g key={i} fill={BULB_COLOURS[i % 5]} style={{ opacity: open ? 1 : 0.25, transition: `opacity 0.25s ${delay + i * 0.06}s` }}>
          <circle cx={x} cy={y + 5} r="9" opacity="0.28" />
          <circle cx={x} cy={y + 5} r="4" />
        </g>
      ))}
    </>
  )
}

export function Cloud({ fill = '#FFFFFF' }: { fill?: string }) {
  return <path d="M-70 24C-96 24-98-8-72-10C-70-38-34-46-20-28C-8-54 38-50 42-20C66-30 92-6 78 14C74 22 66 24 58 24Z" fill={fill} />
}

// Petals, confetti or flowers drifting down over the whole screen.
export function Falling({ open, count = 14, children }: { open: boolean; count?: number; children: (i: number) => ReactNode }) {
  if (!open) return null
  return (
    <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden="true">
      {Array.from({ length: count }, (_, i) => (
        <span
          key={i}
          className="absolute top-0 animate-invite-fall"
          style={{
            left: `${(i * 37 + 9) % 100}%`,
            animationDuration: `${7 + (i % 5)}s`,
            animationDelay: `${round(-0.9 * i)}s`,
            '--drift': `${((i % 5) - 2) * 14}cqw`,
          } as CSSProperties}
        >
          {children(i)}
        </span>
      ))}
    </div>
  )
}

export const PETAL_COLOURS = ['#FF8A1F', '#FFC933', '#EE5A12', '#FFFFFF', '#F0579A']

export function Petal({ colour }: { colour: string }) {
  return <span className="block" style={{ width: u(11), height: u(7), borderRadius: '80% 20% 80% 20%', background: colour }} />
}

// ─── Words ────────────────────────────────────────────────────────────────────

export const letters = (text: string) => text.replace(/\p{M}/gu, '').length

export function Names({ words, size, inline, className }: { words: Words; size: number; inline?: boolean; className?: string }) {
  const { first, second, and } = words
  const longest = Math.max(letters(first), letters(second ?? ''))
  // A pair of names gets a line each. A long title wraps, so it only needs to shrink a little.
  const fit = second ? Math.min(1, 8 / longest) : longest > 18 ? 0.6 : longest > 9 ? 0.74 : 1
  return (
    <p className={cn('text-balance font-(family-name:--invite-font) font-bold', !inline && 'pt-[0.12em]', className)} style={{ fontSize: u(round(size * fit)), lineHeight: 1.22 }}>
      {second ? (
        <>
          <span className={inline ? undefined : 'block'}>{first}</span>
          <span className={cn('opacity-80', inline ? 'mx-[0.3em]' : 'my-[-0.1em] block')} style={{ fontSize: '0.55em' }}>{and}</span>
          <span className={inline ? undefined : 'block'}>{second}</span>
        </>
      ) : first}
    </p>
  )
}

export function Reveal({ open, delay, className, style, children }: { open: boolean; delay: number; className?: string; style?: CSSProperties; children: ReactNode }) {
  return (
    <div
      className={className}
      style={{ ...style, ...go(open, { opacity: 0, transform: `translateY(${u(16)})` }, { opacity: 1, transform: 'none' }, 0.9, delay) }}
    >
      {children}
    </div>
  )
}

// "Assalamu Alaikum" or whatever the host starts with. Nothing if they left it empty.
export function Greeting({ words, className, size = 17 }: { words: Words; className?: string; size?: number }) {
  if (!words.greeting) return null
  const arabic = isArabic(words.greeting)
  return (
    <p
      {...(arabic && { lang: 'ar', dir: 'rtl' })}
      className={cn('text-balance font-semibold', arabic ? 'font-(family-name:--font-amiri)' : 'font-festive', className)}
      style={{ fontSize: u(arabic ? size * 1.25 : size), lineHeight: 1.45 }}
    >
      {words.greeting}
    </p>
  )
}

// The date and place, one under the other.
export function WhenWhere({ words, className }: { words: Words; className?: string }) {
  return (
    <div className={className}>
      <p className="font-festive font-bold" style={{ fontSize: u(18), lineHeight: 1.45 }}>{words.date}</p>
      <p className="font-medium" style={{ fontSize: u(15), lineHeight: 1.5 }}>{words.venue}</p>
    </div>
  )
}

// The usual block of words over an opened scene: greeting, occasion, names, a line, then date and place.
export function OpenWords({ open, words, delay, size = 56, greetingSize, className, style, nameClass }: { open: boolean; words: Words; delay: number; size?: number; greetingSize?: number; className?: string; style?: CSSProperties; nameClass?: string }) {
  return (
    <div className={cn('absolute inset-x-0 mx-auto text-center', className)} style={{ width: u(290), ...style }}>
      <Reveal open={open} delay={delay}>
        <Greeting words={words} size={greetingSize} />
        <p className="font-festive font-bold" style={{ fontSize: u(20), lineHeight: 1.4 }}>{words.label}</p>
      </Reveal>
      <Reveal open={open} delay={delay + 0.25}>
        <Names words={words} size={size} className={nameClass} />
      </Reveal>
      <Reveal open={open} delay={delay + 0.5} style={{ marginTop: u(6) }}>
        <p className="text-balance font-medium" style={{ fontSize: u(15), lineHeight: 1.5 }}>{words.line}</p>
      </Reveal>
      <Reveal open={open} delay={delay + 0.75} style={{ marginTop: u(8) }}>
        <WhenWhere words={words} />
      </Reveal>
    </div>
  )
}

export function TapHint({ words, className, style }: { words: Words; className?: string; style?: CSSProperties }) {
  return (
    <span
      className={cn('inline-flex animate-invite-tap items-center rounded-full font-festive font-semibold', className)}
      style={{ fontSize: u(15), gap: u(6), padding: `${u(8)} ${u(16)}`, ...style }}
    >
      <Pointer style={{ width: u(16), height: u(16) }} aria-hidden="true" />
      {words.tap}
    </span>
  )
}
