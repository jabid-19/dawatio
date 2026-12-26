import { AlponaBorder } from '@/components/landing/Alpona'
import { Cloud, Falling, Layer, Names, OpenWords, Piece, TapHint, at, go, round, u, type SceneProps } from '../stage'

// [x, height, lean while closed, lean once open]
const STALKS: [number, number, number, number][] = [
  [6, 430, 16, -4], [394, 450, -16, 4], [34, 372, 8, -9], [368, 384, -8, 9],
  [62, 560, 6, -34], [338, 570, -6, 34], [100, 480, 10, -46], [300, 490, -10, 46],
  [140, 550, -6, -58], [262, 540, 7, 58], [180, 450, 5, -70], [222, 460, -5, 70],
]

// Soft plume: fine threads that curve away from the stem, shorter towards the tip
const THREADS = Array.from({ length: 20 }, (_, i) => {
  const y = 64 - i * 10
  const reach = i < 4 ? 12 + i * 5 : 30 - (i - 4) * 1.6
  return [y, round(reach), 62 - i] as const
})

function Plume() {
  return (
    <g fill="none" strokeLinecap="round">
      {THREADS.map(([y, reach, rise]) => (
        <path key={y} d={`M0 ${y}Q${-reach * 0.9} ${y - rise * 0.35} ${-reach} ${y - rise}M0 ${y}Q${reach * 0.9} ${y - rise * 0.35} ${reach} ${y - rise}`} stroke="#D3E2EE" strokeWidth="7" />
      ))}
      {THREADS.map(([y, reach, rise]) => (
        <path key={y} d={`M0 ${y - 4}Q${-reach * 0.7} ${y - rise * 0.35} ${-reach * 0.8} ${y - rise}M0 ${y - 4}Q${reach * 0.7} ${y - rise * 0.35} ${reach * 0.8} ${y - rise}`} stroke="#FFFFFF" strokeWidth="6" />
      ))}
      <path d="M0 66Q4-30 0-170" stroke="#FFFFFF" strokeWidth="8" />
      <path d="M0 66Q4-20 0-110" stroke="#C6D7E5" strokeWidth="2.5" />
    </g>
  )
}

function Stalk({ x, height, lean, away, open, index }: { x: number; height: number; lean: number; away: number; open: boolean; index: number }) {
  return (
    <div
      className="absolute inset-0"
      style={{ transformOrigin: `${x / 4}% 102%`, ...go(open, { transform: `rotate(${lean}deg)` }, { transform: `translateX(${u(away)}) rotate(${away}deg)` }, 1.7, 0.15 + (11 - index) * 0.05) }}
    >
      <Piece x={x - 40} y={734 - height} w={80} h={height} className="animate-invite-sway" style={{ transformOrigin: '50% 100%', animationDelay: `${index * -0.7}s` }}>
        <g transform={`translate(${x} 734)`}>
          <path d={`M0 0Q6 ${-height / 2} 0 ${-height + 60}`} fill="none" stroke="#5E9A3A" strokeWidth="5" />
          <path d={`M0-10Q-46 ${-height * 0.3} -58 ${-height * 0.5}Q-28 ${-height * 0.3} 0-60ZM0-20Q44 ${-height * 0.26} 60 ${-height * 0.42}Q30 ${-height * 0.26} 0-70Z`} fill="#4C8A34" />
          <g transform={`translate(0 ${-height + 130})`}>
            <Plume />
          </g>
        </g>
      </Piece>
    </div>
  )
}

function Dhak({ flip }: { flip?: boolean }) {
  return (
    <g transform={flip ? 'scale(-1 1)' : undefined}>
      {/* Feathers */}
      {[-62, -40, -18, 4].map((turn, i) => (
        <g key={turn} transform={`translate(-30 -64) rotate(${turn})`}>
          <path d="M0 0C-16-26-14-64 0-84C14-64 16-26 0 0Z" fill={i % 2 ? '#FFFFFF' : '#F0579A'} />
          <path d="M0-4V-76" stroke="#C9D8E6" strokeWidth="2" />
        </g>
      ))}
      <path d="M-56-60C-74-20-74 40-54 78H54C74 40 74-20 56-60Z" fill="#C8102E" />
      <path d="M-56-60L-40 78L-20-60L0 78L20-60L40 78L56-60" fill="none" stroke="#FFF6DF" strokeWidth="5" strokeLinejoin="round" />
      <path d="M-68-4Q0 14 68-4V22Q0 40-68 22Z" fill="#FFC247" />
      <path d="M-58 8l9-8 9 10-9 9ZM-30 14l9-9 9 10-9 9ZM-4 16l9-9 9 9-9 9ZM22 14l9-10 9 9-9 10ZM46 10l8-9 9 8-8 10Z" fill="#C8102E" />
      <ellipse cy="78" rx="54" ry="14" fill="#8E0B20" />
      <ellipse cy="-60" rx="57" ry="17" fill="#8A5A2B" />
      <ellipse cy="-62" rx="51" ry="13" fill="#FFF1D6" />
      <ellipse cy="-62" rx="18" ry="5" fill="#E8CFA6" />
    </g>
  )
}

function Shiuli() {
  return (
    <svg viewBox="-20 -20 40 40" style={{ width: u(20), height: u(20) }}>
      {[0, 60, 120, 180, 240, 300].map((turn) => <path key={turn} transform={`rotate(${turn})`} d="M0-3C-7-9-5-17 1-19C6-15 6-8 0-3Z" fill="#FFFFFF" stroke="#D3E2EE" />)}
      <circle r="4.5" fill="#FF7A1F" />
    </svg>
  )
}

export default function KashphulScene({ open, words }: SceneProps) {
  return (
    <>
      <div className="absolute inset-0" style={{ background: 'linear-gradient(var(--c-bg), color-mix(in oklab, var(--c-bg) 40%, white) 70%)' }} />

      <Layer align="top">
        {[[40, 420, 0.8], [350, 400, 0.9]].map(([x, y, scale], i) => (
          <Piece key={x} className="animate-invite-drift" style={{ animationDelay: `${i * -7}s` }}><g transform={at(x, y, scale)}><Cloud /></g></Piece>
        ))}
        {/* One big autumn cloud carries the words */}
        <Piece style={{ filter: `drop-shadow(0 ${u(6)} 0 rgb(20 60 110 / 0.16))` }}>
          <path d="M84 344C20 352-6 292 34 258C-8 220 14 150 68 150C66 84 140 44 188 78C226 34 316 50 322 118C384 120 412 192 372 238C412 280 384 350 318 344C290 380 230 382 204 356C172 384 110 380 84 344Z" fill="#FFFFFF" />
        </Piece>
      </Layer>

      <Layer>
        <Piece>
          {/* River bend and field */}
          <path d="M-60 520Q120 486 460 516V760H-60Z" fill="#7FC96A" />
          <path d="M-60 560Q150 520 250 556T460 548V590Q300 604 200 580T-60 600Z" fill="#8FD3F2" />
          <path d="M-60 610Q160 570 460 606V760H-60Z" fill="#4FA850" />
          {[20, 60, 344, 384, 104, 304].map((x, i) => (
            <g key={x} transform={at(x, 560 + (i % 3) * 12, 0.5 + (i % 2) * 0.14)}>
              {[-16, 0, 16].map((turn) => (
                <g key={turn} transform={`rotate(${turn})`}><path d="M0 40V-40" stroke="#5E9A3A" strokeWidth="5" /><path d="M0-10C-14-34-12-74 0-94C14-74 14-34 0-10Z" fill="#FFFFFF" /></g>
              ))}
            </g>
          ))}
          {/* Red and white floor */}
          <ellipse cx="200" cy="700" rx="250" ry="62" fill="#C8102E" />
          <ellipse cx="200" cy="700" rx="232" ry="54" fill="none" stroke="#FFFFFF" strokeWidth="6" strokeDasharray="0 14" strokeLinecap="round" />
          <ellipse cx="200" cy="700" rx="214" ry="47" fill="none" stroke="#FFFFFF" strokeWidth="2.5" />
        </Piece>

        {/* Smoke from the dhunuchi */}
        {[[-26, -210, 2.6, 0], [22, -250, 3, 0.5], [0, -170, 2.2, 1]].map(([dx, dy, scale, delay]) => (
          <div
            key={dx}
            className="absolute rounded-full"
            style={{ left: u(172), top: u(552), width: u(56), height: u(56), background: 'radial-gradient(rgb(255 255 255 / 0.8), rgb(255 255 255 / 0) 68%)', opacity: open ? 0.55 : 0, transform: open ? `translate(${u(dx)}, ${u(dy * 0.45)}) scale(${scale})` : 'none', transition: `transform 3s ease-out ${1.4 + delay}s, opacity 1s ${1.4 + delay}s` }}
          />
        ))}
        <Piece>
          <g transform="translate(200 640)">
            <path d="M-34-46H34C34-14 16-6 10 0L16 34H-16L-10 0C-16-6-34-14-34-46Z" fill="#B4512A" />
            <ellipse cy="-46" rx="34" ry="10" fill="#7A3512" />
            <path d="M-22-48Q-14-66-6-52Q0-74 8-52Q16-66 22-48Q0-40-22-48Z" fill="#FF9A1F" />
            <path d="M-10-49Q-4-60 0-50Q5-60 10-49Q0-44-10-49Z" fill="#FFE08A" />
            <path d="M-30-30Q0-20 30-30M-14 24H14" fill="none" stroke="#FFD9A8" strokeWidth="4" />
            <ellipse cy="36" rx="24" ry="7" fill="#8F3E1E" />
          </g>
        </Piece>
        {[94, 306].map((x, i) => (
          <Piece key={x} className={open ? 'animate-invite-tap' : undefined} style={{ transformOrigin: `${x / 4}% 90%`, animationDuration: '0.5s', animationDelay: `${i * 0.25}s` }}>
            <g transform={at(x, 612, 0.86, i ? 12 : -12)}><Dhak flip={i === 1} /></g>
          </Piece>
        ))}
        {/* White sari cloth with a red border */}
        <Piece><path d="M-60 712H460V760H-60Z" fill="#FFFFFF" /><path d="M-60 706H460V716H-60Z" fill="#C8102E" /></Piece>
      </Layer>

      <Layer>{STALKS.map(([x, height, lean, away], i) => <Stalk key={i} index={i} x={x} height={height} lean={lean} away={away} open={open} />)}</Layer>

      <div className="absolute inset-x-0 top-0 text-(--c-primary)"><AlponaBorder className="bg-white" /></div>

      <OpenWords open={open} words={words} delay={1.5} size={54} className="text-(--c-text)" nameClass="text-(--c-primary)" style={{ top: u(118), width: u(290) }} />
      <div className="absolute inset-x-0 text-center text-(--c-text)" style={{ top: u(128), paddingInline: u(58), ...go(open, { opacity: 1 }, { opacity: 0 }, 0.4) }}>
        <p className="font-festive font-bold" style={{ fontSize: u(20) }}>{words.label}</p>
        <Names words={words} size={54} className="text-(--c-primary)" />
        <TapHint words={words} className="bg-(--c-primary) text-white" style={{ marginTop: u(12) }} />
      </div>
      <Falling open={open} count={12}>{() => <Shiuli />}</Falling>
    </>
  )
}
