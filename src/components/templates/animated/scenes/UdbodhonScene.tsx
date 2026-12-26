import { Cloud, Falling, Garland, Greeting, Layer, Names, Piece, Reveal, TapHint, WhenWhere, at, go, round, u, type SceneProps } from '../stage'

const PARTY = ['#E0246F', '#FFD23F', '#1FA97A', '#FF6A3D', '#7B3FC4']
const BALLOONS = [[0, 0, 24], [26, -34, 21], [-12, -46, 20], [20, -80, 23], [-10, -100, 19], [28, -126, 20], [4, -152, 17], [36, -168, 15], [-22, 30, 21], [24, 34, 22]]

function Tree() {
  return (
    <>
      <path d="M-5 0L-3-50H5L7 0Z" fill="#7A3512" />
      <circle cx="0" cy="-74" r="34" fill="#1E9A5F" /><circle cx="-24" cy="-56" r="22" fill="#2FB574" /><circle cx="24" cy="-58" r="22" fill="#158050" />
    </>
  )
}

function ShopWindow({ x }: { x: number }) {
  return (
    <g transform={`translate(${x} 508)`}>
      <rect x="-37" y="-6" width="74" height="100" rx="5" fill="#0C1F5C" />
      <rect x="-31" width="62" height="88" rx="3" fill="#FFE9A8" />
      <path d="M-31 44H31M-31 84H31" stroke="#B4512A" strokeWidth="5" />
      <path d="M-26 42V18H-16V42ZM-14 42V12H-6V42ZM-4 42V20H6V42ZM10 42L18 14L26 17L20 42Z" fill="#E0246F" />
      <path d="M-14 42V12H-6V42ZM10 42L18 14L26 17L20 42Z" fill="#1FA97A" />
      <path d="M-26 82V58H-4V82Z" fill="#7B3FC4" /><path d="M-17 58V82" stroke="#FFD23F" strokeWidth="4" />
      <circle cx="14" cy="70" r="12" fill="#FF6A3D" />
      <path d="M-24 6L-8-2V4L-24 18Z" fill="#FFFFFF" opacity="0.7" />
    </g>
  )
}

export default function UdbodhonScene({ open, words }: SceneProps) {
  const fall = 'cubic-bezier(0.5, 0, 0.8, 0.6)'
  return (
    <>
      <div className="absolute inset-0" style={{ background: 'linear-gradient(var(--c-bg) 38%, color-mix(in oklab, var(--c-bg) 30%, white) 80%)' }} />
      <Layer>
        {[[60, 318, 0.7], [346, 300, 0.8]].map(([x, y, scale], i) => (
          <Piece key={x} className="animate-invite-drift" style={{ animationDelay: `${i * -6}s` }}><g transform={at(x, y, scale)}><Cloud /></g></Piece>
        ))}
        <Piece>
          {/* Street behind */}
          <path d="M-60 420H-10V380H40V440H90V640H-60ZM460 410H410V370H356V430H310V640H460Z" fill="var(--c-primary)" opacity="0.4" />
          <path d="M-60 632H460V760H-60Z" fill="#FFE3B8" />
          <path d="M-60 632H460V642H-60Z" fill="#E8A858" />

          {/* Shop */}
          <rect x="52" y="392" width="296" height="244" fill="#FFF6E3" />
          <path d="M52 392H348V404H52Z" fill="#000000" opacity="0.12" />
          <path d="M40 330H360V396H40Z" fill="var(--c-primary)" />
          <path d="M32 322H368V336H32Z" fill="var(--c-secondary)" />
          <rect x="50" y="342" width="300" height="48" rx="4" fill="none" stroke="var(--c-secondary)" strokeWidth="3" strokeDasharray="0 9" strokeLinecap="round" />
          <ShopWindow x={98} /><ShopWindow x={302} />
          {/* Inside, lit */}
          <rect x="146" y="484" width="108" height="152" fill="#FFC247" />
          <path d="M146 636V484H254V636L200 560Z" fill="#FFE08A" />
          <path d="M160 520H240M160 548H240" stroke="#B4512A" strokeWidth="5" />
          <path d="M166 518V500H176V518ZM180 518V496H188V518ZM194 518V502H206V518ZM212 518V498H222V518ZM168 546V530H180V546ZM188 546V526H196V546ZM204 546V532H218V546ZM224 546V526H232V546Z" fill="#E0246F" />
        </Piece>

        {/* Doors */}
        <div className="absolute inset-0" style={{ perspective: u(700), perspectiveOrigin: '50% 78%' }}>
          {[1, -1].map((side) => (
            <Piece key={side} x={side > 0 ? 146 : 200} y={484} w={54} h={152} style={{ transformOrigin: side > 0 ? '0 50%' : '100% 50%', ...go(open, { transform: 'none' }, { transform: `rotateY(${side * -74}deg)` }, 1.2, 1.15) }}>
              <g transform={side > 0 ? 'translate(146 484)' : 'translate(254 484) scale(-1 1)'}>
                <rect width="54" height="152" fill="#0B8C8C" />
                <rect x="8" y="10" width="38" height="76" rx="3" fill="#BFE8F7" />
                <path d="M12 60L38 14H46V24L20 72H12Z" fill="#FFFFFF" opacity="0.6" />
                <rect x="8" y="98" width="38" height="42" rx="3" fill="#0A7474" />
                <circle cx="46" cy="92" r="4.5" fill="#FFD23F" />
              </g>
            </Piece>
          ))}
        </div>

        <Piece>
          {/* Awning */}
          {Array.from({ length: 10 }, (_, i) => (
            <path key={i} d={`M${60 + i * 28} 396H${88 + i * 28}L${round(91.2 + (i - 0) * 28 + (i - 4.5) * 1.6)} 452Q${round(76 + i * 28 + (i - 4.5) * 1.6)} 474 ${round(60.8 + i * 28 + (i - 4.5) * 1.6)} 452Z`} fill={i % 2 ? '#FFFFFF' : '#FF6A3D'} />
          ))}
          <path d="M52 392H348V400H52Z" fill="#0C1F5C" />
          <Garland x1={52} y1={326} x2={200} y2={326} drop={16} count={11} size={0.28} />
          <Garland x1={200} y1={326} x2={348} y2={326} drop={16} count={11} size={0.28} />
          {/* Carpet */}
          <path d="M150 636H250L300 760H100Z" fill="#C8102E" />
          <path d="M160 636H166L124 760H114ZM234 636H240L286 760H276Z" fill="#FFD23F" />
          <g transform={at(20, 650, 0.9)}><Tree /></g><g transform={at(382, 650, 0.9)}><Tree /></g>
        </Piece>

        {/* Balloon columns */}
        {[66, 334].map((x, j) => (
          <Piece key={x} className="animate-invite-bob" style={{ animationDelay: `${j * -2}s` }}>
            {BALLOONS.map(([dx, dy, r], i) => {
              const cx = x + (j ? -dx : dx) - (j ? -8 : 8)
              return (
                <g key={i}>
                  <circle cx={cx} cy={640 + dy} r={r} fill={PARTY[(i + j * 2) % 5]} />
                  <path d={`M${cx - r * 0.45} ${round(640 + dy - r * 0.3)}Q${round(cx - r * 0.3)} ${round(640 + dy - r * 0.68)} ${round(cx + r * 0.05)} ${round(640 + dy - r * 0.68)}`} fill="none" stroke="#FFFFFF" strokeOpacity="0.7" strokeWidth="3" strokeLinecap="round" />
                </g>
              )
            })}
          </Piece>
        ))}

        {/* The ribbon falls in two halves once it is cut */}
        <Piece style={{ transformOrigin: '-6% 77%', ...go(open, { transform: 'none', opacity: 1 }, { transform: `translateY(${u(60)}) rotate(68deg)`, opacity: 0 }, 1, 0.85, fall) }}>
          <path d="M-40 552Q90 574 200 568V592Q90 598-40 576Z" fill="#E0246F" />
          <path d="M-40 562Q90 584 200 578" fill="none" stroke="#FFD23F" strokeWidth="3" />
        </Piece>
        <Piece style={{ transformOrigin: '106% 77%', ...go(open, { transform: 'none', opacity: 1 }, { transform: `translateY(${u(60)}) rotate(-68deg)`, opacity: 0 }, 1, 0.85, fall) }}>
          <path d="M440 552Q310 574 200 568V592Q310 598 440 576Z" fill="#E0246F" />
          <path d="M440 562Q310 584 200 578" fill="none" stroke="#FFD23F" strokeWidth="3" />
        </Piece>
        <Piece style={go(open, { transform: 'none', opacity: 1 }, { transform: `translateY(${u(150)}) rotate(30deg)`, opacity: 0 }, 0.9, 0.85, fall)}>
          <path d="M194 590L160 664L180 658L188 676L208 594ZM206 590L240 664L220 658L212 676L192 594Z" fill="#B5124F" />
          <path d="M200 580C164 524 112 534 118 572C122 612 170 610 200 580ZM200 580C236 524 288 534 282 572C278 612 230 610 200 580Z" fill="#E0246F" />
          <path d="M194 578C172 552 142 550 140 570C142 590 172 594 194 578ZM206 578C228 552 258 550 260 570C258 590 228 594 206 578Z" fill="#B5124F" />
          <circle cx="200" cy="580" r="15" fill="#FFD23F" />
        </Piece>

        {/* Scissors: come in, snip, leave */}
        <div className="absolute inset-0" style={go(open, { transform: 'none', opacity: 1 }, { transform: `translate(${u(120)}, ${u(150)})`, opacity: 0 }, 0.6, 1.3)}>
          <div className="absolute inset-0" style={go(open, { transform: `translate(${u(96)}, ${u(66)})` }, { transform: `translate(${u(14)}, ${u(4)})` }, 0.45, 0.1)}>
            {[1, -1].map((side) => (
              <Piece key={side} style={{ transformOrigin: '56% 81.4%', ...go(open, { transform: `rotate(${side * 20}deg)` }, { transform: 'rotate(0deg)' }, 0.22, 0.6) }}>
                <g transform="translate(224 586) rotate(-46)">
                  <path d={side > 0 ? 'M-5 6L-1-74L5-2Z' : 'M5 6L1-74L-5-2Z'} fill={side > 0 ? '#DDE6F0' : '#B8C6D6'} />
                  <path d={side > 0 ? 'M0 0L-14 34' : 'M0 0L14 34'} stroke="#FF6A3D" strokeWidth="9" strokeLinecap="round" />
                  <ellipse cx={side > 0 ? -20 : 20} cy="48" rx="13" ry="17" fill="none" stroke="#FF6A3D" strokeWidth="9" />
                  <circle r="4" fill="#0C1F5C" />
                </g>
              </Piece>
            ))}
          </div>
        </div>

        <div className="absolute flex items-center justify-center text-center text-white" style={{ left: u(56), top: u(344), width: u(288), height: u(48) }}>
          <Names words={words} size={33} inline />
        </div>
      </Layer>

      <Layer align="top">
        <Piece>
          {Array.from({ length: 15 }, (_, i) => (
            <path key={i} transform={`translate(${i * 30 - 10} ${round(4 + 60 * (i / 14) * (1 - i / 14))})`} d="M-13-4H13L0 24Z" fill={PARTY[i % 5]} />
          ))}
        </Piece>
      </Layer>

      <div className="absolute inset-x-0 text-center text-white" style={{ top: '9%', paddingInline: u(44) }}>
        <p className="font-(family-name:--invite-font) font-bold" style={{ fontSize: u(43), lineHeight: 1.2 }}>{words.label}</p>
        <Reveal open={open} delay={1.6}>
          <Greeting words={words} />
          <p className="text-balance font-medium" style={{ fontSize: u(16), lineHeight: 1.5, marginBlock: u(6) }}>{words.line}</p>
          <WhenWhere words={words} />
        </Reveal>
        <div className="absolute inset-x-0" style={{ top: u(78), ...go(open, { opacity: 1 }, { opacity: 0 }, 0.3) }}>
          <TapHint words={words} className="bg-(--c-secondary) text-(--c-text)" />
        </div>
      </div>
      <Falling open={open} count={20}>
        {(i) => <span className="block" style={{ width: u(i % 3 ? 7 : 9), height: u(i % 3 ? 13 : 9), borderRadius: i % 3 ? u(2) : '50%', background: PARTY[i % 5] }} />}
      </Falling>
    </>
  )
}
