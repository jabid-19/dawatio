import { Bulbs, Cloud, Layer, Names, OpenWords, Piece, TapHint, at, go, round, u, type SceneProps } from '../stage'

interface House { x: number; w: number; top: number; wall: string; trim: string; roof: 'flat' | 'dome' | 'arch' | 'tank' }

const HOUSES: House[] = [
  { x: -24, w: 92, top: 520, wall: '#D9486E', trim: '#FFD8A8', roof: 'tank' },
  { x: 68, w: 78, top: 552, wall: '#1C9A8E', trim: '#FFF0CF', roof: 'arch' },
  { x: 146, w: 104, top: 506, wall: '#F0913A', trim: '#FFF0CF', roof: 'dome' },
  { x: 250, w: 74, top: 560, wall: '#5B6BD6', trim: '#FFD8A8', roof: 'flat' },
  { x: 324, w: 100, top: 528, wall: '#B4458F', trim: '#FFF0CF', roof: 'arch' },
]
const STARS = [[40, 60], [92, 130], [66, 262], [24, 190], [330, 48], [366, 120], [352, 226], [376, 300], [140, 34], [28, 336], [318, 356], [84, 380], [250, 26], [210, 396]]
// [closed x, closed y, size, how far it drifts, colour]
const CLOUDS: [number, number, number, number, string][] = [
  [104, 130, 1.7, -330, '#5A4AA8'], [306, 150, 1.8, 330, '#7D4FB0'], [60, 330, 1.7, -300, '#8E5BB5'],
  [340, 340, 1.7, 300, '#5A4AA8'], [200, 236, 2.35, 420, '#6B4BB0'],
]

function Building({ house: { x, w, top, wall, trim, roof }, index, open }: { house: House; index: number; open: boolean }) {
  const cols = w > 90 ? 3 : 2
  const gap = w / cols
  return (
    <g>
      {roof === 'dome' && <path d={`M${x + w / 2} ${top - 58}C${x + w / 2 + 4} ${top - 42} ${x + w / 2 + 30} ${top - 34} ${x + w / 2 + 30} ${top}H${x + w / 2 - 30}C${x + w / 2 - 30} ${top - 34} ${x + w / 2 - 4} ${top - 42} ${x + w / 2} ${top - 58}Z`} fill={trim} />}
      {roof === 'arch' && <path d={`M${x + 8} ${top}V${top - 12}Q${x + w / 4} ${top - 12} ${x + w / 4 + 6} ${top - 20}Q${x + w / 2} ${top - 42} ${x + (w * 3) / 4 - 6} ${top - 20}Q${x + (w * 3) / 4} ${top - 12} ${x + w - 8} ${top - 12}V${top}Z`} fill={trim} />}
      {roof === 'tank' && <path d={`M${x + 48} ${top}V${top - 12}H${x + 44}V${top - 34}H${x + 76}V${top - 12}H${x + 72}V${top}Z`} fill="#22306E" />}
      <rect x={x} y={top} width={w} height={760 - top} fill={wall} />
      <rect x={x + w - 12} y={top} width="12" height={760 - top} fill="#000000" opacity="0.16" />
      <path d={`M${x - 4} ${top - 2}H${x + w + 4}V${top + 8}H${x - 4}Z`} fill={trim} />
      {Array.from({ length: cols * 3 }, (_, i) => {
        const cx = round(x + gap * ((i % cols) + 0.5))
        const cy = top + 32 + Math.floor(i / cols) * 56
        const lit = { opacity: open ? 1 : 0, transition: `opacity 0.3s ${round(1.1 + ((i * 7 + index * 5) % 13) * 0.13)}s` }
        return (
          <g key={i}>
            <path d={`M${cx - 10} ${cy + 24}V${cy}Q${cx} ${cy - 14} ${cx + 10} ${cy}V${cy + 24}Z`} fill="#1B2150" stroke={trim} strokeWidth="3" />
            <g style={lit}>
              <path d={`M${cx - 10} ${cy + 24}V${cy}Q${cx} ${cy - 14} ${cx + 10} ${cy}V${cy + 24}Z`} fill="#FFD25E" />
              {(i + index) % 3 === 0 && <path d={`M${cx - 10} ${cy + 24}V${cy}Q${cx - 4} ${cy + 12} ${cx - 10} ${cy + 24}ZM${cx + 10} ${cy + 24}V${cy}Q${cx + 4} ${cy + 12} ${cx + 10} ${cy + 24}Z`} fill="#E0246F" />}
            </g>
            <path d={`M${cx} ${cy - 6}V${cy + 24}`} stroke={trim} strokeWidth="2" />
            <path d={`M${cx - 14} ${cy + 27}H${cx + 14}`} stroke={trim} strokeWidth="4" strokeLinecap="round" />
          </g>
        )
      })}
    </g>
  )
}

function Fanush({ x, y, scale }: { x: number; y: number; scale: number }) {
  return (
    <g transform={at(x, y, scale)}>
      <circle cy="6" r="34" fill="#FFB95A" opacity="0.25" />
      <path d="M-16-18Q0-32 16-18L12 20H-12Z" fill="#FF9A3C" />
      <path d="M-6-24Q0-28 6-24L5 20H-5Z" fill="#FFD25E" />
      <path d="M-12 20H12" stroke="#B4458F" strokeWidth="4" />
      <circle cy="22" r="4" fill="#FFF6DF" />
    </g>
  )
}

export default function ChandRaatScene({ open, words }: SceneProps) {
  return (
    <>
      <div className="absolute inset-0" style={{ background: 'linear-gradient(color-mix(in oklab, var(--c-bg) 75%, black), var(--c-bg) 40%, color-mix(in oklab, var(--c-bg) 35%, #E0588F) 78%, #FF9A6A)' }} />
      <Layer align="top">
        <Piece>
          {STARS.map(([x, y], i) => (
            <path key={i} transform={at(x, y, i % 3 ? 0.7 : 1.1)} d="M0-7L1.8-1.8L7 0L1.8 1.8L0 7L-1.8 1.8L-7 0L-1.8-1.8Z" fill="#FFE9A8" />
          ))}
        </Piece>
        {/* The crescent holds the words */}
        <div className="absolute inset-0" style={go(open, { transform: `translateY(${u(420)}) rotate(-24deg)` }, { transform: 'none' }, 2, 0.35, 'cubic-bezier(0.25, 0.8, 0.3, 1)')}>
          <Piece>
            <circle cx="200" cy="224" r="196" fill="#FFE9A8" opacity="0.08" />
            <path d="M207 48A176 176 0 1 0 373 194A160 160 0 1 1 207 48Z" fill="#FFE08A" />
            <path d="M63 128A167 167 0 0 0 67 324" fill="none" stroke="#FFF3C4" strokeWidth="6" strokeLinecap="round" />
          </Piece>
        </div>
      </Layer>

      <Layer>
        <Piece>
          {/* Far mosque and rooftops */}
          <g fill="color-mix(in oklab, var(--c-bg) 60%, #B4458F)">
            <path d="M-40 560H440V760H-40ZM36 560V470Q42 456 48 470V560ZM360 560V464Q366 450 372 464V560Z" />
            <path d="M100 560C100 512 140 506 146 486C152 506 192 512 192 560ZM250 560C250 524 278 518 284 502C290 518 318 524 318 560Z" />
          </g>
        </Piece>
        {[[330, 452, 0.8], [70, 440, 0.95], [252, 432, 0.6]].map(([x, y, scale], i) => (
          <div key={i} className="absolute inset-0" style={go(open, { transform: `translateY(${u(120)})`, opacity: 0 }, { transform: 'none', opacity: 1 }, 3, 1.6 + i * 0.3)}>
            <Piece className="animate-invite-bob" style={{ animationDuration: '7s', animationDelay: `${i * -2}s` }}><Fanush x={x} y={y} scale={scale} /></Piece>
          </div>
        ))}
        <Piece>
          {HOUSES.map((house, i) => <Building key={i} house={house} index={i} open={open} />)}
          <Bulbs open={open} delay={1.6} x1={20} y1={524} x2={198} y2={500} drop={34} count={11} />
          <Bulbs open={open} delay={2} x1={198} y1={500} x2={384} y2={530} drop={36} count={11} />
          {/* Street */}
          <path d="M-60 700H460V760H-60Z" fill="#22306E" />
          <path d="M-60 700H460" stroke="#FFD25E" strokeWidth="5" strokeDasharray="0 14" strokeLinecap="round" />
        </Piece>
      </Layer>

      <OpenWords open={open} words={words} delay={2} size={46} className="text-[#FFF6DF]" nameClass="text-(--c-secondary)" style={{ top: u(92), width: u(236), left: u(14) }} />

      <Layer align="top">
        {CLOUDS.map(([x, y, scale, drift, colour], i) => (
          <Piece key={i} style={go(open, { transform: 'none' }, { transform: `translateX(${u(drift)})` }, 2, 0.1 + i * 0.07, 'cubic-bezier(0.5, 0, 0.4, 1)')}>
            <g transform={at(x, y, scale)}><g transform="translate(0 4)" opacity="0.25"><Cloud fill="#000000" /></g><Cloud fill={colour} /></g>
          </Piece>
        ))}
        <div className="absolute inset-x-0 text-center text-[#FFF6DF]" style={{ top: u(150), paddingInline: u(56), ...go(open, { opacity: 1 }, { opacity: 0 }, 0.35) }}>
          <p className="font-festive font-bold" style={{ fontSize: u(21) }}>{words.label}</p>
          <Names words={words} size={56} className="text-(--c-secondary)" />
          <TapHint words={words} className="bg-[#FFF6DF] text-[#3D1457]" style={{ marginTop: u(14) }} />
        </div>
      </Layer>
    </>
  )
}
