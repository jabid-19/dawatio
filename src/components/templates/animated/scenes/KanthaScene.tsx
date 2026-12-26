import { useId, type CSSProperties, type ReactNode } from 'react'
import { Layer, Names, OpenWords, TapHint, at, go, u, type SceneProps } from '../stage'

const RED = '#E8385A'
const YELLOW = '#FFD23F'
const GREEN = '#3FBF7F'
const BLUE = '#4FB3F0'
const CREAM = '#FFF6E3'

// Running stitch: a shape in one colour with lines of thread over it
function Kolka() {
  return (
    <>
      <path d="M0 44C-40 40-46-12-14-36C8-52 40-40 34-16C30-2 14-4 14-14C2-2 36 16 0 44Z" fill={RED} />
      <path d="M0 34C-28 30-34-8-10-26C6-38 26-30 24-18" fill="none" stroke={YELLOW} strokeWidth="4" strokeDasharray="7 5" strokeLinecap="round" />
      <path d="M-4 22C-18 14-20-6-6-14" fill="none" stroke={CREAM} strokeWidth="4" strokeDasharray="6 5" strokeLinecap="round" />
    </>
  )
}

function Elephant() {
  return (
    <>
      <path d="M-46 30V-6C-46-34-10-38 12-32C22-46 50-42 52-20C56-6 62 8 72 6C70 20 52 18 46 2C44 10 40 12 34 12V30H18V14H-24V30Z" fill={BLUE} />
      <path d="M-30-30H6L10 2H-34Z" fill={RED} />
      <path d="M-34 2H10M-31-18H7" stroke={YELLOW} strokeWidth="4" strokeDasharray="6 4" />
      <path d="M24-30C36-30 36-8 24-6C18-14 18-24 24-30Z" fill={CREAM} />
      <circle cx="42" cy="-24" r="3" fill="#1B0A1E" />
      <path d="M-46-4Q-56 4-52 16" fill="none" stroke={BLUE} strokeWidth="5" strokeLinecap="round" />
    </>
  )
}

function Fish() {
  return (
    <>
      <path d="M-34 0C-16-24 18-20 30 0C18 20-16 24-34 0ZM26 0L48-16V16Z" fill={GREEN} />
      <path d="M-10-10Q0 0-10 10M2-11Q12 0 2 11M14-9Q22 0 14 9" fill="none" stroke={YELLOW} strokeWidth="3.5" strokeDasharray="5 3" strokeLinecap="round" />
      <circle cx="-20" cy="-3" r="3.5" fill={CREAM} />
    </>
  )
}

function Lotus() {
  return (
    <>
      {[-72, 72, -48, 48, -24, 24, 0].map((turn, i) => (
        <g key={turn} transform={`rotate(${turn})`}>
          <path d="M0 6C-16-14-14-40 0-54C14-40 16-14 0 6Z" fill={i > 4 ? CREAM : i > 1 ? '#FF9DB8' : RED} />
          <path d="M0-2V-42" stroke={i > 1 ? RED : YELLOW} strokeWidth="2.5" strokeDasharray="5 4" />
        </g>
      ))}
      <path d="M-40 12Q0 26 40 12" fill="none" stroke={GREEN} strokeWidth="6" strokeLinecap="round" />
    </>
  )
}

function QuiltArt() {
  return (
    <>
      <rect width="400" height="720" fill="var(--c-bg)" />
      <path d={Array.from({ length: 48 }, (_, i) => `M${i % 2 ? 6 : 0} ${8 + i * 15}H400`).join('')} stroke="#FFFFFF" strokeOpacity="0.2" strokeWidth="2" strokeDasharray="8 7" />
      <rect x="26" y="26" width="348" height="668" rx="6" fill="none" stroke={CREAM} strokeWidth="4" strokeDasharray="11 7" />
      <rect x="38" y="38" width="324" height="644" rx="4" fill="none" stroke={YELLOW} strokeWidth="14" strokeDasharray="14 9" />
      <rect x="50" y="50" width="300" height="620" rx="4" fill="none" stroke={GREEN} strokeWidth="4" strokeDasharray="11 7" />

      <g transform={at(92, 106, 0.95, -30)}><Kolka /></g>
      <g transform="translate(308 106) scale(-0.95 0.95) rotate(-30)"><Kolka /></g>
      <g transform="translate(92 614) scale(0.95 -0.95) rotate(-30)"><Kolka /></g>
      <g transform="translate(308 614) scale(-0.95 -0.95) rotate(-30)"><Kolka /></g>
      <g transform={at(200, 124, 1.05)}><Lotus /></g>
      <g transform={at(142, 616, 0.72)}><Elephant /></g>
      <g transform="translate(258 616) scale(-0.72 0.72)"><Elephant /></g>
      <g transform={at(200, 652, 0.4)}><Lotus /></g>
      <g transform={at(82, 208, 0.62, -60)}><Fish /></g>
      <g transform={at(318, 208, 0.62, -120)}><Fish /></g>
      <g transform={at(82, 520, 0.62, 60)}><Fish /></g>
      <g transform={at(318, 520, 0.62, 120)}><Fish /></g>

      {/* Medallion for the words */}
      <ellipse cx="200" cy="366" rx="138" ry="192" fill="none" stroke={RED} strokeWidth="26" pathLength="44" strokeDasharray="0 1" strokeLinecap="round" />
      <ellipse cx="200" cy="366" rx="138" ry="192" fill="none" stroke={YELLOW} strokeWidth="10" pathLength="44" strokeDasharray="0 1" strokeLinecap="round" />
      <ellipse cx="200" cy="366" rx="130" ry="184" fill={CREAM} />
      <ellipse cx="200" cy="366" rx="125" ry="179" fill="none" stroke={GREEN} strokeWidth="4" strokeDasharray="10 7" />
    </>
  )
}

// The plain side of the cloth, seen while it is folded
function Lining() {
  return (
    <>
      <rect width="200" height="360" fill="var(--c-secondary)" />
      <path d={Array.from({ length: 22 }, (_, i) => `M${i % 2 ? 6 : 0} ${10 + i * 16}H200`).join('')} stroke="#FFFFFF" strokeOpacity="0.55" strokeWidth="2.5" strokeDasharray="9 7" />
      <rect x="10" y="10" width="180" height="340" fill="none" stroke="var(--c-primary)" strokeWidth="5" strokeDasharray="12 8" />
      <rect x="20" y="20" width="160" height="320" fill="none" stroke="#12A06A" strokeWidth="3" strokeDasharray="12 8" />
    </>
  )
}

const HIDE_BACK: CSSProperties = { backfaceVisibility: 'hidden', WebkitBackfaceVisibility: 'hidden' }
const FOLD = 'cubic-bezier(0.45, 0.05, 0.3, 1)'

// A quarter of the quilt with the lining behind it
function Quarter({ art, x, y, flip, style }: { art: string; x: number; y: number; flip: string; style?: CSSProperties }) {
  return (
    <div className="absolute" style={{ left: u(x), top: 0, width: u(200), height: u(360), transformStyle: 'preserve-3d', ...style }}>
      <svg viewBox={`${x} ${y} 200 360`} className="absolute left-0 top-0 size-[calc(100%+1px)]" style={HIDE_BACK} aria-hidden="true"><use href={`#${art}`} /></svg>
      <svg viewBox="0 0 200 360" className="absolute inset-0 size-full" style={{ ...HIDE_BACK, transform: flip }} aria-hidden="true"><Lining /></svg>
    </div>
  )
}

function Half({ children, style }: { children: ReactNode; style: CSSProperties }) {
  return <div className="absolute left-0 w-full" style={{ height: u(360), transformStyle: 'preserve-3d', ...style }}>{children}</div>
}

export default function KanthaScene({ open, words }: SceneProps) {
  const art = useId()
  const right = (lift: string) => ({ transformOrigin: '0 50%', ...go(open, { transform: `rotateY(-180deg) translateZ(${lift})` }, { transform: 'none' }, 1.1, 1.15, FOLD) })
  return (
    <>
      {/* Woven mat */}
      <div
        className="absolute inset-0"
        style={{
          backgroundColor: '#0E8C95',
          backgroundImage: 'repeating-linear-gradient(45deg, rgb(255 255 255 / 0.16) 0 7px, transparent 7px 21px), repeating-linear-gradient(-45deg, rgb(4 60 70 / 0.3) 0 7px, transparent 7px 21px)',
        }}
      />
      <svg width="0" height="0" className="absolute" aria-hidden="true"><symbol id={art} viewBox="0 0 400 720" width="400" height="720"><QuiltArt /></symbol></svg>

      <Layer align="center" style={{ perspective: u(1400) }}>
        {/* The folded quilt sits in the middle, so it moves back as each half opens */}
        <div className="absolute inset-0" style={{ transformStyle: 'preserve-3d', ...go(open, { transform: `scale(1.5) translateY(${u(180)})` }, { transform: 'none' }, 1.1, 0.15, FOLD) }}>
          <div className="absolute inset-0" style={{ transformStyle: 'preserve-3d', ...go(open, { transform: `translateX(${u(100)})` }, { transform: 'none' }, 1.1, 1.15, FOLD) }}>
            <Half style={{ top: 0 }}>
              <Quarter art={art} x={0} y={0} flip="rotateY(180deg)" />
              <Quarter art={art} x={200} y={0} flip="rotateY(180deg)" style={right('-1px')} />
            </Half>
            <Half style={{ top: u(360), transformOrigin: '50% 0', ...go(open, { transform: 'rotateX(180deg) translateZ(-3px)' }, { transform: 'none' }, 1.1, 0.15, FOLD) }}>
              <Quarter art={art} x={0} y={360} flip="rotateX(180deg)" />
              <Quarter art={art} x={200} y={360} flip="rotateY(180deg)" style={right('-1px')} />
            </Half>
          </div>
        </div>

        {/* Label pinned to the folded cloth */}
        <div className="absolute inset-0 flex items-center justify-center" style={go(open, { transform: 'none', opacity: 1 }, { transform: `translateY(${u(-60)}) rotate(-8deg)`, opacity: 0 }, 0.35, 0, 'ease-in')}>
          <div className="flex flex-col items-center justify-center rounded-[50%] text-center text-(--c-text)" style={{ width: u(272), height: u(236), gap: u(4), background: CREAM, boxShadow: `0 ${u(5)} 0 rgb(60 10 10 / 0.3), inset 0 0 0 ${u(5)} ${CREAM}, inset 0 0 0 ${u(8)} var(--c-primary)` }}>
            <p className="font-festive font-bold" style={{ fontSize: u(17) }}>{words.label}</p>
            <Names words={words} size={42} className="px-6 text-(--c-primary)" />
            <TapHint words={words} className="bg-(--c-primary) text-white" style={{ marginTop: u(6) }} />
          </div>
        </div>

        <OpenWords open={open} words={words} delay={2.1} size={34} greetingSize={14.5} className="text-(--c-text)" nameClass="px-[0.7em] text-(--c-primary)" style={{ top: u(366), width: u(236), transform: 'translateY(-55%)' }} />
      </Layer>
    </>
  )
}
