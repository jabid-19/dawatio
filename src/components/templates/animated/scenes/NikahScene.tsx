import { Rose, RoseLeaf } from '@/components/landing/dala-items'
import { Falling, Layer, Names, OpenWords, Petal, Piece, TapHint, at, go, round, u, type SceneProps } from '../stage'

const GLASS = ['#E0246F', '#FF9A1F', '#FFD23F', '#1FA97A', '#1687C9', '#7B3FC4', '#E0246F', '#FF9A1F', '#FFD23F', '#1FA97A', '#1687C9', '#7B3FC4']
const STAR = 'M0-40L11-27L28-28L27-11L40 0L27 11L28 28L11 27L0 40L-11 27L-28 28L-27 11L-40 0L-27-11L-28-28L-11-27Z'
const TILE_HEARTS = ['#E0246F', '#1687C9', '#FF9A1F']

// One lattice tile. It turns on its side and vanishes, starting from the middle of the screen.
function Tile({ col, row, open }: { col: number; row: number; open: boolean }) {
  const x = col * 80 - 40
  const y = row * 80 - 40
  const distance = Math.hypot(col - 2.5, row - 4.5)
  const heart = TILE_HEARTS[(col + row * 2) % 3]
  return (
    <Piece
      x={x} y={y} w={80} h={80}
      style={go(open, { transform: 'none', opacity: 1 }, { transform: 'rotateY(100deg) scale(0.6)', opacity: 0 }, 0.6, round(0.3 + distance * 0.17), 'ease-in')}
    >
      <rect x={x} y={y} width="80.6" height="80.6" fill={(col + row) % 2 ? 'var(--c-bg)' : 'color-mix(in oklab, var(--c-bg) 82%, white)'} />
      <g transform={at(x + 40, y + 40)}>
        <path d="M-40-40L-12-40L-40-12ZM40-40L12-40L40-12ZM-40 40L-12 40L-40 12ZM40 40L12 40L40 12Z" fill={heart} />
        <path d={STAR} fill="var(--c-secondary)" />
        <path d={STAR} transform="scale(0.78)" fill="#FFF6DF" />
        <path d={STAR} transform="scale(0.52) rotate(22.5)" fill={heart} />
        <circle r="6" fill="#FFF6DF" />
      </g>
    </Piece>
  )
}

function Lantern({ x, length, glass, delay }: { x: number; length: number; glass: string; delay: string }) {
  return (
    <Piece x={x - 30} y={-40} w={60} h={length + 130} className="animate-invite-sway" style={{ transformOrigin: '50% 0', animationDelay: delay }}>
      <path d={`M${x}-40V${length}`} stroke="var(--c-secondary)" strokeWidth="2.5" />
      <g transform={`translate(${x} ${length})`}>
        <circle cy="38" r="46" fill="#FFE9A8" opacity="0.28" />
        <path d="M0-6C8 2 18 6 20 16H-20C-18 6-8 2 0-6Z" fill="var(--c-secondary)" />
        <path d="M-20 16H20L25 40L14 64H-14L-25 40Z" fill={glass} />
        <path d="M-7 16L-9 40L-5 64H5L9 40L7 16Z" fill="#FFF3C4" />
        <path d="M-20 16H20M-25 40H25M-14 64H14M-20 16L-25 40L-14 64M20 16L25 40L14 64" stroke="var(--c-secondary)" strokeWidth="3" fill="none" />
        <path d="M-14 64H14L0 76Z" fill="var(--c-secondary)" />
        <circle cy="82" r="4" fill="var(--c-secondary)" />
      </g>
    </Piece>
  )
}

const ARCH = 'M44 740V300C44 262 30 250 52 214C64 194 86 196 98 168C110 140 140 146 154 118C166 96 186 94 200 66C214 94 234 96 246 118C260 146 290 140 302 168C314 196 336 194 348 214C370 250 356 262 356 300V740Z'

function RosePot({ x }: { x: number }) {
  return (
    <g transform={`translate(${x} 664)`}>
      {[[-26, -52, -30], [26, -52, 30], [0, -74, 0], [-14, -36, -60], [16, -34, 60]].map(([lx, ly, turn]) => <g key={turn} transform={at(lx, ly, 0.6, turn)}><RoseLeaf /></g>)}
      {[[-18, -46, 0.62], [18, -48, 0.62], [0, -66, 0.7], [0, -34, 0.6]].map(([rx, ry, s]) => <g key={`${rx}${ry}`} transform={at(rx, ry, s)}><Rose /></g>)}
      <path d="M-26-22H26L19 32H-19Z" fill="#1687C9" />
      <path d="M-30-28H30V-16H-30Z" fill="#FFF6DF" />
      <path d="M-22 6l7-10 7 10-7 10ZM-7 6l7-10 7 10-7 10ZM8 6l7-10 7 10-7 10Z" fill="#FFD23F" />
    </g>
  )
}

export default function NikahScene({ open, words }: SceneProps) {
  return (
    <>
      <div className="absolute inset-0 bg-(--c-bg)" />
      <Layer>
        {/* Wall */}
        <Piece>
          {Array.from({ length: 60 }, (_, i) => (
            <path key={i} d={STAR} transform={at((i % 6) * 80, Math.floor(i / 6) * 80 - 40, 0.42)} fill="#FFFFFF" opacity="0.1" />
          ))}
          <path d={ARCH} fill="var(--c-secondary)" stroke="var(--c-secondary)" strokeWidth="26" strokeLinejoin="round" />
          <path d={ARCH} fill="none" stroke="#FFF6DF" strokeWidth="10" strokeDasharray="0 17" strokeLinecap="round" />
        </Piece>

        {/* Through the arch */}
        <div className="absolute inset-0">
          <Piece>
            <path d={ARCH} fill="#FFF3DC" />
            <path d="M44 740V430Q200 380 356 430V740Z" fill="#FFD9C2" />
            <path d="M44 740V500Q200 450 356 500V740Z" fill="#FFB9A8" />

            {/* Coloured glass fan */}
            {GLASS.map((colour, i) => {
              const a = Math.PI + (Math.PI * i) / 12
              const b = Math.PI + (Math.PI * (i + 1)) / 12
              const p = (angle: number, r: number) => `${round(200 + r * Math.cos(angle))} ${round(222 + r * Math.sin(angle) * 0.92)}`
              return <path key={i} d={`M${p(a, 34)}L${p(a, 104)}Q${p((a + b) / 2, 122)} ${p(b, 104)}L${p(b, 34)}Z`} fill={colour} stroke="var(--c-secondary)" strokeWidth="3.5" strokeLinejoin="round" />
            })}
            <path d="M166 222A34 31 0 0 1 234 222Z" fill="#FFD23F" stroke="var(--c-secondary)" strokeWidth="3.5" />
            <path d="M44 226H356" stroke="var(--c-secondary)" strokeWidth="7" />
          </Piece>

          <Piece style={go(open, { transform: `translateY(${u(110)})` }, { transform: `translateY(${u(48)})` }, 1.8, 0.9)}>
            {/* Far mosque */}
            <g fill="#E08D80">
              <path d="M70 740V520H82V470Q88 456 94 470V520H106V740ZM330 740V520H318V470Q312 456 306 470V520H294V740Z" />
              <path d="M88 458V444M312 458V444" stroke="#E08D80" strokeWidth="3" />
            </g>
            <g fill="var(--c-bg)">
              <path d="M200 474C206 498 268 512 268 562V740H132V562C132 512 194 498 200 474Z" />
              <path d="M112 536C115 550 144 556 144 584V740H80V584C80 556 109 550 112 536ZM288 536C291 550 320 556 320 584V740H256V584C256 556 285 550 288 536Z" />
              <path d="M44 610H356V740H44Z" />
            </g>
            <path d="M200 478V458" stroke="var(--c-secondary)" strokeWidth="3" />
            <path d="M206 446A9 9 0 1 0 206 460A11 11 0 0 1 206 446Z" fill="var(--c-secondary)" />
            <path d="M138 566H262M84 588H140M260 588H316" stroke="var(--c-secondary)" strokeWidth="4" />
            {[72, 112, 152, 200, 248, 288, 328].map((x) => (
              <path key={x} d={`M${x - 13} 690V642Q${x} 618 ${x + 13} 642V690Z`} fill="#FFD27A" />
            ))}
          </Piece>
        </div>

        {/* Floor, with the glass colours lying on it */}
        <Piece>
          <path d="M-60 680H460V760H-60Z" fill="#FFF3DC" />
          <path d="M-60 680H460" stroke="var(--c-secondary)" strokeWidth="6" />
          {GLASS.slice(0, 9).map((colour, i) => (
            <path key={i} d={`M${66 + i * 30} 690H${92 + i * 30}L${86 + i * 34} 730H${56 + i * 34}Z`} fill={colour} style={{ opacity: open ? 0.55 : 0, transition: `opacity 0.8s ${1.6 + i * 0.08}s` }} />
          ))}
          <RosePot x={34} /><RosePot x={366} />
        </Piece>
      </Layer>

      <Layer align="top">
        <Lantern x={62} length={64} glass="#E0246F" delay="0s" />
        <Lantern x={338} length={64} glass="#1687C9" delay="-3s" />
      </Layer>

      <Layer>
        <OpenWords open={open} words={words} delay={1.6} size={46} className="text-(--c-text)" nameClass="text-(--c-primary)" style={{ top: u(238), width: u(280) }} />
      </Layer>
      <Falling open={open} count={8}>{(i) => <Petal colour={['#F0579A', '#FFFFFF', '#C8102E'][i % 3]} />}</Falling>

      {/* The lattice */}
      <Layer align="center" style={{ perspective: u(900) }}>
        {Array.from({ length: 60 }, (_, i) => <Tile key={i} col={i % 6} row={Math.floor(i / 6)} open={open} />)}
        <div className="absolute inset-0" style={go(open, { transform: 'none', opacity: 1 }, { transform: 'rotate(60deg) scale(0.2)', opacity: 0 }, 0.7, 0, 'ease-in')}>
          <Piece style={{ filter: `drop-shadow(0 ${u(5)} 0 rgb(0 0 0 / 0.3))` }}>
            <g transform="translate(200 360)">
              <path d={STAR} transform="scale(4.1)" fill="var(--c-secondary)" />
              <path d={STAR} transform="scale(3.8)" fill="#FFF6DF" />
              <circle r="112" fill="#FFF6DF" stroke="var(--c-secondary)" strokeWidth="3" />
              <circle r="104" fill="none" stroke="#E0246F" strokeWidth="5" pathLength="56" strokeDasharray="0 1" strokeLinecap="round" />
            </g>
          </Piece>
          <div className="absolute inset-0 flex flex-col items-center justify-center text-center text-(--c-text)" style={{ gap: u(3) }}>
            <p className="font-festive font-bold" style={{ fontSize: u(16) }}>{words.label}</p>
            <Names words={words} size={34} className="mx-auto max-w-[44cqw] text-(--c-primary)" />
            <TapHint words={words} className="bg-(--c-primary) text-white" style={{ marginTop: u(4), fontSize: u(14) }} />
          </div>
        </div>
      </Layer>
    </>
  )
}
