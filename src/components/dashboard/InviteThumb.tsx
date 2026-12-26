import type { DawatEvent } from '@/lib/dummy-data'
import { TemplateRenderer } from '@/lib/template-utils'
import { isAnimated, type PlayMode } from '@/components/templates/animated/AnimatedInvite'
import { cn } from '@/lib/utils'

interface InviteThumbProps {
  event: DawatEvent
  play?: PlayMode
  // Older designs are drawn 360px wide, then shrunk by this much
  scale?: number
  className?: string
}

// The first screen of an invitation, as a small picture. Set its width with className.
// Don't put it inside a link or button (older designs contain their own): lay one over it instead.
export default function InviteThumb({ event, play = 'cover', scale = 1 / 3, className }: InviteThumbProps) {
  return (
    <div inert className={cn('aspect-[5/9] shrink-0 overflow-hidden bg-white [--stage-h:180cqw]', className)}>
      {isAnimated(event.template) ? (
        <TemplateRenderer event={event} play={play} />
      ) : (
        <div className="w-[360px] origin-top-left" style={{ transform: `scale(${scale})` }}>
          <TemplateRenderer event={event} disableEffects />
        </div>
      )}
    </div>
  )
}
