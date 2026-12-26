import { Cloud, Falling, Greeting, Layer, Names, PETAL_COLOURS, Petal, Piece, Reveal, TapHint, WhenWhere, at, go, u, type SceneProps } from '../stage'

const SHORE = 'color-mix(in oklab, var(--c-bg) 45%, #1B0A1E)'
const WAVES = [
  { y: 462, fill: '#2397A0', seconds: 5 },
  { y: 552, fill: '#157C8A', seconds: 7 },
  { y: 590, fill: '#0D6173', seconds: 6 },
  { y: 660, fill: '#09495B', seconds: 9 },
]

function Wave({ y, fill, seconds }: (typeof WAVES)[number]) {
  return (
    <Piece x={-60} y={y - 10} w={560} h={730 - y} className="animate-invite-wave" style={{ animationDuration: `${seconds}s` }}>
      <path d={`M-60 ${y}${'q10-11 20 0t20 0'.repeat(14)}V760H-60Z`} fill={fill} />
      <path d={`M-50 ${y + 18}${'q12-10 24 0m16 0'.repeat(14)}`} fill="none" stroke="#FFFFFF" strokeOpacity="0.28" strokeWidth="3" strokeLinecap="round" />
    </Piece>
  )
}

function Palm({ x, height }: { x: number; height: number }) {
  return (
    <g transform={`translate(${x} 462)`} fill={SHORE} stroke={SHORE}>
      <path d={`M0 0Q6 ${-height / 2} 2 ${-height}`} strokeWidth="5" fill="none" />
      {[-80, -40, 0, 40, 80, 120, -120].map((turn) => (
        <path key={turn} transform={`translate(2 ${-height}) rotate(${turn})`} d="M0 0C-7-12-5-26 3-34C6-22 6-10 0 0Z" stroke="none" />
      ))}
    </g>
  )
}

function Shapla() {
  return (
    <>
      <ellipse cy="10" rx="34" ry="9" fill="#0F7B4F" />
      <ellipse cy="7" rx="34" ry="9" fill="#2C9A63" />
      {[-62, 62, -34, 34, 0].map((turn, i) => (
        <path key={turn} transform={`translate(0 6) rotate(${turn})`} d="M0 0C-10-12-8-28 0-36C8-28 10-12 0 0Z" fill={i > 2 ? '#FF8FBF' : '#F0579A'} />
      ))}
      <circle cy="-2" r="4" fill="#FFD23F" />
    </>
  )
}

function Boat({ open, words }: SceneProps) {
  return (
    <>
      <Piece>
        {/* Majhi and his oar */}
        <path d="M352 420L300 560" stroke="#7A3512" strokeWidth="5" strokeLinecap="round" />
        <path d="M318 486L322 452Q332 444 342 452L346 486Z" fill="#FFF1DC" />
        <path d="M316 506L319 480H345L349 506Z" fill="#0B8C8C" />
        <circle cx="332" cy="438" r="9" fill="#7A3E20" />
        <path d="M322 436Q332 420 343 436Z" fill="#C8102E" />

        {/* Woven hood */}
        <path d="M112 508C112 440 288 440 288 508Z" fill="#E09A2B" />
        <path d="M128 508C132 456 268 456 272 508M150 508C152 468 248 468 250 508M112 498H288M116 484H284M128 470H272" fill="none" stroke="#9C5508" strokeWidth="3" />

        {/* Hull */}
        <path d="M28 452C58 536 124 570 200 570C276 570 342 536 372 452C350 492 326 503 300 505H100C74 503 50 492 28 452Z" fill="#6B2A14" />
        <path d="M48 484C72 503 86 505 100 505H300C314 505 328 503 352 484C338 512 318 522 296 524H104C82 522 62 512 48 484Z" fill="#C8102E" />
        <path d={`M104 524${'l10-16 10 16'.repeat(9)}Z`} fill="#FFD23F" />
        <path d="M92 542Q200 562 308 542" fill="none" stroke="#A8542B" strokeWidth="3" />
        {[70, 330].map((x) => (
          <g key={x}>
            <ellipse cx={x} cy="512" rx="10" ry="8" fill="#FFFFFF" /><circle cx={x} cy="512" r="4.5" fill="#1B0A1E" />
          </g>
        ))}
        <path d="M200 508V176" stroke="#7A3512" strokeWidth="7" strokeLinecap="round" />
        <path d="M200 178Q222 172 236 184Q220 188 200 200Z" fill="#0F7B4F" />
      </Piece>

      {/* The sail unrolls from the top spar */}
      <Piece x={70} y={206} w={260} h={250} style={{ transformOrigin: '50% 4%', ...go(open, { transform: 'scaleY(0.05)' }, { transform: 'none' }, 1.3, 1.5) }}>
        <path d="M84 216Q200 204 316 216Q336 326 310 438Q200 462 90 438Q64 326 84 216Z" fill="#FFF4DF" />
        <path d="M84 216Q200 204 316 216L319 238Q200 226 81 238Z" fill="var(--c-primary)" />
        <path d="M86 418Q200 442 314 418L310 438Q200 462 90 438Z" fill="var(--c-primary)" />
        <path d={`M82 244${'l9.8 11 9.8-11'.repeat(12)}`} fill="none" stroke="#0B8C8C" strokeWidth="3.5" />
        <path d="M91 408Q200 430 309 408" fill="none" stroke="#F7A81B" strokeWidth="6" strokeDasharray="0 12" strokeLinecap="round" />
      </Piece>
      <Piece x={70} y={196} w={260} h={34} style={go(open, { transform: 'none', opacity: 1 }, { transform: `translateY(${u(226)}) scaleY(0.4)`, opacity: 0 }, 1.3, 1.5)}>
        <rect x="80" y="206" width="240" height="24" rx="12" fill="#FFF4DF" />
        <path d="M112 206V230M160 206V230M240 206V230M288 206V230" stroke="var(--c-primary)" strokeWidth="6" />
      </Piece>
      <Piece><path d="M74 214Q200 196 326 214" fill="none" stroke="#7A3512" strokeWidth="8" strokeLinecap="round" /></Piece>

      <Reveal open={open} delay={2.4} className="absolute flex items-center justify-center text-center text-(--c-primary)" style={{ left: u(90), top: u(240), width: u(220), height: u(172) }}>
        <Names words={words} size={52} />
      </Reveal>
    </>
  )
}

export default function NoukaScene({ open, words }: SceneProps) {
  return (
    <>
      <div className="absolute inset-0" style={{ background: 'linear-gradient(var(--c-bg), color-mix(in oklab, var(--c-bg) 50%, var(--c-secondary)) 42%, var(--c-secondary) 66%)' }} />

      <Layer>
        <Piece style={go(open, { transform: `translateY(${u(40)})` }, { transform: `translateY(${u(-90)})` }, 2.6, 0.2)}>
          <circle cx="200" cy="440" r="172" fill="#FFE9A8" opacity="0.18" />
          <circle cx="200" cy="440" r="132" fill="#FFE9A8" opacity="0.3" />
          <circle cx="200" cy="440" r="94" fill="#FFEFBF" />
        </Piece>
        {[[70, 300, 0.8, 0.5], [340, 250, 0.95, 0.4], [300, 372, 0.6, 0.65]].map(([x, y, scale, opacity], i) => (
          <Piece key={x} className="animate-invite-drift" style={{ animationDelay: `${i * -5}s` }}>
            <g transform={at(x, y, scale)} opacity={opacity}><Cloud fill="#FFD9C2" /></g>
          </Piece>
        ))}
        <Piece>
          <path d="M-60 464V446Q-20 434 30 444T130 446T230 440T330 446T460 440V464Z" fill={SHORE} />
          <Palm x={34} height={74} /><Palm x={62} height={52} /><Palm x={352} height={82} /><Palm x={326} height={56} />
          <path d="M84 448L104 430L124 448V460H84ZM270 448L288 432L306 448V460H270Z" fill={SHORE} />
          <path d="M58 236q9-9 16 0q8-9 17 0M312 176q7-7 13 0q6-7 14 0M84 206q6-6 11 0q5-6 12 0" fill="none" stroke={SHORE} strokeWidth="3" strokeLinecap="round" />
        </Piece>

        <Wave {...WAVES[0]} />
        <Piece><path d="M150 482H250M130 498H270M160 514H240M120 532H280" stroke="#FFE08A" strokeOpacity="0.75" strokeWidth="5" strokeLinecap="round" /></Piece>

        <div className="absolute inset-0" style={{ transformOrigin: '50% 65%', ...go(open, { transform: `translate(${u(-14)}, ${u(-34)}) scale(0.4)` }, { transform: 'none' }, 2, 0.1, 'cubic-bezier(0.4, 0.1, 0.2, 1)') }}>
          <div className="absolute inset-0 animate-invite-bob"><Boat open={open} words={words} /></div>
        </div>

        {WAVES.slice(1).map((wave) => <Wave key={wave.y} {...wave} />)}
        {[[48, 612, 1], [356, 604, 0.85], [368, 690, 1.05], [30, 694, 0.8]].map(([x, y, scale], i) => (
          <Piece key={y} className="animate-invite-bob" style={{ animationDelay: `${i * -1.1}s` }}><g transform={at(x, y, scale)}><Shapla /></g></Piece>
        ))}

        <Reveal open={open} delay={2.8} className="absolute inset-x-0 text-center text-[#FFF4DF]" style={{ top: u(606), paddingInline: u(76) }}>
          <WhenWhere words={words} />
        </Reveal>
      </Layer>

      <Reveal open={open} delay={2.6} className="absolute inset-x-0 text-center text-[#FFF4DF]" style={{ top: '5%', paddingInline: u(50) }}>
        <Greeting words={words} />
        <p className="font-(family-name:--invite-font)" style={{ fontSize: u(32), lineHeight: 1.3, marginTop: u(5) }}>{words.label}</p>
        <p className="text-balance" style={{ fontSize: u(15), lineHeight: 1.5 }}>{words.line}</p>
      </Reveal>

      <div className="absolute inset-x-0 text-center text-[#FFF4DF]" style={{ top: '9%', paddingInline: u(40), ...go(open, { transform: 'none', opacity: 1 }, { transform: `translateY(${u(-40)})`, opacity: 0 }, 0.6) }}>
        <p className="font-festive font-bold" style={{ fontSize: u(20) }}>{words.label}</p>
        <Names words={words} size={62} className="pt-[0.08em]" />
      </div>
      <div className="absolute inset-x-0 text-center" style={{ bottom: '9%', ...go(open, { opacity: 1 }, { opacity: 0 }, 0.4) }}>
        <TapHint words={words} className="bg-[#FFF4DF] text-(--c-primary)" />
      </div>
      <Falling open={open} count={9}>{(i) => <Petal colour={PETAL_COLOURS[(i * 2) % 5]} />}</Falling>
    </>
  )
}
