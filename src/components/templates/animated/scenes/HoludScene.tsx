import { Alpona } from '@/components/landing/Alpona'
import { MangoLeaf, Marigold, Turmeric, TurmericPaste, YellowMarigold } from '@/components/landing/dala-items'
import { Falling, Garland, Layer, Names, OpenWords, PETAL_COLOURS, Petal, Piece, TapHint, at, go, u, type SceneProps } from '../stage'

const STRANDS = [15, 16, 14, 16, 15, 17, 15, 16, 14, 16, 15]
const MIDDLE = 5

function Strand({ index, length, open }: { index: number; length: number; open: boolean }) {
  const side = index < MIDDLE ? -1 : index > MIDDLE ? 1 : index % 2 ? 1 : -1
  const fromEdge = side < 0 ? index : STRANDS.length - 1 - index
  const x = index * 40 - 20
  const gathered = side < 0 ? -26 + fromEdge * 11 : 386 - fromEdge * 11
  return (
    <Piece
      x={x} y={-30} w={40} h={760}
      style={{
        transformOrigin: '50% 0',
        ...go(open, { transform: 'none' }, { transform: `translateX(${u(gathered - x)}) rotate(${side * (4 - fromEdge)}deg)` }, 1.6, 0.35 + fromEdge * -0.05 + 0.2),
      }}
    >
      <path d={`M${x + 20}-30V${length * 42}`} stroke="#0F7B4F" strokeWidth="3" />
      {Array.from({ length }, (_, i) => (
        <g key={i} transform={at(x + 20, i * 42 - 8, 0.76, i * 20)}>{(i + index) % 2 ? <Marigold /> : <YellowMarigold />}</g>
      ))}
      <g transform={at(x + 20, length * 42)}>
        <path d="M-12 14C-12-6 12-6 12 14L16 20H-16Z" fill="#F1C04E" stroke="#B9770F" strokeWidth="2" />
        <circle cy="24" r="4.5" fill="#B9770F" />
      </g>
    </Piece>
  )
}

function Banana({ x, flip }: { x: number; flip?: boolean }) {
  return (
    <Piece x={x - 60} y={380} w={120} h={260} className="animate-invite-sway" style={{ transformOrigin: '50% 100%', animationDelay: flip ? '-2s' : undefined }}>
      <g transform={`translate(${x} 640) scale(${flip ? -1 : 1} 1)`}>
        <path d="M-10 0L-6-110H8L12 0Z" fill="#8DBB4B" />
        {[-68, -34, 52, 24, -4].map((turn, i) => (
          <g key={turn} transform={`translate(0 -100) rotate(${turn})`}>
            <path d="M0 0C-24-46-22-108 2-150C24-108 22-46 0 0Z" fill={i % 2 ? '#1E9A5F' : '#0F7B4F'} />
            <path d="M0 0L2-142M0-40L-14-56M0-40L14-56M1-72L-15-90M1-72L15-90M1-104L-10-118M1-104L11-118" stroke="#A9DDB9" strokeWidth="2.5" fill="none" strokeLinecap="round" />
          </g>
        ))}
      </g>
    </Piece>
  )
}

function Kolshi() {
  return (
    <>
      <path d="M-34-22C-50 12-32 42 0 42C32 42 50 12 34-22C26-34 15-34 15-46H-15C-15-34-26-34-34-22Z" fill="#C8102E" />
      <path d="M-20-46H20L16-56H-16Z" fill="#F1C04E" />
      <path d="M-41-4Q-31 8-21-4T0-4T21-4T41-4" fill="none" stroke="#FFFFFF" strokeWidth="4" strokeLinecap="round" />
      <path d="M-40 10H40" stroke="#FFD23F" strokeWidth="5" strokeDasharray="0 10" strokeLinecap="round" />
      <path d="M-32 26Q0 36 32 26" fill="none" stroke="#FFFFFF" strokeWidth="3" />
      {[-34, 0, 34].map((turn) => <g key={turn} transform={`translate(0 -54) rotate(${turn}) translate(0 -20) scale(0.62)`}><MangoLeaf /></g>)}
      <g transform={at(0, -58, 0.42)}><Marigold /></g>
    </>
  )
}

export default function HoludScene({ open, words }: SceneProps) {
  return (
    <>
      <div className="absolute inset-0" style={{ background: 'linear-gradient(var(--c-bg) 30%, color-mix(in oklab, var(--c-bg) 45%, #FF6A00))' }} />

      <Layer>
        <div className="absolute animate-invite-spin text-white/55" style={{ left: u(-115), top: u(170), width: u(630), height: u(630) }}>
          <Alpona className="size-full" />
        </div>
        <Banana x={42} />
        <Banana x={358} flip />

        <Piece>
          {/* Flower ring with pleated cloth */}
          <circle cx="200" cy="496" r="112" fill="var(--c-primary)" />
          <circle cx="200" cy="496" r="84" fill="none" stroke="#000000" strokeOpacity="0.12" strokeWidth="56" pathLength="48" strokeDasharray="1 1" />
          <circle cx="200" cy="496" r="60" fill="none" stroke="#FFFFFF" strokeOpacity="0.8" strokeWidth="5" pathLength="30" strokeDasharray="0 1" strokeLinecap="round" />
          {Array.from({ length: 22 }, (_, i) => (
            <g key={i} transform={`translate(200 496) rotate(${(i * 360) / 22}) translate(0 -116) scale(0.6)`}>{i % 2 ? <Marigold /> : <YellowMarigold />}</g>
          ))}

          {/* Lotus over the seat */}
          <g transform="translate(200 512)">
            {[-78, 78, -52, 52, -26, 26, 0].map((turn, i) => (
              <path key={turn} transform={`rotate(${turn})`} d="M0 4C-20-18-17-44 0-60C17-44 20-18 0 4Z" fill={i > 4 ? '#FFFFFF' : i > 1 ? '#FFE3EF' : '#FFC1DB'} stroke="var(--c-primary)" strokeWidth="2" />
            ))}
            <circle cy="-4" r="8" fill="#FFC933" />
          </g>

          {/* Floor */}
          <path d="M-60 622Q200 600 460 622V760H-60Z" fill="var(--c-secondary)" />
          <path d="M-60 634Q200 612 460 634" fill="none" stroke="#FFFFFF" strokeWidth="6" strokeDasharray="0 13" strokeLinecap="round" />
          <path d="M-60 700Q200 678 460 700V760H-60Z" fill="#000000" opacity="0.14" />

          {/* Low seat with bolsters */}
          <rect x="82" y="578" width="236" height="62" rx="8" fill="#7A0F41" />
          <rect x="74" y="566" width="252" height="22" rx="11" fill="#FFF3C9" />
          <path d="M92 612l12-14 12 14-12 14ZM134 612l12-14 12 14-12 14ZM176 612l12-14 12 14-12 14ZM218 612l12-14 12 14-12 14ZM260 612l12-14 12 14-12 14Z" fill="#FFC933" />
          {[[112, '#FF6A1A'], [288, '#0B8C8C']].map(([x, colour]) => (
            <g key={x} transform={`translate(${x} 552)`}>
              <rect x="-34" y="-18" width="68" height="36" rx="17" fill={String(colour)} />
              <path d="M-16-18V18M0-18V18M16-18V18" stroke="#FFF3C9" strokeWidth="5" />
              <circle cx="-34" r="6" fill="#FFC933" /><circle cx="34" r="6" fill="#FFC933" />
            </g>
          ))}

          <g transform={at(72, 660, 0.86)}><Kolshi /></g>
          <g transform={at(328, 660, 0.86)}><Kolshi /></g>
          {/* Brass plate of turmeric */}
          <ellipse cx="200" cy="672" rx="76" ry="24" fill="#B9770F" />
          <ellipse cx="200" cy="667" rx="76" ry="24" fill="#F1C04E" />
          <ellipse cx="200" cy="666" rx="62" ry="17" fill="#FFE08A" />
          <g transform={at(200, 654, 0.78)}><TurmericPaste /></g>
          <g transform={at(154, 662, 0.6)}><Turmeric /></g>
          <g transform={at(246, 662, 0.6, 180)}><Turmeric /></g>
        </Piece>
      </Layer>

      <OpenWords open={open} words={words} delay={1.5} size={66} className="text-(--c-text)" nameClass="text-(--c-primary)" style={{ top: '11%', width: u(250) }} />
      <Falling open={open}>{(i) => <Petal colour={PETAL_COLOURS[i % 5]} />}</Falling>

      {/* The curtain */}
      <Layer align="top">
        {STRANDS.map((length, i) => <Strand key={i} index={i} length={length} open={open} />)}
        <Piece h={80}><Garland x1={-20} y1={6} x2={200} y2={6} drop={34} count={13} size={0.5} /><Garland x1={200} y1={6} x2={420} y2={6} drop={34} count={13} size={0.5} /></Piece>
      </Layer>

      <Layer align="center">
        <div className="absolute inset-0" style={go(open, { transform: 'none', opacity: 1 }, { transform: `translateY(${u(640)}) rotate(16deg)`, opacity: 0 }, 1, 0, 'cubic-bezier(0.5, -0.25, 0.8, 0.6)')}>
          <Piece style={{ filter: `drop-shadow(0 ${u(5)} 0 rgb(90 16 56 / 0.35))` }}>
            <circle cx="200" cy="360" r="126" fill="#FFF8E1" stroke="#FFF8E1" strokeWidth="24" pathLength="26" strokeDasharray="0 1" strokeLinecap="round" />
            <circle cx="200" cy="360" r="118" fill="none" stroke="var(--c-primary)" strokeWidth="3" />
            <circle cx="200" cy="360" r="109" fill="none" stroke="var(--c-secondary)" strokeWidth="5" pathLength="60" strokeDasharray="0 1" strokeLinecap="round" />
          </Piece>
          <div className="absolute inset-0 flex flex-col items-center justify-center text-center text-(--c-text)" style={{ paddingInline: u(105), gap: u(4) }}>
            <p className="font-festive font-bold" style={{ fontSize: u(18) }}>{words.label}</p>
            <Names words={words} size={46} className="text-(--c-primary)" />
            <TapHint words={words} className="bg-(--c-secondary) text-white" style={{ marginTop: u(8) }} />
          </div>
        </div>
      </Layer>
    </>
  )
}
