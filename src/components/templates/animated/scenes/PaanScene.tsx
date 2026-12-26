import { Alpona } from '@/components/landing/Alpona'
import { Cardamom, Laddu, Marigold, PaanKhili, Rose, RoseLeaf, Rosogolla, YellowMarigold } from '@/components/landing/dala-items'
import { Falling, Greeting, Layer, Names, Petal, Piece, Reveal, TapHint, WhenWhere, at, go, round, u, type SceneProps } from '../stage'

// Half of the betel leaf, drawn on the right of the middle vein (x = 200)
const HALF = 'M200 196C214 158 262 142 300 160C352 184 356 262 324 330C296 388 240 424 200 474Z'

const AROUND = [Rose, Laddu, YellowMarigold, PaanKhili, Rose, Rosogolla, Marigold, Cardamom, Rose, Laddu, YellowMarigold, PaanKhili, Rose, Rosogolla, Marigold, Cardamom]

function LeafHalf({ open, flip }: { open: boolean; flip?: boolean }) {
  return (
    <div className="absolute inset-0" style={{ transform: flip ? 'scaleX(-1)' : undefined, transformStyle: 'preserve-3d' }}>
      <Piece style={{ transformOrigin: '50% 50%', ...go(open, { transform: 'rotateY(-86deg)' }, { transform: 'none' }, 1.1, 0.95) }}>
        <path d={HALF} fill={flip ? '#148A56' : '#0F7B4F'} />
        <path d="M200 420C232 392 282 372 312 326M200 360C236 336 296 312 330 262M200 300C230 282 284 250 322 204M200 244C222 228 262 200 286 166" fill="none" stroke="#7CCB9A" strokeOpacity="0.45" strokeWidth="3.5" strokeLinecap="round" />
        <path d="M200 206C220 172 262 156 296 172C340 194 342 262 312 324C286 378 236 412 200 456" fill="none" stroke="#FFE08A" strokeWidth="3" strokeDasharray="0 10" strokeLinecap="round" />
      </Piece>
    </div>
  )
}

function Ring() {
  return (
    <>
      <ellipse cx="200" cy="0" rx="46" ry="17" fill="none" stroke="#B9770F" strokeWidth="13" />
      <ellipse cx="200" cy="-2" rx="46" ry="17" fill="none" stroke="#FFD05A" strokeWidth="9" />
      <path d="M182 0L200 20L218 0L210-12H190Z" fill="#FFFFFF" />
      <path d="M182 0H218L200 20ZM190-12L194 0L200-12L206 0L210-12" fill="#BFE8F7" stroke="#7CC4DE" strokeWidth="1.5" strokeLinejoin="round" />
    </>
  )
}

export default function PaanScene({ open, words }: SceneProps) {
  return (
    <>
      <div className="absolute inset-0" style={{ background: 'radial-gradient(circle at 50% 46%, color-mix(in oklab, var(--c-bg) 82%, white), var(--c-bg) 62%)' }} />
      <Layer align="center">
        <div className="absolute animate-invite-spin text-white/30" style={{ left: u(-170), top: u(-50), width: u(740), height: u(740) }}>
          <Alpona className="size-full" />
        </div>

        {/* Silver tray with sweets around the leaf */}
        <Piece style={go(open, { transform: 'scale(0.7)' }, { transform: 'none' }, 1.2, 0.7)}>
          <circle cx="200" cy="318" r="196" fill="#000000" opacity="0.16" />
          <circle cx="200" cy="312" r="194" fill="#C9D3DE" />
          <circle cx="200" cy="312" r="182" fill="#EEF3F8" />
          <circle cx="200" cy="312" r="188" fill="none" stroke="#FFFFFF" strokeWidth="6" pathLength="72" strokeDasharray="0 1" strokeLinecap="round" />
          <circle cx="200" cy="312" r="128" fill="none" stroke="#C9D3DE" strokeWidth="3" />
        </Piece>
        {AROUND.map((Item, i) => {
          const angle = (i / AROUND.length) * Math.PI * 2 - Math.PI / 2 + 0.2
          const x = round(200 + Math.cos(angle) * 156)
          const y = round(312 + Math.sin(angle) * 156)
          return (
            <Piece key={i} x={x - 30} y={y - 30} w={60} h={60} style={go(open, { transform: 'scale(0) rotate(-90deg)' }, { transform: 'none' }, 0.5, round(1.3 + i * 0.05), 'cubic-bezier(0.3, 1.6, 0.5, 1)')}>
              {i % 4 === 0 && <g transform={at(x + 14, y + 12, 0.7, 120)}><RoseLeaf /></g>}
              <g transform={at(x, y, 0.82)}><Item /></g>
            </Piece>
          )
        })}

        {/* The leaf opens like a book */}
        <div className="absolute inset-0" style={{ perspective: u(1100), filter: `drop-shadow(0 ${u(6)} 0 rgb(60 0 30 / 0.28))`, ...go(open, { opacity: 0 }, { opacity: 1 }, 0.2, 0.9) }}>
          <LeafHalf open={open} flip />
          <LeafHalf open={open} />
          <Piece style={go(open, { opacity: 0 }, { opacity: 1 }, 0.4, 1.5)}>
            <path d="M200 190V478Q196 500 206 514" fill="none" stroke="#7CCB9A" strokeWidth="5" strokeLinecap="round" />
          </Piece>
        </div>

        {/* Folded paan, held by the ring */}
        <Piece x={90} y={220} w={220} h={240} style={{ filter: `drop-shadow(0 ${u(6)} 0 rgb(60 0 30 / 0.28))`, ...go(open, { transform: 'none', opacity: 1 }, { transform: 'scale(1.25)', opacity: 0 }, 0.35, 0.8, 'ease-in') }}>
          <path d="M200 226C176 280 118 350 100 404C140 444 260 444 300 404C282 350 224 280 200 226Z" fill="#0F7B4F" />
          <path d="M200 226C184 286 160 352 152 428C126 422 110 414 100 404C118 350 176 280 200 226Z" fill="#2C9A63" />
          <path d="M200 226C216 286 240 352 248 428C274 422 290 414 300 404C282 350 224 280 200 226Z" fill="#0A5E3B" />
          <path d="M200 250V424M200 300L172 340M200 300L228 340M200 350L166 392M200 350L234 392" stroke="#7CCB9A" strokeOpacity="0.55" strokeWidth="3" strokeLinecap="round" />
          <path d="M112 402C150 434 250 434 288 402" fill="none" stroke="#FFE08A" strokeWidth="4" strokeDasharray="0 11" strokeLinecap="round" />
        </Piece>
        <div className="absolute inset-0" style={go(open, { transform: `translateY(${u(326)}) scale(1.02)` }, { transform: `translateY(${u(92)}) scale(0.92)` }, 1.1, 0, 'cubic-bezier(0.5, 0, 0.2, 1)')}>
          <Piece y={-40} h={80} style={{ top: `${-40 / 7.2}%` }}><Ring /></Piece>
        </div>

        <Reveal open={open} delay={2} className="absolute flex flex-col items-center justify-center text-center text-[#FFF6DF]" style={{ left: u(88), top: u(176), width: u(224), height: u(220) }}>
          <Names words={words} size={54} />
        </Reveal>
        <Reveal open={open} delay={2.3} className="absolute inset-x-0 text-center text-white" style={{ top: u(520), paddingInline: u(46) }}>
          <Greeting words={words} />
          <p className="font-festive font-bold" style={{ fontSize: u(23), lineHeight: 1.3 }}>{words.label}</p>
          <p className="text-balance font-medium" style={{ fontSize: u(15), lineHeight: 1.5, marginBottom: u(6) }}>{words.line}</p>
          <WhenWhere words={words} />
        </Reveal>

        <div className="absolute inset-x-0 text-center text-white" style={{ top: u(92), ...go(open, { opacity: 1 }, { opacity: 0 }, 0.4) }}>
          <p className="font-festive font-bold" style={{ fontSize: u(20) }}>{words.label}</p>
          <Names words={words} size={46} inline />
        </div>
        <div className="absolute inset-x-0 text-center" style={{ top: u(520), ...go(open, { opacity: 1 }, { opacity: 0 }, 0.4) }}>
          <TapHint words={words} className="bg-white text-(--c-primary)" />
        </div>
      </Layer>
      <Falling open={open} count={10}>{(i) => <Petal colour={['#FFD0E0', '#FFFFFF', '#C8102E'][i % 3]} />}</Falling>
    </>
  )
}
