// Cut-paper pieces for the ডালা. Each is drawn around 0,0 and fits in about 64 × 64,
// so any of them can be swapped for a picture later without moving the rest.
// A dashed circle with round caps and "0 1" dashes draws a ring of petals.

function Flower({ petal, mid, heart }: { petal: string; mid: string; heart: string }) {
  return (
    <>
      <circle r="21" fill={petal} stroke={petal} strokeWidth="14" pathLength="12" strokeDasharray="0 1" strokeLinecap="round" />
      <circle r="13" fill={mid} stroke={mid} strokeWidth="10" pathLength="9" strokeDasharray="0 1" strokeLinecap="round" />
      <circle r="6" fill={heart} />
    </>
  )
}

export const Marigold = () => <Flower petal="#EE5A12" mid="#FF8A1F" heart="#FFC933" />
export const YellowMarigold = () => <Flower petal="#FFB400" mid="#FFD23F" heart="#F07F13" />

export const Rose = () => (
  <>
    <circle r="16" fill="#C8102E" stroke="#C8102E" strokeWidth="24" pathLength="5" strokeDasharray="0 1" strokeLinecap="round" />
    <circle r="15" fill="#E5364F" />
    <path d="M0 1C4-6 11 0 5 6C-3 12-13 4-9-5C-5-14 9-14 14-5C18 5 10 16-1 16" fill="none" stroke="#8E0B20" strokeWidth="3.5" strokeLinecap="round" />
  </>
)

export const RoseLeaf = () => (
  <>
    <path d="M0 30C-26 16-24-14 0-30C24-14 26 16 0 30Z" fill="#3FA66B" />
    <path d="M0 26V-22M0 12L-12 2M0 12L12 2M0-2L-10-11M0-2L10-11" stroke="#0F5F3D" strokeWidth="2.5" fill="none" strokeLinecap="round" />
  </>
)

export const MangoLeaf = () => (
  <>
    <path d="M0 36C-17 16-15-16 0-36C15-16 17 16 0 36Z" fill="#2C9A63" />
    <path d="M0 32V-30" stroke="#A9DDB9" strokeWidth="2.5" strokeLinecap="round" />
  </>
)

export const Turmeric = () => (
  <>
    <g stroke="#DB861A" strokeLinecap="round" fill="none">
      <path d="M-20 8L20-5" strokeWidth="21" />
      <path d="M-8 6L-14 25" strokeWidth="13" />
      <path d="M8-2L15-24" strokeWidth="13" />
    </g>
    <path d="M-15-4Q-10 5-12 16M-1-8Q4 1 2 12M9-15Q14-12 20-14M-17 16Q-12 20-7 19" stroke="#9C5508" strokeWidth="2.5" fill="none" strokeLinecap="round" />
    <ellipse cx="25" cy="-7" rx="6" ry="10" fill="#FFC23A" transform="rotate(-16 25 -7)" />
  </>
)

export const Gamcha = () => (
  <>
    <rect x="-32" y="-24" width="64" height="48" rx="3" fill="#FFFFFF" />
    <g stroke="#D81B72" strokeOpacity="0.62" strokeWidth="8">
      <path d="M-24-24V24M-8-24V24M8-24V24M24-24V24" />
      <path d="M-32-16H32M-32 0H32M-32 16H32" />
    </g>
    <path d="M-32-8H32M-32 8H32" stroke="#0F7B4F" strokeWidth="2.5" />
    <path d="M0-24V24" stroke="#7A0F41" strokeWidth="1.5" strokeOpacity="0.45" />
  </>
)

function Bowl({ inside, children }: { inside: string; children?: React.ReactNode }) {
  return (
    <>
      <circle r="31" fill="#C98A1B" />
      <circle r="28" fill="#F1C04E" />
      <circle r="23" fill={inside} />
      {children}
    </>
  )
}

export const TurmericPaste = () => (
  <Bowl inside="#F5A800">
    <path d="M-11 5C-13-9 7-14 11-2C13 8-2 11-2 2" fill="none" stroke="#FFD96A" strokeWidth="4" strokeLinecap="round" />
  </Bowl>
)

const OneDate = ({ x, y, turn }: { x: number; y: number; turn: number }) => (
  <g transform={`translate(${x} ${y}) rotate(${turn})`}>
    <rect x="-6" y="-14" width="12" height="28" rx="6" fill="#7A3512" />
    <path d="M-2-7V6" stroke="#C27A45" strokeWidth="2.5" strokeLinecap="round" />
    <circle cy="-13" r="3" fill="#E0A85A" />
  </g>
)

export const Dates = () => (
  <Bowl inside="#FFF0D2">
    <OneDate x={-9} y={2} turn={-14} />
    <OneDate x={10} y={3} turn={18} />
    <OneDate x={1} y={-1} turn={2} />
  </Bowl>
)

export const Attar = () => (
  <>
    <rect x="-17" y="-10" width="34" height="41" rx="9" fill="#FFFFFF" />
    <path d="M-12 3H12V20Q12 26 6 26H-6Q-12 26-12 20Z" fill="#E88A1A" />
    <rect x="-8" y="-17" width="16" height="9" fill="#C98A1B" />
    <circle cy="-24" r="9" fill="#F1C04E" />
    <path d="M-7 9V18" stroke="#FFD08A" strokeWidth="3" strokeLinecap="round" />
  </>
)

export const Paan = () => (
  <>
    <path d="M0 35C-7 22-34 12-31-11C-28-31-8-31 0-18C8-31 28-31 31-11C34 12 7 22 0 35Z" fill="#0F7B4F" />
    <path d="M0 29V-12M0 15C-9 12-18 4-20-8M0 15C9 12 18 4 20-8M0 0C-5-4-9-10-10-17M0 0C5-4 9-10 10-17" stroke="#7CCB9A" strokeWidth="2.5" fill="none" strokeLinecap="round" />
  </>
)

export const PaanKhili = () => (
  <>
    <path d="M-25 18L0-28L25 18Q0 30-25 18Z" fill="#3FA66B" />
    <path d="M0-28L-8 23Q-17 22-25 18Z" fill="#0F7B4F" />
    <circle cy="6" r="5" fill="#5B2712" />
    <circle cy="6" r="2" fill="#C98A1B" />
  </>
)

export const Cardamom = () => (
  <>
    {[[-13, 3, -32], [12, 6, 38], [1, -11, 8]].map(([x, y, turn]) => (
      <g key={turn} transform={`translate(${x} ${y}) rotate(${turn})`}>
        <path d="M0-16C10-8 10 7 0 16C-10 7-10-8 0-16Z" fill="#C6E08A" />
        <path d="M0-12V12M-4-7Q-6 0-4 7M4-7Q6 0 4 7" stroke="#6F9438" strokeWidth="1.8" fill="none" strokeLinecap="round" />
      </g>
    ))}
  </>
)

export const Rosogolla = () => (
  <Bowl inside="#F6CF8F">
    {[[-9, -6], [10, -5], [0, 10]].map(([cx, cy]) => (
      <g key={cx}>
        <circle cx={cx} cy={cy} r="10.5" fill="#E2BE86" />
        <circle cx={cx - 1} cy={cy - 1.5} r="9.5" fill="#FFFFFF" />
      </g>
    ))}
  </Bowl>
)

export const Laddu = () => (
  <>
    <circle r="24" fill="#EE6C0F" />
    <circle r="15" fill="none" stroke="#FFB03A" strokeWidth="6" pathLength="9" strokeDasharray="0 1" strokeLinecap="round" />
    <circle r="6" fill="none" stroke="#FFD26B" strokeWidth="5" pathLength="4" strokeDasharray="0 1" strokeLinecap="round" />
  </>
)
