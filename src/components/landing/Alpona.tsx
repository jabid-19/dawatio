import { useId, type ReactNode } from 'react'
import { cn } from '@/lib/utils'

function Ring({ count, offset = 0, children }: { count: number; offset?: number; children: ReactNode }) {
  return Array.from({ length: count }, (_, i) => (
    <g key={i} transform={`rotate(${(i * 360) / count + offset})`}>{children}</g>
  ))
}

// Rice-paste floor pattern. The middle is left empty for the tray.
export function Alpona({ className }: { className?: string }) {
  return (
    <svg
      viewBox="-640 -640 1280 1280"
      className={cn('pointer-events-none', className)}
      fill="none"
      stroke="currentColor"
      strokeWidth="5"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <circle r="338" strokeWidth="11" pathLength="60" strokeDasharray="0 1" />

      <Ring count={24}>
        <path d="M0-352C48-368 40-402 0-428C-40-402-48-368 0-352Z" />
        <path d="M0-366C15-378 13-394 0-406C-13-394-15-378 0-366Z" fill="currentColor" stroke="none" />
      </Ring>

      <circle r="440" />
      <circle r="451" strokeWidth="2.5" />

      <Ring count={16}>
        <path d="M0-462C46-462 56-512 24-534C6-547-6-562-30-556C-14-549-12-538-20-526C-44-506-38-462 0-462Z" />
        <path d="M2-476C24-478 28-504 10-515C-8-522-22-496 2-476Z" fill="currentColor" stroke="none" />
      </Ring>
      <Ring count={16} offset={11.25}>
        <path d="M0-462V-545" strokeWidth="4" />
        <path
          d="M0-484C12-486 24-496 26-508C12-508 2-498 0-484ZM0-484C-12-486-24-496-26-508C-12-508-2-498 0-484ZM0-512C10-514 20-522 22-533C10-533 2-524 0-512ZM0-512C-10-514-20-522-22-533C-10-533-2-524 0-512ZM0-540C8-548 8-558 0-568C-8-558-8-548 0-540Z"
          fill="currentColor"
          stroke="none"
        />
      </Ring>

      <Ring count={32}>
        <path d="M-56-578Q0-628 56-578" />
        <path d="M0-606C7-614 7-624 0-634C-7-624-7-614 0-606Z" fill="currentColor" stroke="none" />
        <circle cy="-584" r="5" fill="currentColor" stroke="none" />
      </Ring>
    </svg>
  )
}

// The same pattern as a strip, for the edges of coloured sections.
export function AlponaBorder({ className }: { className?: string }) {
  const id = useId()
  return (
    <svg className={cn('block h-12 w-full', className)} aria-hidden="true">
      <defs>
        <pattern id={id} width="80" height="48" patternUnits="userSpaceOnUse">
          <g fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round">
            <path d="M0 5H80" />
            <path d="M0 12Q20 46 40 12Q60 46 80 12" />
          </g>
          <g fill="currentColor">
            <path d="M20 12C27 17 27 21 20 25C13 21 13 17 20 12ZM60 12C67 17 67 21 60 25C53 21 53 17 60 12Z" />
            <path d="M20 34C24 38 24 42 20 47C16 42 16 38 20 34ZM60 34C64 38 64 42 60 47C56 42 56 38 60 34Z" />
            <circle cx="40" cy="22" r="3" />
            <circle cx="0" cy="22" r="3" />
            <circle cx="80" cy="22" r="3" />
          </g>
        </pattern>
      </defs>
      <rect width="100%" height="48" fill={`url(#${id})`} />
    </svg>
  )
}
