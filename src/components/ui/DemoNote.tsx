import type { ReactNode } from 'react'
import { Info } from 'lucide-react'
import { cn } from '@/lib/utils'

// Tells people what does not work yet. Remove its uses once there is a server.
export default function DemoNote({ children, className }: { children: ReactNode; className?: string }) {
  return (
    <p className={cn('flex gap-2.5 rounded-2xl bg-marigold/20 px-4 py-3 text-ink', className)}>
      <Info className="mt-1 size-4 shrink-0" aria-hidden="true" />
      <span className="min-w-0">{children}</span>
    </p>
  )
}
