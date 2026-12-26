import { Bulbs, Garland, Layer, Names, OpenWords, Piece, TapHint, go, u, type SceneProps } from '../stage'

const STRIPES = ['#E0246F', '#FFB52E', '#0E9AA7', '#FFF4DF', '#E8452C', '#7B3FC4']

// Puffs of steam: where each starts and ends, and how big it grows
const STEAM = [
  [130, 430, -70, -190, 3.4], [200, 420, 0, -230, 4.2], [270, 430, 74, -180, 3.4],
  [160, 440, -40, -90, 3], [240, 440, 44, -100, 3], [200, 400, -10, -330, 3.6],
]

function Canopy() {
  return (
    <>
      {Array.from({ length: 12 }, (_, i) => {
        const x1 = -60 + i * 43.4
        const x2 = x1 + 43.4
        const edge = (x: number) => 118 + ((x - 200) / 260) ** 2 * 34
        return (
          <g key={i} fill={STRIPES[i % 6]}>
            <path d={`M200-140L${x1} ${edge(x1)}L${x2} ${edge(x2)}Z`} />
            <path d={`M${x1} ${edge(x1) - 1}Q${(x1 + x2) / 2} ${edge(x1) + 40} ${x2} ${edge(x2) - 1}Z`} />
            <circle cx={(x1 + x2) / 2} cy={edge((x1 + x2) / 2) + 26} r="4.5" fill="#FFD23F" />
          </g>
        )
      })}
      <path d="M-60 152Q200 84 460 152" fill="none" stroke="#FFF4DF" strokeWidth="5" />
    </>
  )
}

function Plate({ x, y }: { x: number; y: number }) {
  return (
    <g transform={`translate(${x} ${y})`}>
      <ellipse cy="5" rx="50" ry="17" fill="#000000" opacity="0.18" />
      <ellipse rx="50" ry="17" fill="#FFFFFF" />
      <ellipse rx="40" ry="12" fill="#D9ECF2" />
      <path d="M-34 1C-30-24-12-32 2-30C18-30 32-18 34 1Q0 14-34 1Z" fill="#FFB52E" />
      <path d="M-20-10l7-4M-6-20l8-2M8-10l8-3M-10-2l7-3M16-18l6 3M0-8l6 2" stroke="#FFF4DF" strokeWidth="3.5" strokeLinecap="round" />
      <path d="M-16-22C-16-34 4-38 10-26C12-18-2-14-16-22Z" fill="#8A3A14" />
      <circle cx="18" cy="-8" r="6.5" fill="#FFF4DF" /><circle cx="18" cy="-8" r="3" fill="#FF9A1F" />
    </g>
  )
}

function Borhani({ x, y }: { x: number; y: number }) {
  return (
    <g transform={`translate(${x} ${y})`}>
      <path d="M-13-46H13L10 4Q0 9-10 4Z" fill="#FFFFFF" opacity="0.5" />
      <path d="M-12-36H12L10 4Q0 9-10 4Z" fill="#BFE08F" />
      <path d="M2-36L10-58" stroke="#E0246F" strokeWidth="3.5" strokeLinecap="round" />
      <path d="M-8-38C-8-48 2-48 0-38Z" fill="#1E9A5F" />
    </g>
  )
}

export default function BoubhatScene({ open, words }: SceneProps) {
  return (
    <>
      <div className="absolute inset-0" style={{ background: 'linear-gradient(color-mix(in oklab, var(--c-bg) 70%, black), var(--c-bg) 45%, var(--c-primary))' }} />
      <Layer>
        <Piece>
          {/* Tent wall and poles */}
          {Array.from({ length: 13 }, (_, i) => <path key={i} d={`M${-40 + i * 40} 120V620`} stroke="#FFFFFF" strokeOpacity="0.06" strokeWidth="18" />)}
          {[20, 380].map((x) => (
            <g key={x}>
              <rect x={x - 8} y="80" width="16" height="560" fill="#FFB52E" />
              <path d={`M${x - 8} 110l16 18v18l-16-18ZM${x - 8} 182l16 18v18l-16-18ZM${x - 8} 254l16 18v18l-16-18ZM${x - 8} 326l16 18v18l-16-18ZM${x - 8} 398l16 18v18l-16-18ZM${x - 8} 470l16 18v18l-16-18ZM${x - 8} 542l16 18v18l-16-18Z`} fill="#E0246F" />
            </g>
          ))}
          <Garland x1={20} y1={452} x2={-80} y2={420} drop={20} count={7} size={0.4} />
          <Garland x1={380} y1={452} x2={480} y2={420} drop={20} count={7} size={0.4} />
        </Piece>

        {/* Steam behind the pot */}
        {STEAM.map(([x, y, dx, dy, scale], i) => (
          <div
            key={i}
            className="absolute rounded-full"
            style={{
              left: u(x - 40), top: u(y - 40), width: u(80), height: u(80),
              background: 'radial-gradient(rgb(255 255 255 / 0.85), rgb(255 255 255 / 0) 68%)',
              opacity: open ? 0 : 0.35,
              transform: open ? `translate(${u(dx)}, ${u(dy)}) scale(${scale})` : 'none',
              transition: `transform 2.6s ease-out ${0.5 + i * 0.08}s, opacity 1.6s ease-in ${1.6 + i * 0.08}s`,
            }}
          />
        ))}

        <Piece>
          {/* Table */}
          <path d="M-60 606H460V760H-60Z" fill="#C21858" />
          <path d="M-60 606H460V622H-60Z" fill="#FFD23F" />
          <path d={`M-60 622${'q14 22 28 0'.repeat(19)}Z`} fill="#FFF4DF" />
          <path d="M-50 676l16-18 16 18-16 18ZM350 700l16-18 16 18-16 18ZM30 712l16-18 16 18-16 18ZM418 676l16-18 16 18-16 18Z" fill="#8E1257" />
          <ellipse cx="200" cy="676" rx="150" ry="20" fill="#000000" opacity="0.2" />

          {/* The deg */}
          <path d="M70 520C44 566 58 650 118 676H282C342 650 356 566 330 520Z" fill="#C46A2B" />
          <path d="M100 520C72 566 84 640 134 668H164C112 640 104 560 124 520Z" fill="#E89A55" />
          <path d="M296 520C326 566 316 640 268 676H282C342 650 356 566 330 520Z" fill="#8F4316" />
          <path d="M57 580Q200 620 343 580L341 606Q200 646 59 606Z" fill="#E0246F" />
          <path d="M57 580Q200 620 343 580M59 606Q200 646 341 606" fill="none" stroke="#FFD23F" strokeWidth="4" />
          <path d="M82 604l14-9 14 15-14 9ZM122 612l14-9 14 14-14 10ZM162 616l14-9 14 13-14 10ZM210 620l14-11 14 9-14 11ZM250 617l14-12 14 9-14 12ZM290 608l14-13 14 9-14 13Z" fill="#FFF4DF" />
          <ellipse cx="200" cy="518" rx="146" ry="24" fill="#8F4316" />
          <ellipse cx="200" cy="514" rx="146" ry="22" fill="#F0B070" />
          <ellipse cx="200" cy="514" rx="122" ry="15" fill="#FFB52E" />
          <path d="M116 514l10-3M146 506l10 4M176 518l12-3M212 506l10 4M244 516l12-4M272 508l10 4M196 511l8 5" stroke="#FFF4DF" strokeWidth="4" strokeLinecap="round" />
          <circle cx="160" cy="511" r="5" fill="#8A3A14" /><circle cx="232" cy="511" r="6" fill="#8A3A14" /><circle cx="262" cy="514" r="5" fill="#FFF4DF" />
          {[[52, 1], [348, -1]].map(([x, side]) => (
            <path key={x} d={`M${x + side * 6} 540q${side * -30}-6 ${side * -24} 22q${side * 8} 14 ${side * 26} 6`} fill="none" stroke="#8F4316" strokeWidth="10" strokeLinecap="round" />
          ))}
        </Piece>

        {/* Lid, sealed with dough until it lifts */}
        <Piece style={{ transformOrigin: '90% 72%', ...go(open, { transform: 'none' }, { transform: `translate(${u(230)}, ${u(-30)}) rotate(74deg)` }, 1.1, 0.25, 'cubic-bezier(0.4, 1.4, 0.5, 1)') }}>
          <path d="M54 514C54 456 122 430 200 430C278 430 346 456 346 514Q200 548 54 514Z" fill="#D8813C" />
          <path d="M96 492C104 460 146 444 186 440C136 454 116 474 112 500Z" fill="#F6C08A" />
          <path d="M54 514Q200 548 346 514" fill="none" stroke="#F3E2BF" strokeWidth="11" strokeLinecap="round" />
          <rect x="188" y="412" width="24" height="20" rx="4" fill="#8F4316" />
          <circle cx="200" cy="406" r="13" fill="#F0B070" />
        </Piece>

        <Piece>
          <Plate x={64} y={676} /><Plate x={336} y={676} />
          <Borhani x={134} y={704} /><Borhani x={272} y={704} />
        </Piece>
      </Layer>

      {/* The lights are low until the lid lifts */}
      <div className="absolute inset-0 bg-black" style={{ opacity: open ? 0 : 0.32, transition: 'opacity 1.4s 0.3s' }} />

      <Layer align="top">
        <Piece><Canopy /></Piece>
        <Piece>
          <Bulbs open={open} delay={0.5} x1={20} y1={150} x2={200} y2={132} drop={26} count={9} />
          <Bulbs open={open} delay={0.9} x1={200} y1={132} x2={380} y2={150} drop={26} count={9} />
        </Piece>
      </Layer>

      <Layer>
        <OpenWords open={open} words={words} delay={1.7} size={52} className="text-[#FFF4DF]" nameClass="text-(--c-secondary)" style={{ top: `max(${u(196)}, calc(${u(882)} - 100cqh))`, width: u(300) }} />
        <div className="absolute inset-x-0 text-center text-[#FFF4DF]" style={{ top: u(206), ...go(open, { opacity: 1 }, { opacity: 0 }, 0.4) }}>
          <p className="font-festive font-bold" style={{ fontSize: u(19) }}>{words.label}</p>
          <Names words={words} size={54} className="text-(--c-secondary)" />
        </div>
        <div className="absolute inset-x-0 text-center" style={{ top: u(548), ...go(open, { opacity: 1 }, { opacity: 0 }, 0.3) }}>
          <TapHint words={words} className="bg-[#FFF4DF] text-[#8E1257]" />
        </div>
      </Layer>
    </>
  )
}
