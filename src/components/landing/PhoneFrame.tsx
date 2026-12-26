import type { ReactNode } from 'react'
import { cn } from '@/lib/utils'

export default function PhoneFrame({ children, className }: { children: ReactNode; className?: string }) {
  return (
    <div className={cn('mx-auto h-[640px] w-full max-w-[332px] rounded-[2.9rem] bg-plum p-2.5 shadow-[0_18px_0_rgba(59,15,46,0.22)]', className)}>
      {/* The transform keeps an invitation's fixed bars inside the phone */}
      <div className="relative h-full overflow-hidden rounded-[2.3rem] bg-white [transform:translateZ(0)]">
        {children}
      </div>
    </div>
  )
}
