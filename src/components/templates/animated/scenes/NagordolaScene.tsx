import { Cloud, Falling, Layer, Names, OpenWords, Piece, TapHint, at, go, round, u, type SceneProps } from '../stage'

const CABINS = ['#E0246F', '#FFB52E', '#1FA97A', '#7B3FC4', '#FF6A3D', '#1F6FE0', '#E0246F', '#FFB52E']
const FLAGS = ['#E0246F', '#FFD23F', '#1FA97A', '#FF6A3D', '#7B3FC4']
const HUB = 'translate(200 506)'

function Wheel() {
  return (
    <>
      <Piece>
        <path d="M200 506L128 668M200 506L272 668" stroke="#7B3FC4" strokeWidth="12" strokeLinecap="round" />
        <path d="M150 620H250" stroke="#7B3FC4" strokeWidth="8" />
      </Piece>
      <Piece className="animate-invite-spin" style={{ transformOrigin: `50% ${506 / 7.2}%`, animationDuration: '26s' }}>
        <g transform={HUB}>
          <circle r="118" fill="none" stroke="#FFFFFF" strokeWidth="9" />
          <circle r="118" fill="none" stroke="#E0246F" strokeWidth="9" strokeDasharray="23.2 23.2" />
          <circle r="78" fill="none" stroke="#FFFFFF" strokeWidth="5" />
          {CABINS.map((colour, i) => {
            const turn = i * 45
            const x = round(118 * Math.sin((turn * Math.PI) / 180))
            const y = round(-118 * Math.cos((turn * Math.PI) / 180))
            return (
              <g key={i}>
                <path d={`M0 0L${x} ${y}`} stroke="#FFFFFF" strokeWidth="5" />
                <circle cx={round(x * 0.66)} cy={round(y * 0.66)} r="5" fill={colour} />
                <g transform={`translate(${x} ${y})`}>
                  {/* Turns the other way, so the seats stay upright */}
                  <g className="animate-invite-spin" style={{ animationDuration: '26s', animationDirection: 'reverse' }}>
                    <path d="M-20 14Q0-18 20 14Z" fill={colour} />
                    <path d="M-17 14V30M17 14V30" stroke="#5A2413" strokeWidth="3" />
                    <path d="M-20 28H20L15 46H-15Z" fill={colour} />
                    <path d="M-18 34H18" stroke="#FFF4DF" strokeWidth="4" />
                    <circle cx="-6" cy="20" r="6" fill="#8A4B2A" /><circle cx="7" cy="21" r="6" fill="#B06A3E" />
                    <path d="M-12 18Q-6 8 0 18ZM1 19Q7 9 13 19Z" fill="#2A1210" />
                  </g>
                </g>
              </g>
            )
          })}
          <circle r="20" fill="#FFD23F" />
          <path d="M0-14L4-5L14-4L6 3L9 13L0 7L-9 13L-6 3L-14-4L-4-5Z" fill="#E0246F" />
        </g>
      </Piece>
    </>
  )
}

function Balloon({ x, y, colour, turn = 0 }: { x: number; y: number; colour: string; turn?: number }) {
  return (
    <g transform={at(x, y, 1, turn)}>
      <path d="M0 34Q8 60-2 92" fill="none" stroke="#FFFFFF" strokeWidth="2" />
      <path d="M0 34C-34 14-32-36 0-36C32-36 34 14 0 34L6 41H-6Z" fill={colour} />
      <path d="M-15-16Q-12-27-3-28" fill="none" stroke="#FFFFFF" strokeOpacity="0.7" strokeWidth="5" strokeLinecap="round" />
    </g>
  )
}

// White letters with a thick outline, like a birthday sticker
const STICKER = 'text-white [text-shadow:0.06em_0_var(--c-primary),-0.06em_0_var(--c-primary),0_0.06em_var(--c-primary),0_-0.06em_var(--c-primary),0.045em_0.045em_var(--c-primary),-0.045em_0.045em_var(--c-primary),0.045em_-0.045em_var(--c-primary),-0.045em_-0.045em_var(--c-primary)]'

export default function NagordolaScene({ open, words }: SceneProps) {
  const spring = 'cubic-bezier(0.3, 1.45, 0.45, 1)'
  return (
    <>
      <div className="absolute inset-0" style={{ background: 'linear-gradient(var(--c-bg), color-mix(in oklab, var(--c-bg) 45%, #FFF7D6))' }} />
      <Layer>
        {[[66, 330, 0.9], [340, 300, 0.75], [330, 430, 0.6], [40, 452, 0.62]].map(([x, y, scale], i) => (
          <Piece key={y} className="animate-invite-drift" style={{ animationDelay: `${i * -4}s` }}><g transform={at(x, y, scale)}><Cloud /></g></Piece>
        ))}
        <Piece>
          <path d="M-60 640Q60 560 200 616T460 590V760H-60Z" fill="#7CCB5A" />
          <path d="M-60 676Q100 620 240 660T460 640V760H-60Z" fill="#3FA652" />
          {/* Fair stalls */}
          {[[44, '#E0246F', '#FFF4DF'], [356, '#FF6A3D', '#FFF4DF']].map(([x, a, b]) => (
            <g key={x} transform={`translate(${x} 640)`}>
              <rect x="-34" y="-34" width="68" height="46" fill="#FFF4DF" />
              <rect x="-24" y="-24" width="48" height="24" fill="#5A2413" />
              <circle cx="-12" cy="-10" r="6" fill="#FFD23F" /><circle cx="3" cy="-10" r="6" fill="#E0246F" /><circle cx="17" cy="-10" r="5" fill="#1FA97A" />
              {[-42, -28, -14, 0, 14, 28].map((left, i) => (
                <path key={left} d={`M${left * 0.75}-62H${(left + 14) * 0.75}L${left + 14}-32Q${left + 7}-22 ${left}-32Z`} fill={i % 2 ? String(b) : String(a)} />
              ))}
            </g>
          ))}
        </Piece>

        {/* The wheel grows out of the box */}
        <div className="absolute inset-0" style={{ transformOrigin: '50% 90%', ...go(open, { transform: 'scale(0.12)', opacity: 0 }, { transform: 'none', opacity: 1 }, 1, 0.65, spring) }}>
          <Wheel />
        </div>

        {/* Gift box: closed it is large, open it becomes the base of the wheel */}
        <div className="absolute inset-0" style={{ transformOrigin: '50% 97%', ...go(open, { transform: 'none' }, { transform: 'scale(0.62)' }, 0.9, 0.5) }}>
          <Piece>
            <path d="M96 540H304V700H96Z" fill="#E0246F" />
            <path d="M96 540H304V562H96Z" fill="#000000" opacity="0.15" />
            {Array.from({ length: 15 }, (_, i) => <circle key={i} cx={114 + (i % 5) * 43} cy={584 + Math.floor(i / 5) * 40} r="7" fill="#FFFFFF" opacity="0.55" />)}
            <path d="M182 540H218V700H182Z" fill="#FFD23F" />
          </Piece>
          <Piece style={{ transformOrigin: '50% 72%', ...go(open, { transform: 'none', opacity: 1 }, { transform: `translate(${u(150)}, ${u(-420)}) rotate(140deg)`, opacity: 0 }, 1.1, 0.15, 'cubic-bezier(0.2, 0.7, 0.5, 1)') }}>
            <rect x="82" y="500" width="236" height="46" rx="6" fill="#B5124F" />
            <path d="M180 500H220V546H180Z" fill="#FFD23F" />
            <path d="M200 500C160 496 128 470 146 450C164 432 194 464 200 500C206 464 236 432 254 450C272 470 240 496 200 500Z" fill="#FFD23F" />
            <path d="M200 498C176 490 154 474 160 464C168 456 190 474 200 498C210 474 232 456 240 464C246 474 224 490 200 498Z" fill="#E8A412" />
            <circle cx="200" cy="498" r="11" fill="#FFE98F" />
          </Piece>
        </div>

        {/* Balloons shoot up, then stay at the sides */}
        {[[44, 452, '#FFD23F', -8], [86, 400, '#E0246F', -4], [330, 392, '#7B3FC4', 6], [366, 456, '#FF6A3D', 9]].map(([x, y, colour, turn], i) => (
          <div key={i} className="absolute inset-0" style={go(open, { transform: `translate(${u(200 - Number(x))}, ${u(200)}) scale(0.2)`, opacity: 0 }, { transform: 'none', opacity: 1 }, 1.3, 0.5 + i * 0.12, spring)}>
            <Piece className="animate-invite-bob" style={{ animationDelay: `${i * -1.2}s` }}><Balloon x={Number(x)} y={Number(y)} colour={String(colour)} turn={Number(turn)} /></Piece>
          </div>
        ))}
      </Layer>

      <Layer align="top">
        <Piece>
          {[[-40, 160], [160, 360], [360, 560]].map(([a, b], j) => (
            <g key={a}>
              <path d={`M${a} 6Q${(a + b) / 2} 60 ${b} 6`} fill="none" stroke="#FFFFFF" strokeWidth="3" />
              {Array.from({ length: 7 }, (_, i) => {
                const t = (i + 0.5) / 7
                return <path key={i} transform={`translate(${round(a + (b - a) * t)} ${round(6 + 108 * t * (1 - t))})`} d="M-12-2H12L0 24Z" fill={FLAGS[(i + j) % 5]} />
              })}
            </g>
          ))}
        </Piece>
      </Layer>

      <OpenWords open={open} words={words} delay={1.4} size={66} className="text-(--c-text)" nameClass={STICKER} style={{ top: '9%', width: u(310) }} />
      <Falling open={open} count={18}>
        {(i) => <span className="block" style={{ width: u(i % 3 ? 7 : 9), height: u(i % 3 ? 12 : 9), borderRadius: i % 3 ? u(2) : '50%', background: FLAGS[i % 5] }} />}
      </Falling>

      <div className="absolute inset-x-0 text-center text-(--c-text)" style={{ top: '14%', paddingInline: u(30), ...go(open, { transform: 'none', opacity: 1 }, { transform: `translateY(${u(-30)})`, opacity: 0 }, 0.4) }}>
        <p className="font-festive font-bold" style={{ fontSize: u(23) }}>{words.label}</p>
        <Names words={words} size={70} className={STICKER} />
      </div>
      <Layer>
        <div className="absolute inset-x-0 text-center" style={{ top: u(612), ...go(open, { opacity: 1 }, { opacity: 0 }, 0.2) }}>
          <TapHint words={words} className="bg-white text-[#B5124F]" />
        </div>
      </Layer>
    </>
  )
}
