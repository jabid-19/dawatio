import type { Lang } from '@/lib/i18n/bn'
import { inviteText } from '@/lib/i18n/invite'

interface DawatBrandingProps {
  show: boolean
  lang?: Lang
  colors?: {
    text?: string
    border?: string
  }
}

export default function DawatBranding({ show, lang = 'en', colors = {} }: DawatBrandingProps) {
  if (!show) return null

  return (
    <div
      className="py-4 text-center"
      style={{ borderTop: colors.border ? `1px solid ${colors.border}` : undefined }}
    >
      <a
        href="/"
        target="_blank"
        rel="noopener noreferrer"
        className="inline-flex items-center gap-1.5 text-xs font-medium opacity-50 hover:opacity-80 transition-opacity"
        style={{ color: colors.text }}
      >
        {inviteText[lang].branding}
      </a>
    </div>
  )
}
